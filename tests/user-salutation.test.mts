import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { test } from "node:test";
import ts from "typescript";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const forwardStub = `export async function forwardBackendJson(options) {
  globalThis.__salutationOptions = options;
  return options.transformData ? options.transformData(globalThis.__salutationResponse) : options.body;
}`;
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "next/server")
      return {
        url: `data:text/javascript,${encodeURIComponent("export const NextResponse = {json: (body, init) => Response.json(body, init)};")}`,
        shortCircuit: true,
      };
    if (specifier === "@/shared/api/handle-api")
      return {
        url: `data:text/javascript,${encodeURIComponent("export const callApi = async () => globalThis.__accountOptionsResponse;")}`,
        shortCircuit: true,
      };
    if (specifier === "@/app/api/_bff/forward-backend")
      return { url: `data:text/javascript,${encodeURIComponent(forwardStub)}`, shortCircuit: true };
    if (specifier === "@/app/api/_bff/read-json")
      return {
        url: `data:text/javascript,${encodeURIComponent("export const readJson = request => request.json();")}`,
        shortCircuit: true,
      };
    if (specifier === "next/image")
      return {
        url: `data:text/javascript,${encodeURIComponent("import { createElement } from '" + import.meta.resolve("react") + "'; export default function Image({unoptimized, ...props}) { return createElement('img', props); }")}`,
        shortCircuit: true,
      };
    if (specifier.startsWith("@/")) {
      const base = new URL(`../src/${specifier.slice(2)}`, import.meta.url);
      return nextResolve(
        `${base.href}${existsSync(`${base.pathname}.ts`) ? ".ts" : ".tsx"}`,
        context,
      );
    }
    if (
      specifier.startsWith(".") &&
      context.parentURL?.startsWith("file:") &&
      existsSync(new URL(`${specifier}.ts`, context.parentURL))
    )
      return nextResolve(`${specifier}.ts`, context);
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.startsWith("file:") && url.endsWith(".tsx")) {
      const source = ts.transpileModule(readFileSync(new URL(url), "utf8"), {
        compilerOptions: {
          jsx: ts.JsxEmit.ReactJSX,
          module: ts.ModuleKind.ESNext,
          target: ts.ScriptTarget.ES2022,
        },
      }).outputText;
      return { source, format: "module", shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});

const {
  userCreateSchema,
  userUpdateSchema,
  USER_CREATE_DEFAULTS,
  USER_UPDATE_DEFAULTS,
  toUserCreatePayload,
  toUserUpdatePayload,
  toUserUpdateFormValues,
} = await import("../src/features/users/schemas/user.schema.ts");
const { UserAvatar } = await import("../src/shared/components/data-display/UserAvatar.tsx");
const users = await import("../src/app/api/users/route.ts");
const user = await import("../src/app/api/users/[id]/route.ts");
const { mapBackendMeToAuthUser } = await import("../src/app/api/auth/_backend-auth.ts");

const { normalizeUserSalutation, formatUserDisplayName, getSalutationAvatarGender } =
  await import("../src/shared/types/user-salutation.ts");
const common = { firstName: "Test", lastName: "User", phoneNumber: "", roleId: "2", status: true };

test("all BE salutations and null survive create, edit and form reset", () => {
  for (const salutation of ["Anh", "Chi", "Ong", "Ba", null] as const) {
    const created = userCreateSchema.parse({
      ...USER_CREATE_DEFAULTS,
      ...common,
      salutation,
      email: "test@example.com",
      password: "Test@12345",
      confirmPassword: "Test@12345",
    });
    const payload = toUserCreatePayload(created);
    assert.equal(payload.salutation, salutation);
    assert.equal("gender" in payload, false);
    const updated = userUpdateSchema.parse({ ...USER_UPDATE_DEFAULTS, ...common, salutation });
    assert.equal(toUserUpdatePayload(updated).salutation, salutation);
    assert.equal(
      toUserUpdateFormValues({ ...common, salutation } as never, 2).salutation,
      salutation,
    );
  }
  for (const salutation of ["male", "female", "Chị", "anh", 1, false]) {
    assert.equal(userUpdateSchema.safeParse({ ...common, salutation }).success, false);
    assert.equal(normalizeUserSalutation(salutation), null);
  }
  assert.equal(USER_CREATE_DEFAULTS.salutation, null);
  assert.equal(toUserUpdateFormValues(common as never, 2).salutation, null);
});

test("list, detail and current-user mapping preserve all four codes and tolerate old responses", async () => {
  for (const salutation of ["Anh", "Chi", "Ong", "Ba", null, undefined, "invalid"] as const) {
    const expected = normalizeUserSalutation(salutation);
    const raw = { id: 5, firstName: "Test", salutation };
    Object.assign(globalThis, { __salutationResponse: { items: [raw] } });
    const list = (await users.GET({
      nextUrl: new URL("https://app.test/api/users"),
    } as never)) as never as { items: { salutation: unknown }[] };
    assert.equal(list.items[0].salutation, expected);
    Object.assign(globalThis, { __salutationResponse: raw });
    const detail = (await user.GET({} as never, {
      params: Promise.resolve({ id: "5" }),
    })) as never as { salutation: unknown };
    assert.equal(detail.salutation, expected);
    assert.equal(mapBackendMeToAuthUser(raw).salutation, expected);
  }
});

test("BFF forwards salutations, null and omission unchanged; roleIds are preserved on PATCH", async () => {
  for (const salutation of ["Anh", "Chi", "Ong", "Ba", null, undefined] as const) {
    const body = salutation === undefined ? { roleIds: [2] } : { roleIds: [2], salutation };
    const request = () =>
      new Request("https://app.test/api/users", { method: "POST", body: JSON.stringify(body) });
    assert.deepEqual(await users.POST(request() as never), body);
    assert.deepEqual(
      await user.PATCH(request() as never, { params: Promise.resolve({ id: "5" }) }),
      body,
    );
  }
});

test("display names use BE labels without changing raw fullName or guessing missing titles", () => {
  for (const [salutation, label] of [
    ["Anh", "Anh"],
    ["Chi", "Chị"],
    ["Ong", "Ông"],
    ["Ba", "Bà"],
  ] as const) {
    const account = { fullName: " Nguyễn Văn An ", username: "an", salutation };
    assert.equal(formatUserDisplayName(account), `${label} Nguyễn Văn An`);
    assert.equal(account.fullName, " Nguyễn Văn An ");
  }
  assert.equal(
    formatUserDisplayName({ fullName: " Lan ", username: "lan", salutation: null }),
    "Lan",
  );
  assert.equal(formatUserDisplayName({ username: "lan", salutation: "Chi" }), "Chị lan");
  assert.equal(formatUserDisplayName({ salutation: "Anh" }), "");
});

test("avatars follow salutations; uploaded photos take priority", () => {
  for (const salutation of ["Anh", "Chi", "Ong", "Ba"] as const) {
    const gender = salutation === "Anh" || salutation === "Ong" ? "male" : "female";
    assert.equal(getSalutationAvatarGender(salutation), gender);
    const portrait = renderToStaticMarkup(createElement(UserAvatar, { name: "Test", salutation }));
    assert.ok(portrait.includes(`src="/images/avatars/default-${gender}.svg"`));
    const uploaded = renderToStaticMarkup(
      createElement(UserAvatar, { name: "Test", salutation, src: "/api/users/5/avatar?v=7" }),
    );
    assert.match(uploaded, /src="\/api\/users\/5\/avatar\?v=7"/);
    assert.doesNotMatch(uploaded, /data-avatar-gender/);
  }
  assert.match(
    renderToStaticMarkup(createElement(UserAvatar, { name: "Test", salutation: null })),
    /src="\/images\/default-avatar.png"/,
  );
});

test("account options preserve raw names and salutations through BFF and CRM dropdown labels", async () => {
  const optionsRoute = await import("../src/app/api/users/options/route.ts");
  const { crmService } = await import("../src/features/crm/services/crm.service.ts");
  const salutations = ["Anh", "Chi", "Ong", "Ba", null] as const;
  Object.assign(globalThis, {
    __salutationResponse: {
      items: salutations.map((salutation, index) => ({
        id: index + 1,
        fullName: "Nguyễn Văn An",
        salutation,
        email: "user@example.com",
      })),
    },
  });
  const options = (await optionsRoute.GET({} as never)) as never as {
    items: { id: number; fullName: string; salutation: string | null; email: string }[];
  };
  assert.equal(options.items.length, 5);
  assert.deepEqual(
    options.items.map((item) => item.salutation),
    salutations,
  );
  assert.ok(options.items.every((item) => item.fullName === "Nguyễn Văn An"));
  Object.assign(globalThis, { __accountOptionsResponse: { result: true, data: options } });
  const dropdown = await crmService.getOwnerOptions();
  assert.deepEqual(
    dropdown.map((item) => item.label),
    [
      "Anh Nguyễn Văn An",
      "Chị Nguyễn Văn An",
      "Ông Nguyễn Văn An",
      "Bà Nguyễn Văn An",
      "Nguyễn Văn An",
    ],
  );
  assert.ok(dropdown.every((item) => item.sublabel === "user@example.com"));
});

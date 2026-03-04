import NextAuth, { AuthOptions } from "next-auth";
import { JWT } from "next-auth/jwt";
import FacebookProvider from "next-auth/providers/facebook";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { login } from "@/views/Login/services/login.service";

interface CustomJWT extends JWT {
  accessToken?: string;
  idToken?: string;
  provider?: string;
  id?: string;
  email?: string;
  name?: string;
  image?: string;
}

const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Phone Login",
      credentials: {
        phoneNumber: { label: "Phone", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials) return null;
        try {
          const response = await login(credentials);
          return response.data;
        } catch (error) {
          return null;
        }
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: "consent select_account",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
    FacebookProvider({
      clientId: process.env.FACEBOOK_APP_ID!,
      clientSecret: process.env.FACEBOOK_APP_SECRET!,
    }),
  ],
  pages: {
    signIn: "/auth/signin",
  },
  session: {
    strategy: "jwt", 
  },
  callbacks: {
    async jwt({ token, account, user }) {
      if (account && account.access_token) {
        token.accessToken = account.access_token;
        token.idToken = account.id_token;
        token.provider = account.provider;
      }
      if (user) {
        token.id = user.id ?? '';
        token.email = user.email ?? '';
        token.name = user.name ?? '';
        token.image = user.image ?? '';
      }
      return token;
    },
    async session({ session, token }) {
      if (!token || !token.accessToken) {
        session.user = {
          id: '',
          name: '',
          email: '',
          image: '',
        };
        (session as any).accessToken = '';
      } else if (session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
        session.user.image = token.image as string;
      }
      (session as any).accessToken = token.accessToken;
      (session as any).idToken = (token as CustomJWT).idToken;
      (session as any).provider = (token as CustomJWT).provider;
      return session;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };


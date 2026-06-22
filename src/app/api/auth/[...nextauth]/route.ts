import NextAuth, { AuthOptions } from "next-auth";
import { JWT } from "next-auth/jwt";
import FacebookProvider from "next-auth/providers/facebook";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

interface CustomJWT extends JWT {
  accessToken?: string;
  refreshToken?: string;
  idToken?: string;
  provider?: string;
  id?: string;
  email?: string;
  name?: string;
  image?: string;
}

const authOptions: AuthOptions = {
  providers: [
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
      token: {
        url: process.env.FACEBOOK_ACCESS_TOKEN_URL || "https://graph.facebook.com/oauth/access_token",
        async request(context) {
          const tokenUrl = process.env.FACEBOOK_ACCESS_TOKEN_URL || "https://graph.facebook.com/oauth/access_token";
          const response = await fetch(tokenUrl, {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
              client_id: context.provider.clientId!,
              client_secret: context.provider.clientSecret!,
              code: context.params.code!,
              grant_type: "authorization_code",
              redirect_uri: context.provider.callbackUrl!,
            }),
          });
          const tokens = await response.json();
          return { tokens };
        },
      },
      authorization: {
        params: {
          scope: 'email public_profile',
        },
      },
    }),
  ],
  pages: {
    signIn: "/",
    error: "/",
  },
  session: {
    strategy: "jwt", 
  },
  callbacks: {
    async jwt({ token, account, user }) {
      if (account && account.access_token) {
        token.accessToken = account.access_token;
        token.refreshToken = account.refresh_token;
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
        (session as any).refreshToken = '';
        (session as any).idToken = '';
        (session as any).provider = '';
      } else if (session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
        session.user.image = token.image as string;
      }
      (session as any).accessToken = token.accessToken;
      (session as any).refreshToken = token.refreshToken;
      (session as any).idToken = token.idToken;
      (session as any).provider = token.provider;
      return session;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
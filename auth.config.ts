import type { NextAuthConfig } from "next-auth";
import { routes } from "@/lib/constants/routes";

// Shared with the edge middleware: must not import Prisma or any Node-only module.
export const authConfig = {
  pages: {
    signIn: "/auth/login",
    error: "/auth/error",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isConnected = !!auth?.user?.email;

      const shouldRedirect = ["/", "/auth/login"].includes(nextUrl.pathname);
      if (isConnected && shouldRedirect) {
        return Response.redirect(new URL(routes.mylist.href, nextUrl));
      }

      return isConnected;
    },
  },
  providers: [],
} satisfies NextAuthConfig;

import NextAuth, { DefaultSession } from "next-auth";
import { authConfig } from "@/../auth.config";
import Google from "@auth/core/providers/google";
import { getUserByEmail } from "@/lib/queries/user";

declare module "next-auth" {
  interface Session {
    user: {
      email: string;
    } & DefaultSession["user"];
  }
}

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  callbacks: {
    ...authConfig.callbacks,
    async signIn({ user }) {
      return isUserAuthorized(user?.email);
    },
  },
  providers: [Google],
});

const getUser = (userEmail: string) => {
  if (process.env.NODE_ENV === "production") {
    return getUserByEmail(userEmail);
  }
  return { email: "arno.firefox@gmail.com" };
};

const isUserAuthorized = async (email?: string | null) => {
  if (!email) {
    return false;
  }
  const user = await getUser(email);
  return !!user;
};

export const getCurrentUserEmail = async () => {
  const session = await auth();
  if (!session) {
    throw new Error(
      "session should be defined when calling getCurrentUserEmail",
    );
  }
  return session.user.email;
};

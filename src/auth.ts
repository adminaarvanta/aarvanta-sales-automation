import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "@/auth.config";
import { isDemoCredentials } from "@/lib/demo/constants";
import { ensureDemoWorkspace } from "@/lib/demo/seed-workspace";
import { prisma } from "@/lib/db";

declare module "next-auth" {
  interface User {
    workspaceId: string;
  }
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      workspaceId: string;
    };
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = (credentials?.email as string | undefined)
          ?.toLowerCase()
          .trim();
        const password = credentials?.password as string | undefined;
        if (!email || !password) return null;

        if (isDemoCredentials(email, password)) {
          await ensureDemoWorkspace();
        }

        const user = await prisma.user.findUnique({
          where: { email },
        });
        if (!user) return null;

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          workspaceId: user.workspaceId,
        };
      },
    }),
  ],
});

import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { z } from "zod";

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export type UserRole = "viewer" | "user" | "admin";

const providers: NextAuthOptions["providers"] = [
  CredentialsProvider({
    name: "credentials",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
    },
    async authorize(credentials) {
      try {
        const { email, password } = signInSchema.parse(credentials);

        const adminEmail = process.env.ADMIN_EMAIL || "admin@protolaunch.com";
        const adminPassword = process.env.ADMIN_PASSWORD || "protolaunch2026";

        if (email === adminEmail && password === adminPassword) {
          return {
            id: "admin-1",
            email: adminEmail,
            name: "Admin",
            role: "admin" as UserRole,
          };
        }

        return null;
      } catch {
        return null;
      }
    },
  }),
];

// Add Google OAuth if credentials are configured
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  );
}

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },

  pages: {
    signIn: "/auth/signin",
    error: "/auth/signin",
    newUser: "/dashboard",
  },

  providers,

  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role || "user";
      }
      // For Google OAuth users, assign admin role if email matches
      if (account?.provider === "google" && token.email === process.env.ADMIN_EMAIL) {
        token.role = "admin";
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
};

export function hasRole(userRole: UserRole, requiredRole: UserRole): boolean {
  const hierarchy: Record<UserRole, number> = { viewer: 1, user: 2, admin: 3 };
  return hierarchy[userRole] >= hierarchy[requiredRole];
}

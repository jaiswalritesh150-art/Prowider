import type { NextAuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "./db";
import { allowed } from "./limit";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  pages: { signIn: "/login" },
  providers: [Credentials({
    credentials: { email: {}, password: {} },
    async authorize(c) {
      const email = c?.email?.toLowerCase().trim();
      if (!email || !c?.password) return null;
      if (!allowed(`login:${email}`, 5)) throw new Error("RATE_LIMITED");
      let user;
      try {
        user = await db.user.findUnique({ where: { email } });
      } catch (e) {
        console.error("Login lookup failed", e);
        throw new Error("SERVER"); // keeps database details out of the response
      }
      if (!user || !(await bcrypt.compare(c.password, user.passwordHash)) || user.status !== "ACTIVE") return null;
      return { id: user.id, email: user.email, name: user.name };
    },
  })],
};
/** Reads role and status from the database on every request. */
export async function requireRole(role: "ADMIN" | "PROVIDER") {
  const email = (await getServerSession(authOptions))?.user?.email;
  const user = email ? await db.user.findUnique({ where: { email }, include: { provider: true } }) : null;
  return user?.status === "ACTIVE" && user.role === role ? user : null;
}

import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { prisma } from "@/lib/prisma";

const COOKIE_NAME = "royal_session";
const secret = new TextEncoder().encode(process.env.SESSION_SECRET || "development-only-secret-change-me-32");
export type SessionUser = { id: string; role: "PLAYER" | "ADMIN"; email: string };

export async function createSession(user: SessionUser) {
  if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
    throw new Error("SESSION_SECRET must be at least 32 characters.");
  }
  const token = await new SignJWT(user).setProtectedHeader({ alg: "HS256" })
    .setIssuedAt().setExpirationTime("7d").sign(secret);
  const jar = await cookies();
  jar.set(COOKIE_NAME, token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7
  });
}

export async function getSession(): Promise<SessionUser | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    if (typeof payload.id !== "string" || (payload.role !== "PLAYER" && payload.role !== "ADMIN") || typeof payload.email !== "string") return null;
    const user = await prisma.user.findUnique({ where: { id: payload.id }, select: { id: true, email: true, role: true, isBlocked: true } });
    if (!user || user.isBlocked || user.role !== payload.role) return null;
    return { id: user.id, email: user.email, role: user.role };
  } catch { return null; }
}

export async function destroySession() {
  const jar = await cookies();
  jar.delete(COOKIE_NAME);
}
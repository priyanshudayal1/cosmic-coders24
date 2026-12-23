import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

// No fallback: without JWT_SECRET, signing throws and verifying returns null.
const SECRET_KEY = process.env.JWT_SECRET;

export function signToken(payload) {
  return jwt.sign(payload, SECRET_KEY, { expiresIn: "7d" });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET_KEY);
  } catch (error) {
    return null;
  }
}

// True only for a signed, unexpired token of a full admin.
export async function isAdmin() {
  const token = (await cookies()).get("admin_token")?.value;
  return !!token && verifyToken(token)?.type === "admin";
}

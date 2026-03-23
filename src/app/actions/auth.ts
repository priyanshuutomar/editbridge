"use server"

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAdmin(password: string) {
  const correctPassword = process.env.ADMIN_PASSWORD;
  
  if (!correctPassword) {
    throw new Error("ADMIN_PASSWORD is not set in environment variables");
  }

  if (password === correctPassword) {
    const cookieStore = await cookies();
    cookieStore.set("admin_session", "authenticated", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7 // 1 week
    });
    return { success: true };
  } else {
    return { success: false, error: "Invalid password" };
  }
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
  redirect("/admin/login");
}

export async function checkAdminAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_session");
  if (!token || token.value !== "authenticated") {
    throw new Error("Unauthorized: Admin access required.");
  }
}

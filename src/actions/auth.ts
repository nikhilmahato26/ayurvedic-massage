"use server"
import { signIn, signOut } from "@/lib/auth"

export async function authenticate(_: unknown, formData: FormData) {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/admin",
    })
  } catch (e: unknown) {
    if ((e as Error).message?.includes("CredentialsSignin")) return "Invalid credentials"
    throw e
  }
}

export async function logout() {
  await signOut({ redirectTo: "/admin/login" })
}

"use server";

import { POST } from "@/services/POST";
import { signupSchema } from "./schema";

export async function submitSignupFormAction(prev: any, formData: FormData) {
  const parsed = signupSchema.safeParse({
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return {
      reply: {
        status: "error" as const,
        errors: parsed.error.flatten(),
      },
    };
  }

  try {
    const res = await POST("api/auth/signup", parsed.data);
    return {
      reply: {
        status: "success" as const,
        sid: res.sid,
      },
    };
  } catch (error: any) {
    return {
      reply: {
        status: "error" as const,
        message: error?.message ?? "Registration failed",
      },
    };
  }
}
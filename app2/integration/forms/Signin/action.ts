"use server";

import { POST } from "@/services/POST";
import { signinSchema } from "./schema";

export async function submitSigninFormAction(prev: any, formData: FormData) {
  const parsed = signinSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      reply: {
        status: "error" as const,
        errors: parsed.error.flatten(),
        token:null,
        user: null,
        email: null
      },
    };
  }

  try {
    const res = await POST("api/auth/signin", parsed.data);
    console.log("Response from signin API:", res); // Debug log
    return {
      reply: {
        status: "success" as const,
        token: res.token,
        user: res.username,
        email: res.email
      },
    };
  } catch (error: any) {
    return {
      reply: {
        status: "error" as const,
        message: error?.message ?? "Registration failed",
        token:null,
        user: null,
        email: null
      },
    };
  }
}
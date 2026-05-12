"use server";

import { POST } from "@/services/POST";
import { contactFormSchema } from "./schema";

export async function submitContactFormAction(prev: any, formData: FormData) {
  const parsed = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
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
    const data = await POST("/webform_rest/submit", {
      webform_id: "contact_form",
      ...parsed.data,
    });

    return {
      reply: {
        status: "success" as const,
        sid: data.sid,
      },
    };
  } catch (error: any) {
    console.error("Error submitting contact form:", error);

    return {
      reply: {
        status: "error" as const,
        message: error.message || "Failed to submit form",
      },
    };
  }
}
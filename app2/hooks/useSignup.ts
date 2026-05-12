"use client";

import { submitSignupFormAction } from "@/integration/forms/Signup/action";
import { signupSchema } from "@/integration/forms/Signup/schema";
import { useForm } from "@conform-to/react";
import { parseWithZod } from "@conform-to/zod/v4";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
export function useSignup(id: string) {
  const router = useRouter();
  const schema = signupSchema;
  const [state, action] = useActionState(
    submitSignupFormAction,
    undefined
  );

  useEffect(() => {
    if (state?.reply?.status === "success") {
      const timer = setTimeout(() => {
        router.push("/signin");
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [state?.reply?.status, router]);

  const [form, fields] = useForm({
    id,
    shouldValidate: "onBlur",
    onValidate({ formData }) {
      return parseWithZod(formData, { schema });
    },
  });

  return {
    form,
    fields,
    state,
    action,
  };
}
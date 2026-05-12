"use client";

import { signinSchema } from "@/integration/forms/Signin/schema";
import { useForm } from "@conform-to/react";
import { parseWithZod } from "@conform-to/zod/v4";
import { useActionState, useEffect } from "react";
import { submitSigninFormAction } from "@/integration/forms/Signin/action";
import { useRouter } from "next/navigation";
export function useSignin(id: string) {
  const router = useRouter();

  const schema = signinSchema;
  const [state, action] = useActionState(
    submitSigninFormAction,
    undefined
  );

  useEffect(() => {
    if (state?.reply?.status === "success") {
      localStorage.setItem("auth_token", state.reply.token);
      localStorage.setItem("user", state.reply.user);
      localStorage.setItem("email", state.reply.email);
      window.dispatchEvent(new Event("auth-change"));
      const timer = setTimeout(() => {
        router.push("/search");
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
"use client";

import { useForm } from "@conform-to/react";
import { getZodConstraint, parseWithZod } from "@conform-to/zod/v4";
import { useActionState } from "react";
import { contactFormSchema } from "@/integration/forms/Contact/schema";
import { submitContactFormAction } from "@/integration/forms/Contact/action";

export function useContactForm(id: string) {
  const [state, action] = useActionState(
    submitContactFormAction,
    undefined
  );

  const [form, fields] = useForm({
    id,
    lastResult: state?.reply,
    constraint: getZodConstraint(contactFormSchema),
    onValidate({ formData }) {
      return parseWithZod(formData, {
        schema: contactFormSchema,
      });
    },
    shouldValidate: "onBlur",
  });

  return {
    form,
    fields,
    state,
    action,
  };
}
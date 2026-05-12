"use client";
import { getFormProps, useForm } from "@conform-to/react";
import { getZodConstraint, parseWithZod } from "@conform-to/zod/v4";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { useActionState } from "react";
import { Input, Textarea } from "@/components/form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { submitContactFormAction } from "@/integration/forms/ContactForm/action";
import { contactFormSchema } from "@/integration/forms/ContactForm/schema";

export const ContactForm = ({ id }: { id: string }) => {
  const [state, action] = useActionState(submitContactFormAction, undefined);
  const [form, fields] = useForm({
    id,
    lastResult: state?.reply,
    constraint: getZodConstraint(contactFormSchema),
    onValidate({ formData }) {
      return parseWithZod(formData, { schema: contactFormSchema });
    },
    shouldValidate: "onBlur",
  });

  return (
    <div className="flex items-center justify-center px-4">
  <div className="w-full max-w-2xl">
    
    {/* SUCCESS STATE */}
    {state?.reply.status === "success" ? (
      <div className="rounded-3xl border border-white/20 bg-white/70 p-8 text-center shadow-xl backdrop-blur-md dark:bg-white/5">
        <div className="mb-4 flex justify-center">
          <CheckCircle2 className="h-10 w-10 text-green-500" />
        </div>

        <h2 className="mb-2 text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Success!
        </h2>

        <p className="text-gray-600 dark:text-gray-300">
          Your message has been sent successfully.
        </p>
      </div>
    ) : (
      <form
        {...getFormProps(form)}
        method="POST"
        action={action}
        className="rounded-3xl border border-white/20 bg-white/70 p-8 shadow-xl backdrop-blur-md space-y-6 dark:bg-white/5"
      >
        {/* FORM ERROR */}
        {form.errors && (
          <Alert>
            <CircleAlert className="stroke-red-500" />
            <AlertTitle className="text-lg">Form Error</AlertTitle>
            <AlertDescription>{form.errors}</AlertDescription>
          </Alert>
        )}

        {/* NAME */}
        <div className="space-y-2">
          <Label htmlFor={fields.name.id}>Name</Label>
          <Input
            meta={fields.name}
            type="text"
            placeholder="Enter your name"
            className="focus:ring-2 focus:ring-indigo-500/40"
          />
          {fields.name.errors && (
            <p className="text-sm text-red-500">{fields.name.errors}</p>
          )}
        </div>

        {/* EMAIL */}
        <div className="space-y-2">
          <Label htmlFor={fields.email.id}>Email</Label>
          <Input
            meta={fields.email}
            type="email"
            placeholder="Enter your email"
            className="focus:ring-2 focus:ring-indigo-500/40"
          />
          {fields.email.errors && (
            <p className="text-sm text-red-500">{fields.email.errors}</p>
          )}
        </div>

        {/* MESSAGE */}
        <div className="space-y-2">
          <Label htmlFor={fields.message.id}>Message</Label>
          <Textarea
            meta={fields.message}
            placeholder="Enter your message"
            className="min-h-[120px] focus:ring-2 focus:ring-indigo-500/40"
          />
          {fields.message.errors && (
            <p className="text-sm text-red-500">{fields.message.errors}</p>
          )}
        </div>

        {/* SUBMIT */}
        <Button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 py-3 font-semibold text-white shadow-md transition-all hover:opacity-90"
        >
          Submit
        </Button>
      </form>
    )}
  </div>
</div>
  );
};

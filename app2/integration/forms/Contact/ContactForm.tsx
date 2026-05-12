"use client";

import { getFormProps } from "@conform-to/react";
import { CheckCircle2, CircleAlert } from "lucide-react";

import { Input, Textarea } from "@/components/form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

import { useContactForm } from "@/hooks/useContactForm";

export const ContactPage = ({ id }: { id: string }) => {
  const { form, fields, state, action } = useContactForm(id);

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 py-16 overflow-hidden">

      {/* BACKGROUND ACCENTS (same system as FAQ / Booking) */}
      <div className="pointer-events-none absolute top-10 left-10 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />

      <div className="w-full max-w-2xl relative">

        {/* SUCCESS STATE */}
        {state?.reply?.status === "success" ? (
          <div className="rounded-3xl border border-white/20 bg-white/70 backdrop-blur-md p-8 text-center shadow-xl">
            <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />

            <h2 className="mt-5 text-2xl font-bold">
              <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                Success
              </span>
            </h2>

            <p className="mt-2 text-gray-600">
              Your message has been sent successfully.
            </p>
          </div>
        ) : (
          <form
            {...getFormProps(form)}
            action={action}
            method="POST"
            className="space-y-6 rounded-3xl border border-white/20 bg-white/70 backdrop-blur-md p-8 shadow-xl"
          >
            {/* ERROR */}
            {state?.reply?.status === "error" && (
              <Alert className="border-red-200 bg-red-50/70">
                <CircleAlert className="stroke-red-500" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  {state.reply.message || "Validation error"}
                </AlertDescription>
              </Alert>
            )}

            {/* HEADER */}
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">
                <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  Contact Us
                </span>
              </h2>
              <p className="text-gray-600">
                We’d love to hear from you
              </p>
            </div>

            {/* FORM FIELDS */}
            <div className="space-y-6">
              <div className="space-y-1">
                <Label className="text-gray-700">Name</Label>
                <Input meta={fields.name} type="text" />
              </div>

              <div className="space-y-1">
                <Label className="text-gray-700">Email</Label>
                <Input meta={fields.email} type="email" />
              </div>

              <div className="space-y-1">
                <Label className="text-gray-700">Message</Label>
                <Textarea meta={fields.message} />
              </div>
            </div>
            {/* BUTTON */}
            <div className="flex justify-center">
              <Button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-semibold shadow-md hover:opacity-90 transition"
              >
                Submit
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
"use client";

import { getFormProps } from "@conform-to/react";
import { Input } from "@/components/form";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useSignin } from "@/hooks/useSignin";

export default function SigninPage({ id }: { id: string }) {
  const { form, fields, state, action } = useSignin(id);

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-16">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-cyan-500/10" />

      <div className="relative w-full max-w-lg rounded-3xl border border-white/20 bg-white/70 p-8 backdrop-blur-md shadow-xl space-y-6">

        <h1 className="text-center text-3xl font-bold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
          Welcome Back
        </h1>
        {state?.reply?.status === "error" && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {state.reply.message || "Something went wrong"}
          </div>
        )}
        {state?.reply?.status === "success" && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            Sign in successful! Redirecting to dashboard...
          </div>
        )}
        <form {...getFormProps(form)} action={action} className="space-y-4">

          <div className="space-y-1">
            <Label>Email</Label>
            <Input meta={fields.email} type="email" />
          </div>

          <div className="space-y-1">
            <Label>Password</Label>
            <Input meta={fields.password} type="password" />
          </div>
          <div className="flex justify-center">
            <Button className="px-8 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white" type="submit">
              Sign in
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
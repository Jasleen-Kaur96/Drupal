"use client";

import { getFormProps } from "@conform-to/react";
import { useSignup } from "@/hooks/useSignup";
import { Input } from "@/components/form";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function SignupPage({ id }: { id: string }) {
  const { form, fields, state, action } = useSignup(id);

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4">

      {/* background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-cyan-500/10" />

      {/* glowing accents */}
      <div className="pointer-events-none absolute top-10 left-10 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

      {/* card */}
      <div className="relative w-full max-w-lg rounded-3xl border border-white/20 bg-white/70 p-8 shadow-xl backdrop-blur-md space-y-6">

        {/* heading */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">
            <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Create Account
            </span>
          </h1>

          <p className="text-sm text-gray-600">
            Sign up to access your dashboard
          </p>
        </div>
        {/* error */}
        {state?.reply?.status === "error" && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {state.reply.message || "Something went wrong"}
          </div>
        )}
        {state?.reply?.status === "success" && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            Registration successful! Redirecting to login...
          </div>
        )}

        {/* form */}
        <form {...getFormProps(form)} action={action} className="space-y-4">

          <div className="space-y-1">
            <Label>Username</Label>
            <Input meta={fields.username} type="text" />
          </div>

          <div className="space-y-1">
            <Label>Email</Label>
            <Input meta={fields.email} type="email" />
          </div>

          <div className="space-y-1">
            <Label>Password</Label>
            <Input meta={fields.password} type="password" />
          </div>
          <div className="space-y-1">
            <Label>Confirm Password</Label>
            <Input meta={fields.confirmPassword} type="password" />
          </div>
          <div className="flex justify-center">
            <Button
              type="submit"
              className="px-8 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-semibold shadow-md hover:opacity-90 transition"
            >
              Sign up
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
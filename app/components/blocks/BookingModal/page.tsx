"use client";

import { useEffect, useState, ChangeEvent } from "react";
import { POST } from "@/services/POST";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  propertyId: number;
  onClose: () => void;
};

type BookingForm = {
  name: string;
  email: string;
  checkin_date: string;
  checkout_date: string;
};

const initialForm: BookingForm = {
  name: "",
  email: "",
  checkin_date: "",
  checkout_date: "",
};

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-xl border border-white/20 bg-white/70 backdrop-blur-md",
        "px-4 py-3 text-body-md-normal text-ink-black-900",
        "outline-none transition",
        "focus:border-indigo-500/40 focus:ring-1 focus:ring-indigo-500/20",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        props.className,
      )}
    />
  );
}

export default function BookingModal({ propertyId, onClose }: Props) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<BookingForm>(initialForm);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [onClose]);

  const updateField =
    (key: keyof BookingForm) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
    };

  const handleBooking = async () => {
    const { name, email, checkin_date, checkout_date } = form;

    if (!name || !email || !checkin_date || !checkout_date) {
      alert("All fields are required");
      return;
    }

    
    try {
  setLoading(true);

  const res = await POST("/api/book", {
    property_id: propertyId,
    ...form,
  });
  console.log("Booking response:", res);
  alert("Booking created!");
  setForm(initialForm);
  onClose();

} catch (err: any) {
  if (err.status === 409) {
    alert("These dates are already booked. Please choose different dates.");
  } else {
    alert(err.message || "Something went wrong");
  }
} finally {
  setLoading(false);
}
  };
const isInvalid =
  !form.checkin_date ||
  !form.checkout_date ||
  new Date(form.checkin_date) > new Date(form.checkout_date);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-10">
      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* ACCENTS (same language as FAQ) */}
      <div className="pointer-events-none absolute top-10 left-10 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

      {/* MODAL CARD */}
      <div className="relative w-full max-w-md rounded-2xl border border-white/20 bg-white/70 p-6 shadow-xl backdrop-blur-md">
        {/* HEADER */}
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold">
            <span className="bg-linear-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Book Property
            </span>
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            Fill in your details to confirm booking
          </p>
        </div>

        {/* FORM */}
        <div className="space-y-4">
          <Input
            placeholder="Name"
            value={form.name}
            disabled={loading}
            onChange={updateField("name")}
          />

          <Input
            placeholder="Email"
            value={form.email}
            disabled={loading}
            onChange={updateField("email")}
          />

          <div className="space-y-1">
            <label className="text-sm text-gray-600">Check-in</label>
            <Input
              type="date"
              value={form.checkin_date}
              disabled={loading}
              onChange={updateField("checkin_date")}
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm text-gray-600">Check-out</label>
            <Input
              type="date"
              value={form.checkout_date}
              disabled={loading}
              onChange={updateField("checkout_date")}
            />
          </div>
        </div>

        {/* ACTIONS */}
        <div className="mt-6 flex gap-3">
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={loading}
            className="flex-1 rounded-xl px-6 py-3 font-semibold shadow-md transition-all
                    text-black bg-white/70 hover:bg-white/90
                   hover:opacity-90"
          >
            Cancel
          </Button>

          <Button
            onClick={handleBooking}
            disabled={loading||isInvalid}
            className="flex-1 rounded-xl px-6 py-3 font-semibold shadow-md transition-all
                   bg-linear-to-r from-indigo-600 to-cyan-500 text-white
                   hover:opacity-90"
          >
            {loading ? "Booking..." : "Confirm"}
          </Button>
        </div>
      </div>
    </div>
  );
}

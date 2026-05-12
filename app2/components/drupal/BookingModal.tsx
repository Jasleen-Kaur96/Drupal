"use client"

import { useEffect, useState, ChangeEvent } from "react"
import { POST } from "@/services/POST"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Props = {
  propertyId: number
  onClose: () => void
}

type BookingForm = {
  name: string
  email: string
  checkin_date: string
  checkout_date: string
}

const initialForm: BookingForm = {
  name: "",
  email: "",
  checkin_date: "",
  checkout_date: "",
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-xl border border-white/20 bg-white/70 backdrop-blur-md",
        "px-4 py-3 text-sm text-gray-900",
        "outline-none transition",
        "focus:border-indigo-500/40 focus:ring-1 focus:ring-indigo-500/20",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        props.className
      )}
    />
  )
}

export default function BookingModal({ propertyId, onClose }: Props) {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<BookingForm>(initialForm)

  // ESC close
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onEsc)
    return () => window.removeEventListener("keydown", onEsc)
  }, [onClose])

  // lock scroll
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [])

  const updateField =
    (key: keyof BookingForm) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }))
    }

  const handleBooking = async () => {
    const { name, email, checkin_date, checkout_date } = form

    if (!name || !email || !checkin_date || !checkout_date) {
      alert("All fields are required")
      return
    }

    try {
      setLoading(true)

      await POST("/api/book", {
        property_id: propertyId,
        ...form,
      })

      alert("Booking created!")
      setForm(initialForm)
      onClose()
    } catch (err: any) {
      if (err.status === 409) {
        alert("These dates are already booked.")
      } else {
        alert(err.message || "Something went wrong")
      }
    } finally {
      setLoading(false)
    }
  }

  const isInvalid =
    !form.checkin_date ||
    !form.checkout_date ||
    new Date(form.checkin_date) >= new Date(form.checkout_date)

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* CONTENT WRAPPER */}
      <div
        className="relative md:max-w-md md:px-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* MODAL / SHEET */}

        <div
          className={cn(
            "w-full bg-white/90 backdrop-blur-md shadow-xl border border-white/20",
            "rounded-2xl p-6 animate-none",
            "max-h-[90vh] flex flex-col"
          )}
        >
          {/* Drag handle (mobile only) */}
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-gray-300 md:hidden" />

          {/* HEADER */}
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold">
              <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                Book Property
              </span>
            </h2>
            <p className="mt-2 text-sm text-gray-600">Fill in your details</p>
          </div>

          {/* FORM */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-4">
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

            <div>
              <label className="text-sm text-gray-600">Check-in</label>
              <Input
                type="date"
                value={form.checkin_date}
                disabled={loading}
                onChange={updateField("checkin_date")}
              />
            </div>

            <div>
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
              onClick={onClose}
              disabled={loading}
              className="flex-1 rounded-xl bg-white/80 text-black"
            >
              Cancel
            </Button>

            <Button
              onClick={handleBooking}
              disabled={loading || isInvalid}
              className="flex-1 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white"
            >
              {loading ? "Booking..." : "Confirm"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

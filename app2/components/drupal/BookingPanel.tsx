"use client"

import { useState, ChangeEvent } from "react"
import { POST } from "@/services/POST"
import { Input } from "../ui/input"
import { useAuth } from "@/hooks/useAuth"
import { Button } from "@/components/ui/button"

type BookingForm = {
  name: string
  email: string
  checkin_date: string
  checkout_date: string
  guests: number
}

const initialForm: BookingForm = {
  name: "",
  email: "",
  checkin_date: "",
  checkout_date: "",
  guests: 1,
}
export default function BookingPanel({ propertyId, onBook }: any) {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<BookingForm>(initialForm)
  const updateField =
    (key: keyof BookingForm) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }))
    }
  const user = useAuth().getUser()
  const handleBooking = async () => {
    const { checkin_date, checkout_date, guests } = form
    let { name, email } = form
    if (user && user.email) {
      name = user.user
      email = user.email
    }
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
    } catch (err: any) {
      if (err.status === 409) {
        alert("These dates are already booked.")
      } else {
        alert(err.message || "Something went wrong")
      }
    } finally {
      setLoading(false)
    }
    onBook()
  }

  const isInvalid =
    !form.checkin_date ||
    !form.checkout_date ||
    new Date(form.checkin_date) >= new Date(form.checkout_date)
  return (
    <div className="flex w-full flex-col gap-4 rounded-2xl border border-white/20 bg-white/70 p-4 shadow-lg backdrop-blur-md dark:bg-white/5">
      {!user && (
        <>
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
        </>
      )}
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
      <div>
        <label className="text-sm text-gray-600">Guests</label>
        <Input
          type="number"
          min={1}
          value={form.guests}
          onChange={updateField("guests")}
        />
      </div>

      <Button
        onClick={handleBooking}
        disabled={loading || isInvalid}
        className=" rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white"
      >
        {loading ? "Booking..." : "Confirm"}
      </Button>
    </div>
  )
}

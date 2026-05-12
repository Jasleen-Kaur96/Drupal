"use client"
import { absoluteUrl } from "@/lib/utils"
import Image from "next/image"
// import BookNowButton from "../BookNowButton/page";
import { useState } from "react"
import BookingPanel from "./BookingPanel"
import BookNowButton from "./BookNowButton"
import BookingModal from "./BookingModal"
import { ImageProps } from "../primitives"
import { ResolvedImage } from "../resolver/ParagraphLogoGroupResolver"
// import BookingModal from "../BookingModal/page";

type PropertyDetailProps = {
  id: number
  title: string
  field_property_image: ResolvedImage
  field_price: string
  field_bedrooms: number
  field_bathrooms: number
  field_area: number
  field_property_type: string
  field_location: string
  field_description: {
    processed: string
  }
  field_gallery: ImageProps[]
  field_featured: boolean
}

export default function PropertyDetail({
  node,
}: {
  node: PropertyDetailProps
}) {
  const {
    id,
    title,
    field_property_image,
    field_price,
    field_bedrooms,
    field_bathrooms,
    field_area,
    field_property_type,
    field_location,
    field_description,
    field_gallery,
    field_featured,
  } = node
  const [open, setOpen] = useState(false)
  const [openSheet, setOpenSheet] = useState(false)
  const bookingPanelProps = {
    propertyId: id
  }
  const handleBook = () => {
    setOpen(true)
  }
  const handleMobileBook = () => {
    setOpenSheet(false)
    setOpen(true)
  }
  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white/90 p-4 md:hidden">
        <div className="flex justify-between items-center">
          <div className="text-lg font-semibold">₹ {field_price}</div>
          <button
            onClick={() => setOpenSheet(true)}
            className="rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-2 text-white font-semibold"
          >
            Book Now
          </button>
        </div>
      </div>
      <div className="grid md:grid-cols-[2fr,350px] gap-10 max-w-7xl mx-auto px-4 py-8">
        <div className="mx-auto max-w-6xl space-y-10 px-4 pb-8">
          {/* Header */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              {title}
            </h1>

            <span className="rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2 text-lg font-semibold text-white shadow-md">
              ₹ {field_price}
            </span>
          </div>

          {/* Main Image */}
          {field_property_image?.field_media_image && (
            <div className="relative h-72 w-full overflow-hidden rounded-3xl shadow-lg">
              <Image
                src={absoluteUrl(
                  field_property_image.field_media_image.uri.url
                )}
                alt={title}
                fill
                className="object-cover"
                priority
                unoptimized
              />
            </div>
          )}

          {/* Info Cards */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { label: "Beds", value: field_bedrooms, icon: "🛏" },
              { label: "Baths", value: field_bathrooms, icon: "🛁" },
              { label: "Area", value: field_area, icon: "📐" },
              { label: "Type", value: field_property_type, icon: "🏠" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/20 bg-white/70 p-4 text-center shadow-sm backdrop-blur-md dark:bg-white/5"
              >
                <div className="text-xl">{item.icon}</div>
                <div className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {item.value}
                </div>
                <div className="text-xs text-gray-500">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Location */}
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
            <span>📍</span>
            <span className="text-sm">{field_location}</span>
          </div>

          {/* Description */}
          {field_description?.processed && (
            <div className="rounded-2xl border border-white/20 bg-white/70 p-6 shadow-sm backdrop-blur-md dark:bg-white/5">
              <div
                className="prose max-w-none dark:prose-invert"
                dangerouslySetInnerHTML={{
                  __html: field_description.processed,
                }}
              />
            </div>
          )}

          {/* Gallery */}
          {field_gallery?.length > 0 && (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {field_gallery.map((img: any, i: number) => (
                <div
                  key={i}
                  className="relative h-48 w-full overflow-hidden rounded-xl"
                >
                  <div>{img.field_media_image.uri.url}</div>
                  <Image
                    src={absoluteUrl(img.field_media_image.uri.url)}
                    alt={`Gallery ${i}`}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="hidden md:block relative">
          <div className="sticky top-24">
            <BookingPanel {...bookingPanelProps} onBook={handleBook} />
          </div>
        </div>
      </div>
      {open && <BookingModal propertyId={id} onClose={() => setOpen(false)} />}
      {openSheet && (
        <div className="fixed inset-0 z-[9999] flex items-end md:hidden">
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpenSheet(false)}
          />

          {/* sheet */}
          <div
            className="relative w-full rounded-t-3xl bg-white p-5 shadow-xl animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* drag handle */}
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-gray-300" />

            <BookingPanel {...bookingPanelProps} onBook={handleMobileBook} />
          </div>
        </div>
      )}
    </>
  )
}

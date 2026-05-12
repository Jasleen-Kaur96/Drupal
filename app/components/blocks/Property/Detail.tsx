"use client";
import Image from "next/image";
import BookNowButton from "../BookNowButton/page";
import { useState } from "react";
import BookingModal from "../BookingModal/page";

type PropertyDetailProps = {
  id: number;
  title: string;
  image: any;
  price: string;
  fieldBedrooms: number;
  fieldBathrooms: number;
  fieldArea: number;
  fieldType: string;
  fieldLocation: string;
  body: any;
  fieldGallery: any[];
  fieldFeatured: boolean;
};

export default function PropertyDetail({
  id,
  title,
  image,
  price,
  fieldBedrooms,
  fieldBathrooms,
  fieldArea,
  fieldType,
  fieldLocation,
  body,
  fieldGallery,
  fieldFeatured,
}: PropertyDetailProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          {title}
        </h1>

        <span className="rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2 text-lg font-semibold text-white shadow-md">
          ₹ {price}
        </span>
      </div>

      {/* Main Image */}
      {image?.src && (
        <div className="relative h-100 w-full overflow-hidden rounded-3xl shadow-lg">
          <Image
            src={image.src}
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
          { label: "Beds", value: fieldBedrooms, icon: "🛏" },
          { label: "Baths", value: fieldBathrooms, icon: "🛁" },
          { label: "Area", value: fieldArea, icon: "📐" },
          { label: "Type", value: fieldType, icon: "🏠" },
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
        <span className="text-sm">{fieldLocation}</span>
      </div>

      {/* Description */}
      {body?.processed && (
        <div className="rounded-2xl border border-white/20 bg-white/70 p-6 shadow-sm backdrop-blur-md dark:bg-white/5">
          <div
            className="prose max-w-none dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: body.processed }}
          />
        </div>
      )}

      {/* Gallery */}
      {fieldGallery?.length > 0 && (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {fieldGallery.map((img: any, i: number) => (
            <div
              key={i}
              className="relative h-48 w-full overflow-hidden rounded-xl"
            >
              <Image
                src={img.mediaImage?.url}
                alt={`Gallery ${i}`}
                fill
                unoptimized
                className="object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      )}
      <BookNowButton onClick={() => setOpen(true)} />

      {open && <BookingModal propertyId={id} onClose={() => setOpen(false)} />}
    </div>
  );
}

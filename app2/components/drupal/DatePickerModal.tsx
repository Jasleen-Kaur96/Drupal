"use client";

import { useState, useEffect } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

type Props = {
  open: boolean;
  onClose: () => void;
  value?: Date;
  onSelect: (date: Date | undefined) => void;
  label: string;
};

export default function DatePickerModal({
  open,
  onClose,
  value,
  onSelect,
  label,
}: Props) {
  const [selected, setSelected] = useState<Date | undefined>(value);

  // sync when reopening
  useEffect(() => {
    setSelected(value);
  }, [value, open]);

  // ESC close
  useEffect(() => {
    if (!open) return;

    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  // scroll lock
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* modal */}
      <div
        className="relative w-full max-w-md rounded-2xl bg-white p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-4 text-lg font-semibold">{label}</h2>

        <DayPicker
          mode="single"
          selected={selected}
          onSelect={setSelected}
          disabled={{ before: new Date() }} // block past
        />

        <div className="mt-5 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-xl border py-2"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              onSelect(selected);
              onClose();
            }}
            disabled={!selected}
            className="flex-1 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 py-2 text-white"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
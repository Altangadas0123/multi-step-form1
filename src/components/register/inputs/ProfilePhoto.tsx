"use client";

import { useEffect, useRef, useState } from "react";
import { CloudUpload, X } from "lucide-react";
import { Field, FieldError, FieldLabel } from "../../ui/field";

type ProfilePhotoProps = {
  value?: File;
  error?: string;
  onChange: (file?: File) => void;
};

export const ProfilePhoto = ({ value, error, onChange }: ProfilePhotoProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!value) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(value);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [value]);

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(undefined);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <Field className="gap-1.5">
      <FieldLabel className={error ? "text-[#FFADC3]" : "text-[#FAF5FF]"}>
        Profile photo
      </FieldLabel>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onChange(file);
        }}
        className="hidden"
      />

      {!value ? (
        <div
          onClick={() => inputRef.current?.click()}
          className={`flex h-32 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed bg-white/5 transition hover:bg-white/10 ${
            error ? "border-[#E7000B]" : "border-white/25"
          }`}
        >
          <CloudUpload className="mb-2 h-6 w-6 text-[#BE94FD]" />
          <p className="text-sm font-medium text-[#FAF5FF]">Choose a photo</p>
          <p className="mt-1 text-xs text-[#FAF5FF]/50">
            JPG, PNG or WebP · Up to 5 MB
          </p>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          className="flex cursor-pointer items-center justify-between rounded-xl border border-white/20 bg-white/5 p-4 transition hover:bg-white/10"
        >
          <div className="flex items-center gap-4">
            {previewUrl && (
              <img
                src={previewUrl}
                alt="Profile preview"
                className="h-14 w-14 rounded-full object-cover"
              />
            )}
            <div>
              <p className="text-sm font-medium text-[#FAF5FF]">{value.name}</p>
              <p className="text-xs text-[#FAF5FF]/70">Choose another photo</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClear}
            className="rounded-full p-1 text-[#FAF5FF]/70 hover:bg-white/10 hover:text-[#FAF5FF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {error && (
        <FieldError className="text-xs text-[#FFADC3]">{error}</FieldError>
      )}
    </Field>
  );
};

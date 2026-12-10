"use client";

import { Check, Save } from "lucide-react";

/** Compact save control shown next to Share on calculators that hold a personal list. */
export function DeviceSaveButton({
  saved,
  dirty,
  onSave,
  onClear,
}: {
  saved: boolean;
  dirty: boolean;
  onSave: () => void;
  onClear: () => void;
}) {
  const base = "flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-medium hover:bg-surface";
  if (saved && !dirty) {
    return (
      <div className="flex items-center gap-1">
        <span className="flex min-h-11 items-center gap-2 px-2 text-sm text-muted" role="status">
          <Check size={16} aria-hidden="true" /> Saved on this device
        </span>
        <button type="button" onClick={onClear} className={base} title="Remove the saved copy from this browser">
          Forget
        </button>
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={onSave}
      className={base}
      aria-label={saved ? "Save changes on this device" : "Save on this device"}
      title="Keep this list in this browser so it’s here next time. Nothing is uploaded."
    >
      <Save size={16} aria-hidden="true" />
      {saved ? "Save changes" : "Save"}
    </button>
  );
}

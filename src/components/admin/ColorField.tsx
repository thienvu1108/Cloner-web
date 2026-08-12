"use client";

const HEX = /^#[0-9a-fA-F]{6}$/;

export function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
}) {
  const pickable = HEX.test(value);

  return (
    <div className="flex items-center gap-3">
      {pickable ? (
        <input
          type="color"
          aria-label={`${label} colour picker`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-9 w-9 shrink-0 cursor-pointer rounded border border-neutral-300 bg-white p-0.5"
        />
      ) : (
        <span
          aria-hidden
          className="h-9 w-9 shrink-0 rounded border border-neutral-300"
          style={{ background: value }}
        />
      )}
      <div className="min-w-0 flex-1">
        <label className="block text-sm font-medium text-neutral-700">
          {label}
          <input
            type="text"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 font-mono text-sm outline-none focus:border-neutral-900"
          />
        </label>
      </div>
    </div>
  );
}

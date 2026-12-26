"use client";

/** A question answered by pressing one or more chips. Real radio buttons and checkboxes underneath, so keyboards and screen readers know them. */
export default function Chips({ legend, options, chosen, onChange, many = false, name, hideLegend = false }: {
  legend: string; name: string; options: readonly { value: string; label: string }[]; chosen: readonly string[]; onChange: (chosen: string[]) => void; many?: boolean; hideLegend?: boolean;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className={hideLegend ? "sr-only" : "mb-3 font-display text-lg font-semibold text-softwhite"}>{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o) => (
          <label key={o.value} className="relative flex min-h-[46px] cursor-pointer items-center rounded-full border border-white/30 px-4 text-[15px] text-softwhite transition-colors hover:border-emerald-deep has-[:checked]:border-emerald-deep has-[:checked]:bg-emerald-deep has-[:checked]:font-semibold has-[:checked]:text-obsidian has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[3px] has-[:focus-visible]:outline-emerald-deep">
            <input
              type={many ? "checkbox" : "radio"} name={name} value={o.value} checked={chosen.includes(o.value)}
              onChange={() => onChange(many ? (chosen.includes(o.value) ? chosen.filter((c) => c !== o.value) : [...chosen, o.value]) : [o.value])}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

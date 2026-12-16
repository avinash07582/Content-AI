import { cn } from "cn"

function Textarea({
  className,
  ...props
}) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-24 w-full rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm leading-relaxed text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-all duration-150 outline-none placeholder:text-[#A3A3A3] hover:border-[#D4D4D4] focus-visible:border-[#111111] focus-visible:ring-3 focus-visible:ring-[#111111]/10 disabled:cursor-not-allowed disabled:bg-[#F5F5F5] disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }

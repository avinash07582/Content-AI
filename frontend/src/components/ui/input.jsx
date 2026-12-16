import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({
  className,
  type,
  ...props
}) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-all duration-150 outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-[#111111] placeholder:text-[#A3A3A3] hover:border-[#D4D4D4] focus-visible:border-[#111111] focus-visible:ring-3 focus-visible:ring-[#111111]/10 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-[#F5F5F5] disabled:opacity-50",
        className
      )}
      {...props} />
  )
}

export { Input }

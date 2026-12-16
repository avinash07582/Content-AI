import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all duration-200 ease-out outline-none select-none focus-visible:border-[#111111] focus-visible:ring-3 focus-visible:ring-[#111111]/12 active:not-aria-[haspopup]:scale-[0.985] disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-[#111111] text-[#FFFFFF] shadow-[0_1px_2px_rgba(0,0,0,0.08)] hover:bg-[#262626]",
        brand:
          "bg-[#111111] text-[#FFFFFF] shadow-[0_1px_2px_rgba(0,0,0,0.08)] hover:bg-[#262626]",
        outline:
          "border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:border-[#D4D4D4] hover:bg-[#F5F5F5] hover:text-[#111111]",
        secondary:
          "bg-[#F5F5F5] text-[#111111] hover:bg-[#EAEAEA]",
        ghost:
          "text-[#737373] hover:bg-[#F5F5F5] hover:text-[#111111]",
        destructive:
          "border border-[#E5E5E5] bg-[#F5F5F5] text-[#111111] hover:bg-[#EAEAEA]",
        link: "text-[#111111] underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-9 gap-2 px-3.5 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        xs: "h-7 gap-1 rounded-lg px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-lg px-3 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-11 gap-2 px-5 text-sm font-semibold",
        icon: "size-9 rounded-xl",
        "icon-xs": "size-6 rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8 rounded-lg",
        "icon-lg": "size-10 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export { Button, buttonVariants }

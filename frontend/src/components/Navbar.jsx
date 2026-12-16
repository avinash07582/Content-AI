import { LayoutDashboard, Loader2, LogOut, Sparkle, Sparkles } from "lucide-react"
import { Button } from "./ui/button"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { api } from "@/lib/api"
import { useState } from "react"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Generate", path: "/generate", icon: Sparkles },
]

const Navbar = ({ setUser, user }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const [loggingOut, setLoggingOut] = useState(false)

  const handleLogout = async () => {
    try {
      setLoggingOut(true)
      await api.delete("/api/auth/logout")
      setUser(null)
      navigate("/", { replace: true })
    } catch (error) {
      console.log(error.message)
      setLoggingOut(false)
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5E5E5] bg-[#FFFFFF]/90 backdrop-blur-md supports-[backdrop-filter]:bg-[#FFFFFF]/80">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="group flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl py-1 pr-2 text-left transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/25"
          >
            <div className="flex size-9 items-center justify-center rounded-xl bg-[#111111] text-[#FFFFFF] transition-transform duration-200 group-hover:scale-105">
              <Sparkle className="size-4.5" />
            </div>

            <div className="flex flex-col">
              <span className="text-base font-semibold leading-none tracking-tight text-[#171717]">
                Content AI
              </span>
              <span className="hidden text-[10px] font-medium tracking-wide text-[#A3A3A3] sm:block">
                Studio
              </span>
            </div>
          </button>

          {/* Navigation Links */}
          <div className="flex items-center gap-1 rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] p-1">
            {navItems.map(({ label, path, icon: Icon }) => {
              const isActive = location.pathname === path
              return (
                <Link
                  key={path}
                  to={path}
                  className={cn(
                    "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 sm:text-sm",
                    isActive
                      ? "bg-[#FFFFFF] text-[#111111] ring-1 ring-[#E5E5E5] shadow-2xs"
                      : "text-[#737373] hover:text-[#111111]"
                  )}
                >
                  <Icon className={cn("size-3.5 sm:size-4", isActive ? "text-[#111111]" : "text-[#737373]")} />
                  <span>{label}</span>
                </Link>
              )
            })}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {user?.name && (
            <div className="hidden items-center gap-2 rounded-full border border-[#E5E5E5] bg-[#F5F5F5] py-1 pr-3 pl-1.5 md:flex">
              <span className="flex size-6 items-center justify-center rounded-full bg-[#111111] text-[11px] font-semibold text-[#FFFFFF]">
                {user.name.trim().charAt(0).toUpperCase()}
              </span>
              <span className="max-w-[140px] truncate text-xs font-medium text-[#111111]">
                {user.name}
              </span>
            </div>
          )}

          <Button
            onClick={handleLogout}
            disabled={loggingOut}
            variant="outline"
            size="sm"
            className="gap-1.5 border-[#E5E5E5] text-[#737373] hover:bg-[#F5F5F5] hover:text-[#111111]"
          >
            {loggingOut ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <LogOut className="size-3.5 shrink-0" />
            )}
            <span className="hidden sm:inline">LogOut</span>
          </Button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar

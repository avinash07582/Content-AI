import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { api } from "@/lib/api"
import { AlertCircle, ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, Sparkle, User } from "lucide-react"

const Register = ({ onLogin }) => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await api.post("/api/auth/signup", {
        name,
        email,
        password,
      })

      onLogin(response.data.user)
      navigate("/dashboard", { replace: true })
      setLoading(false)
      setEmail("")
      setPassword("")
      setName("")
    } catch (error) {
      console.log(error.message)
      setError(error.response?.data?.message || "Sign up failed. Please try again")
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#F5F5F5] p-4 sm:p-6">
      <div className="bg-studio-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 w-full max-w-md space-y-6 animate-fade-up">
        {/* Brand Link */}
        <div className="flex justify-center">
          <Link
            to="/"
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-1.5 shadow-2xs transition-all hover:border-[#111111]/30 hover:bg-[#FFFFFF]"
          >
            <span className="flex size-7 items-center justify-center rounded-lg bg-[#111111] text-[#FFFFFF] transition-transform duration-200 group-hover:scale-105">
              <Sparkle className="size-3.5" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-[#171717]">
              Content AI
            </span>
          </Link>
        </div>

        <Card className="gap-0 overflow-hidden border-0 bg-[#FFFFFF] py-0 ring-1 ring-[#E5E5E5] shadow-[0_14px_40px_-14px_rgba(0,0,0,0.08)]">
          <CardHeader className="space-y-2 px-6 pt-7 pb-4 sm:px-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <CardTitle className="text-2xl font-semibold tracking-tight text-[#171717]">
                  Create New Account
                </CardTitle>
                <CardDescription className="mt-1.5 text-sm leading-relaxed text-[#737373]">
                  Enter your details below to launch your Content AI studio.
                </CardDescription>
              </div>

              <Link
                to="/login"
                className="shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium text-[#111111] transition-colors hover:bg-[#F5F5F5]"
              >
                Sign In
              </Link>
            </div>
          </CardHeader>

          <CardContent className="px-6 pb-7 sm:px-8 sm:pb-8">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <div className="relative">
                  <User className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#737373]" />
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    required
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    className="h-11 pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#737373]" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    required
                    className="h-11 pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#737373]" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    minLength={8}
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    required
                    className="h-11 pr-10 pl-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-md p-1 text-[#737373] transition-colors hover:bg-[#F5F5F5] hover:text-[#111111]"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
                <p className="text-xs text-[#A3A3A3]">
                  Password must be at least 8 characters long.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="animate-shake-subtle flex items-start gap-2.5 rounded-xl border border-[#111111]/20 bg-[#F5F5F5] px-3.5 py-2.5 text-sm text-[#111111]"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-[#111111]" />
                  <span>{error}</span>
                </div>
              )}

              <Button
                type="submit"
                variant="default"
                size="lg"
                disabled={loading}
                className="mt-2 h-11 w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    <span>Creating account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 border-t border-[#E5E5E5] pt-5 text-center text-sm text-[#737373]">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-[#111111] transition-colors hover:underline"
              >
                Sign In
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Register

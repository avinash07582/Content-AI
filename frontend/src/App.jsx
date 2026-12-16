import { Navigate, Route, Routes, useNavigate } from "react-router-dom"
import Register from "./pages/Register"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import GenerateContent from "./pages/GenerateContent"
import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card"
import { ArrowRight, FileText, Film, Play, Sparkle, Sparkles } from "lucide-react"
import { Button } from "./components/ui/button"
import { api } from "./lib/api"

const showcaseTools = [
  {
    title: "Blog Generator",
    description: "Structured, long-form articles tailored to your topic and SEO keywords.",
    icon: FileText,
    badge: "Long-form",
  },
  {
    title: "Youtube Description",
    description: "Engaging video summaries, hooks, and searchable tags ready to publish.",
    icon: Play,
    badge: "Video SEO",
  },
  {
    title: "Social Captions",
    description: "Scroll-stopping captions with crisp hooks and relevant hashtags.",
    icon: Film,
    badge: "Social",
  },
]

const AuthScreen = () => {
  const navigation = useNavigate()

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#FFFFFF] bg-ambient-mesh text-[#111111]">
      <div className="bg-studio-grid pointer-events-none absolute inset-0 opacity-65" />

      {/* Top Navigation Strip */}
      <header className="relative z-10 mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 animate-fade-in">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-xl bg-[#111111] text-[#FFFFFF] shadow-2xs">
            <Sparkle className="size-4.5" />
          </div>
          <span className="text-base font-semibold tracking-tight text-[#171717] sm:text-lg">
            Content AI
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigation("/login")}
          >
            Login
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={() => navigation("/register")}
          >
            SignUp
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-4 pt-10 pb-16 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        {/* Hero Pill */}
        <div
          style={{ "--stagger": 0 }}
          className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#171717] shadow-2xs"
        >
          <Sparkles className="size-3.5 text-[#111111]" />
          <span>AI-Powered Content Workspace</span>
        </div>

        {/* Headline */}
        <h1
          style={{ "--stagger": 1 }}
          className="animate-fade-up max-w-3xl text-center text-4xl font-semibold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl"
        >
          Write publish-ready content{" "}
          <span className="text-[#737373]">in seconds</span>
        </h1>

        <p
          style={{ "--stagger": 2 }}
          className="animate-fade-up mt-4 max-w-xl text-center text-base leading-relaxed text-[#737373] sm:text-lg"
        >
          Turn a single topic into polished blog posts, YouTube descriptions, and social captions—saved automatically in your studio.
        </p>

        {/* Auth Gateway Card */}
        <div
          style={{ "--stagger": 3 }}
          className="animate-fade-up mt-9 w-full max-w-md"
        >
          <Card className="border-0 bg-[#FFFFFF] ring-1 ring-[#E5E5E5] shadow-[0_12px_36px_-14px_rgba(0,0,0,0.08)]">
            <CardHeader className="items-center pb-2 text-center">
              <div className="mb-2 flex size-12 items-center justify-center rounded-2xl bg-[#111111] text-[#FFFFFF]">
                <Sparkle className="size-6" />
              </div>

              <CardTitle className="text-2xl font-semibold tracking-tight text-[#171717]">
                Welcome to Content AI
              </CardTitle>

              <CardDescription className="text-sm text-[#737373]">
                Sign in or create an account to generate content
              </CardDescription>
            </CardHeader>

            <CardContent className="grid gap-3 pt-2">
              <Button
                variant="default"
                size="lg"
                onClick={() => navigation("/login")}
                className="w-full justify-between px-5"
              >
                <span>Login</span>
                <ArrowRight className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5" />
              </Button>
              <Button
                onClick={() => navigation("/register")}
                className="w-full"
                size="lg"
                variant="outline"
              >
                SignUp
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Studio Capabilities Preview */}
        <div className="mt-14 grid w-full gap-4 sm:grid-cols-3">
          {showcaseTools.map(({ title, description, icon: Icon, badge }, idx) => (
            <Card
              key={title}
              style={{ "--stagger": idx + 4 }}
              className="animate-fade-up border-0 bg-[#FFFFFF] ring-1 ring-[#E5E5E5] hover:-translate-y-0.5 hover:bg-[#F5F5F5]/60 hover:ring-[#D4D4D4] hover:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.08)]"
            >
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] text-[#111111]">
                    <Icon className="size-5" />
                  </div>
                  <span className="rounded-full border border-[#E5E5E5] bg-[#F5F5F5] px-2.5 py-0.5 text-[11px] font-medium text-[#737373]">
                    {badge}
                  </span>
                </div>
                <div>
                  <h2 className="font-semibold tracking-tight text-[#171717]">{title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#737373]">
                    {description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getUser = async () => {
      try {
        const response = await api.get("/api/auth/get-user")
        setLoading(false)
        setUser(response.data.user)
      } catch (error) {
        console.log(error.message)
        setUser(null)
        setLoading(false)
      }
    }
    getUser()
  }, [])

  if (loading) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#FFFFFF]">
        <div className="flex flex-col items-center gap-4 animate-fade-in">
          <div className="relative flex size-14 items-center justify-center rounded-2xl bg-[#111111] text-[#FFFFFF] animate-pulse-soft">
            <Sparkle className="size-6" />
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-[#737373]">
            <span className="size-4 animate-spin rounded-full border-2 border-[#E5E5E5] border-t-[#111111]" />
            <span>Loading Content AI...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111]">
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <AuthScreen />} />
        <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <Register onLogin={setUser} />} />
        <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login onLogin={setUser} />} />
        <Route path="/dashboard" element={user ? <Dashboard onLogout={setUser} user={user} /> : <Navigate to="/" replace />} />
        <Route path="/generate" element={user ? <GenerateContent onLogout={setUser} user={user} /> : <Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App

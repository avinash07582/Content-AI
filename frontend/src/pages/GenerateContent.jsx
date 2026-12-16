import Navbar from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { api } from "@/lib/api"
import { cn } from "@/lib/utils"
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  FileText,
  Film,
  Loader2,
  Play,
  Sparkle,
  Sparkles,
  Wand2,
} from "lucide-react"
import { useState } from "react"
import { Link, useSearchParams } from "react-router-dom"

const tools = [
  {
    title: "Blog Generator",
    shortDesc: "Long-form article",
    topicPlaceholder: "e.g., Modern State Management in React 19",
    icon: FileText,
    id: "BLOG",
  },
  {
    title: "Youtube Description",
    shortDesc: "Video SEO & hooks",
    topicPlaceholder: "e.g., Building a Full-Stack AI App from Scratch",
    icon: Play,
    id: "YOUTUBE_DESCRIPTION",
  },
  {
    title: "Social Captions",
    shortDesc: "Engaging post copy",
    topicPlaceholder: "e.g., Launching our new developer productivity tool",
    icon: Film,
    id: "SOCIAL_CAPTION",
  },
]

const GenerateContent = ({ onLogout, user }) => {
  const [searchParams] = useSearchParams()
  const [type, setType] = useState(searchParams.get("type") || "BLOG")

  const [topic, setTopic] = useState("")
  const [keywords, setKeywords] = useState("")
  const [instructions, setInstructions] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [generatedContent, setGeneratedContent] = useState(null)
  const [copied, setCopied] = useState(false)

  const activeTool = tools.find((tool) => tool.id === type) || tools[0]

  const handleGenerate = async (e) => {
    e.preventDefault()
    if (!topic.trim()) return
    setLoading(true)
    setError("")
    setGeneratedContent(null)

    try {
      const response = await api.post("/api/content/generate", {
        topic: topic.trim(),
        type: type.trim(),
        keywords: keywords.trim(),
        instructions: instructions.trim(),
      })
      setGeneratedContent(response.data?.content)
      setLoading(false)
    } catch (error) {
      console.log(error.message)
      setError(error.response?.data?.message || "Unable to generate content")
      setLoading(false)
    }
  }

  const handleCopy = async () => {
    if (!generatedContent) return
    await navigator.clipboard.writeText(generatedContent)
    setCopied(true)
    setTimeout(() => {
      setCopied(false)
    }, 2000)
  }

  const wordCount = generatedContent
    ? generatedContent.trim().split(/\s+/).filter(Boolean).length
    : 0

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111]">
      <Navbar setUser={onLogout} user={user} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          style={{ "--stagger": 0 }}
          className="animate-fade-up flex flex-col gap-3 border-b border-[#E5E5E5] pb-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="space-y-1">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737373] transition-colors hover:text-[#111111]"
            >
              <ArrowLeft className="size-3.5" />
              <span>Back to Dashboard</span>
            </Link>
            <h1 className="text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
              Content Generator
            </h1>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E5E5E5] bg-[#F5F5F5] px-3 py-1.5 text-xs font-medium text-[#171717]">
            <Wand2 className="size-3.5 text-[#111111]" />
            <span>Mode: {activeTool.title}</span>
          </div>
        </div>

        {/* Format Selector */}
        <div
          style={{ "--stagger": 1 }}
          className="animate-fade-up grid gap-2.5 sm:grid-cols-3"
        >
          {tools.map(({ title, shortDesc, icon: Icon, id }) => {
            const isSelected = type === id
            return (
              <Button
                key={id}
                type="button"
                variant="outline"
                onClick={() => setType(id)}
                className={cn(
                  "h-auto justify-start gap-3 rounded-2xl px-4 py-3 text-left transition-all duration-200",
                  isSelected
                    ? "border-[#111111] bg-[#FFFFFF] text-[#111111] ring-1 ring-[#111111] shadow-[0_6px_18px_-10px_rgba(0,0,0,0.12)] hover:border-[#111111] hover:bg-[#FFFFFF]"
                    : "border-[#E5E5E5] bg-[#FFFFFF] text-[#737373] hover:border-[#D4D4D4] hover:bg-[#F5F5F5] hover:text-[#111111]"
                )}
              >
                <div
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-xl border transition-colors",
                    isSelected
                      ? "border-[#111111] bg-[#111111] text-[#FFFFFF]"
                      : "border-[#E5E5E5] bg-[#F5F5F5] text-[#737373]"
                  )}
                >
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-[#171717]">{title}</div>
                  <div className="truncate text-[11px] font-normal text-[#737373]">
                    {shortDesc}
                  </div>
                </div>
              </Button>
            )
          })}
        </div>

        {/* Two-column Studio Grid */}
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Prompt Configuration Form */}
          <Card
            style={{ "--stagger": 2 }}
            className="animate-fade-up border-0 bg-[#FFFFFF] py-0 ring-1 ring-[#E5E5E5] lg:col-span-5"
          >
            <CardContent className="p-5 sm:p-6">
              <form className="space-y-5" onSubmit={handleGenerate}>
                <div className="space-y-2">
                  <Label htmlFor="topic">Topic</Label>
                  <Input
                    id="topic"
                    placeholder={activeTool.topicPlaceholder}
                    required
                    onChange={(e) => setTopic(e.target.value)}
                    value={topic}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="keywords">
                    Keywords{" "}
                    <span className="text-xs font-normal text-[#A3A3A3]">
                      (Optional)
                    </span>
                  </Label>
                  <Input
                    id="keywords"
                    placeholder="React, JavaScript, Web Development..."
                    onChange={(e) => setKeywords(e.target.value)}
                    value={keywords}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="instructions">
                    Instructions{" "}
                    <span className="text-xs font-normal text-[#A3A3A3]">
                      (Optional)
                    </span>
                  </Label>
                  <Textarea
                    id="instructions"
                    placeholder="Tone, target audience, structure, or specific points to include..."
                    rows={4}
                    onChange={(e) => setInstructions(e.target.value)}
                    value={instructions}
                  />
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
                  className="h-11 w-full"
                  disabled={loading || !topic.trim()}
                >
                  {loading ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <Sparkle className="size-4" />
                      <span>Generate Content</span>
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* AI Output Canvas */}
          <div
            style={{ "--stagger": 3 }}
            className="animate-fade-up lg:col-span-7"
          >
            {loading ? (
              <Card className="overflow-hidden border-0 bg-[#FFFFFF] py-0 ring-1 ring-[#E5E5E5]">
                <CardContent className="space-y-5 p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#111111] text-[#FFFFFF] animate-pulse-soft">
                      <Sparkles className="size-5" />
                    </div>
                    <div>
                      <h2 className="font-semibold text-[#171717]">
                        Crafting your content...
                      </h2>
                      <p className="text-xs text-[#737373]">
                        Structuring ideas and polishing tone for {activeTool.title}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 rounded-xl border border-[#E5E5E5] bg-[#F5F5F5]/60 p-4 sm:p-5">
                    <div className="ai-shimmer h-4 w-3/4 rounded-md" />
                    <div className="ai-shimmer h-4 w-full rounded-md" />
                    <div className="ai-shimmer h-4 w-11/12 rounded-md" />
                    <div className="ai-shimmer h-4 w-5/6 rounded-md" />
                    <div className="pt-2" />
                    <div className="ai-shimmer h-4 w-full rounded-md" />
                    <div className="ai-shimmer h-4 w-4/5 rounded-md" />
                    <div className="ai-shimmer h-4 w-2/3 rounded-md" />
                  </div>
                </CardContent>
              </Card>
            ) : generatedContent ? (
              <Card className="animate-scale-in overflow-hidden border-0 bg-[#FFFFFF] py-0 ring-1 ring-[#E5E5E5] shadow-[0_12px_32px_-14px_rgba(0,0,0,0.08)]">
                <CardContent className="space-y-5 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-xl bg-[#111111] text-[#FFFFFF]">
                        <Sparkles className="size-5" />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="font-semibold text-[#171717]">
                            Generated Content
                          </h2>
                          <span className="rounded-full border border-[#E5E5E5] bg-[#F5F5F5] px-2 py-0.5 text-[11px] font-medium text-[#737373]">
                            {wordCount} words
                          </span>
                        </div>
                        <p className="text-xs text-[#737373]">
                          Your AI-generated content is ready
                        </p>
                      </div>
                    </div>

                    <Button
                      onClick={handleCopy}
                      size="sm"
                      variant={copied ? "default" : "outline"}
                      className="gap-2 rounded-xl"
                    >
                      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                      <span>{copied ? "Copied Successfully!" : "Copy"}</span>
                    </Button>
                  </div>

                  {/* Generated Text */}
                  <div className="rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] p-4 sm:p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <Sparkles className="size-3.5 text-[#111111]" />
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#171717]">
                        AI Output
                      </span>
                    </div>

                    <div className="max-h-[540px] overflow-y-auto pr-1 text-sm leading-7 whitespace-pre-wrap break-words text-[#111111]">
                      {generatedContent}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between gap-2 border-t border-[#E5E5E5] pt-3.5 text-xs text-[#737373]">
                    <span className="flex items-center gap-1.5">
                      <Check className="size-3.5 text-[#111111]" />
                      AI content generated successfully
                    </span>
                    <Link
                      to="/dashboard"
                      className="font-medium text-[#111111] hover:underline"
                    >
                      View in library
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-dashed border-[#E5E5E5] bg-[#F5F5F5]/55 py-0 shadow-none">
                <CardContent className="flex min-h-[360px] flex-col items-center justify-center p-8 text-center">
                  <div className="mb-4 flex size-14 items-center justify-center rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111]">
                    <Sparkles className="size-6" />
                  </div>
                  <h2 className="text-base font-semibold text-[#171717]">
                    Ready to generate
                  </h2>
                  <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-[#737373]">
                    Enter your topic, optional keywords, and any custom instructions on the left—your publish-ready {activeTool.title.toLowerCase()} will appear here.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default GenerateContent

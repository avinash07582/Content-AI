import Navbar from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { api } from "@/lib/api"
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  FileText,
  Film,
  Play,
  Plus,
  Sparkles,
  X,
} from "lucide-react"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const tools = [
  {
    title: "Blog Generator",
    subtitle: "Structured long-form articles & guides",
    icon: FileText,
    type: "BLOG",
  },
  {
    title: "Youtube Description",
    subtitle: "SEO-friendly video summaries & tags",
    icon: Play,
    type: "YOUTUBE_DESCRIPTION",
  },
  {
    title: "Social Captions",
    subtitle: "Engaging hooks & ready-to-post captions",
    icon: Film,
    type: "SOCIAL_CAPTION",
  },
]

const typeMetaMap = Object.fromEntries(tools.map((t) => [t.type, t]))

const Dashboard = ({ onLogout, user }) => {
  const [contents, setContents] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [totalContent, setTotalContent] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(null)
  const [selectedItem, setSelectedItem] = useState(null)

  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true)
        setError("")

        const response = await api.get("/api/content/my-content", {
          params: { page },
        })
        setContents(response.data.contents)
        setTotalContent(response.data.totalContent)
        setTotalPages(response.data.totalPages)
        setPage(response.data.currentPage)
        setLoading(false)
      } catch (error) {
        console.log(error.message)
        setError(error.response?.data?.message || "Failed to Load content")
        setLoading(false)
      }
    }
    fetchContent()
  }, [page])

  useEffect(() => {
    if (!selectedItem) return
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedItem(null)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedItem])

  const copyContent = async (item) => {
    try {
      await navigator.clipboard.writeText(item.content)
      setCopied(item.id)
      setTimeout(() => {
        setCopied(null)
      }, 2000)
    } catch (error) {
      console.log(error.message)
      setError("Failed to Copy Content")
    }
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111]">
      <Navbar setUser={onLogout} user={user} />

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Hero Header */}
        <section
          style={{ "--stagger": 0 }}
          className="animate-fade-up flex flex-col justify-between gap-4 border-b border-[#E5E5E5] pb-8 sm:flex-row sm:items-end"
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-[#F5F5F5] px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-[#737373]">
              <Sparkles className="size-3 text-[#111111]" />
              <span>Workspace</span>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
              {user?.name ? `Welcome back, ${user.name.split(" ")[0]}` : "Content Studio"}
            </h1>
            <p className="text-sm text-[#737373]">
              Choose a generator to create new content or manage your saved library below.
            </p>
          </div>

          <Link to="/generate" className="shrink-0">
            <Button variant="default" size="lg" className="w-full sm:w-auto">
              <Plus className="size-4" />
              <span>New Content</span>
            </Button>
          </Link>
        </section>

        {/* Quick-Launch Generator Cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map(({ title, subtitle, icon: Icon, type }, idx) => (
            <Link
              key={title}
              to={`/generate?type=${type}`}
              style={{ "--stagger": idx + 1 }}
              className="animate-fade-up block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <Card className="group h-full cursor-pointer border-0 bg-[#FFFFFF] py-0 ring-1 ring-[#E5E5E5] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5F5F5]/60 hover:ring-[#D4D4D4] hover:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.08)]">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] text-[#111111] transition-all duration-200 group-hover:scale-105 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-[#FFFFFF]">
                    <Icon className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-semibold tracking-tight text-[#171717]">
                      {title}
                    </h2>
                    <p className="mt-0.5 truncate text-xs text-[#737373]">
                      {subtitle}
                    </p>
                  </div>
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] text-[#737373] transition-all duration-200 group-hover:border-[#D4D4D4] group-hover:bg-[#F5F5F5] group-hover:text-[#111111]">
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </section>

        {/* Content Library */}
        <section
          style={{ "--stagger": 4 }}
          className="animate-fade-up space-y-5"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-[#171717]">
                My Contents
              </h2>
              <p className="text-xs text-[#737373] sm:text-sm">
                Previously generated drafts saved in your account
              </p>
            </div>
            <span className="inline-flex items-center rounded-full border border-[#E5E5E5] bg-[#F5F5F5] px-3 py-1 text-xs font-medium text-[#171717]">
              {totalContent} {totalContent === 1 ? "Content" : "Contents"}
            </span>
          </div>

          {loading ? (
            <div className="space-y-3" aria-label="Loading Content">
              {[0, 1, 2].map((skeleton) => (
                <Card key={skeleton} className="py-0">
                  <CardContent className="flex items-center justify-between gap-4 p-5">
                    <div className="flex min-w-0 flex-1 items-center gap-3.5">
                      <div className="skeleton-shimmer size-10 shrink-0 rounded-xl" />
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="skeleton-shimmer h-4 w-2/3 max-w-xs rounded-md" />
                        <div className="skeleton-shimmer h-3 w-1/3 max-w-[160px] rounded-md" />
                      </div>
                    </div>
                    <div className="skeleton-shimmer h-8 w-20 shrink-0 rounded-lg" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : error ? (
            <Card className="border-[#E5E5E5] bg-[#F5F5F5] py-0">
              <CardContent className="flex flex-col items-center gap-2 py-10 text-center">
                <div className="flex size-11 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111]">
                  <AlertCircle className="size-5" />
                </div>
                <p className="text-sm font-medium text-[#111111]">{error}</p>
              </CardContent>
            </Card>
          ) : contents.length === 0 ? (
            <Card className="border-dashed border-[#E5E5E5] bg-[#F5F5F5]/60 py-0 shadow-none">
              <CardContent className="flex flex-col items-center py-14 text-center">
                <div className="mb-4 flex size-14 items-center justify-center rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111]">
                  <FileText className="size-6" />
                </div>
                <span className="text-base font-semibold text-[#171717]">
                  No Content has been Generated
                </span>
                <p className="mt-1 max-w-sm text-sm text-[#737373]">
                  Pick a template above or head to the studio to generate your first piece of AI content.
                </p>
                <Link to="/generate" className="mt-5">
                  <Button variant="default">
                    <Sparkles className="size-4" />
                    <span>Generate Content</span>
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="space-y-3">
                {contents.map((item, idx) => {
                  const meta = typeMetaMap[item.type] || { icon: FileText }
                  const TypeIcon = meta.icon
                  const isCopied = copied === item.id

                  return (
                    <Card
                      key={item.id}
                      style={{ "--stagger": idx }}
                      className="animate-fade-up group bg-[#FFFFFF] py-0 transition-all duration-200 hover:bg-[#F5F5F5]/45 hover:ring-[#D4D4D4] hover:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.07)]"
                    >
                      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                        <div className="flex min-w-0 flex-1 items-start gap-3.5">
                          <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] text-[#737373] transition-colors group-hover:border-[#D4D4D4] group-hover:text-[#111111]">
                            <TypeIcon className="size-4.5" />
                          </div>

                          <div className="min-w-0 flex-1 space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3
                                onClick={() => setSelectedItem(item)}
                                className="cursor-pointer break-words font-semibold text-[#171717] transition-colors hover:underline"
                              >
                                {item.title}
                              </h3>
                              <span className="inline-flex items-center rounded-md border border-[#E5E5E5] bg-[#F5F5F5] px-2 py-0.5 text-[11px] font-medium text-[#737373]">
                                {item.type}
                              </span>
                            </div>

                            {item.content && (
                              <p className="line-clamp-1 text-xs text-[#737373]">
                                {item.content}
                              </p>
                            )}

                            <div className="flex items-center gap-1.5 text-xs text-[#A3A3A3]">
                              <Calendar className="size-3.5" />
                              <span>
                                {new Date(item.createdAt).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center justify-end gap-2">
                          <Button
                            onClick={() => setSelectedItem(item)}
                            size="sm"
                            variant="ghost"
                          >
                            <Eye className="size-3.5" />
                            <span>View</span>
                          </Button>

                          <Button
                            onClick={() => copyContent(item)}
                            size="sm"
                            variant={isCopied ? "default" : "outline"}
                          >
                            {isCopied ? (
                              <Check className="size-3.5" />
                            ) : (
                              <Copy className="size-3.5" />
                            )}
                            <span>{isCopied ? "Copied" : "Copy"}</span>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-between border-t border-[#E5E5E5] pt-5">
                  <p className="text-sm text-[#737373]">
                    Page <span className="font-semibold text-[#111111]">{page}</span> of{" "}
                    <span className="font-semibold text-[#111111]">{totalPages}</span>
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Previous page"
                      onClick={() => setPage((p) => p - 1)}
                      disabled={page <= 1 || loading}
                    >
                      <ChevronLeft className="size-4" />
                    </Button>

                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Next page"
                      onClick={() => setPage((p) => p + 1)}
                      disabled={page >= totalPages || loading}
                    >
                      <ChevronRight className="size-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </section>
      </main>

      {/* Content Preview Modal */}
      {selectedItem && (
        <div
          className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/25 p-4 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
        >
          <Card
            className="animate-scale-in max-h-[85vh] w-full max-w-2xl gap-0 overflow-hidden border-0 bg-[#FFFFFF] py-0 ring-1 ring-[#E5E5E5] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.16)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E5E5] px-6 py-4">
              <div className="min-w-0 space-y-1.5">
                <span className="inline-flex items-center rounded-md border border-[#E5E5E5] bg-[#F5F5F5] px-2 py-0.5 text-[11px] font-medium text-[#737373]">
                  {selectedItem.type}
                </span>
                <h2
                  id="preview-modal-title"
                  className="break-words text-lg font-semibold text-[#171717]"
                >
                  {selectedItem.title}
                </h2>
              </div>

              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Close preview"
                onClick={() => setSelectedItem(null)}
              >
                <X className="size-4" />
              </Button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto px-6 py-5">
              <div className="rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] p-4 text-sm leading-7 whitespace-pre-wrap break-words text-[#111111]">
                {selectedItem.content}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#E5E5E5] bg-[#F5F5F5] px-6 py-3.5">
              <span className="text-xs text-[#737373]">
                Created{" "}
                {new Date(selectedItem.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedItem(null)}
                >
                  Close
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => copyContent(selectedItem)}
                >
                  {copied === selectedItem.id ? (
                    <>
                      <Check className="size-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" />
                      <span>Copy Content</span>
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export default Dashboard

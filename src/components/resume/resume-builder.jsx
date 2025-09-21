"use client"

import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  Loader2,
  Github,
  FileDown,
  Zap,
  Code,
  CheckCircle2,
  ChevronRight,
  Save,
  Download,
  RotateCw,
  Eye,
  Shield,
} from "lucide-react"
import { exportToPDF } from "@/lib/pdf-export"
import { exportResumeJSON } from "@/lib/json-export"
import MarkdownPreview from "./markdown-preview"
import ResumeTemplate from "./resume-template"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import BlockchainVerification from "./blockchain-verification"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Sparkles } from "lucide-react"

// Local storage key
const RESUME_STORAGE_KEY = "resume-builder-data"

const ResumeBuilder = () => {
  // Add a state for selected template
  const [selectedTemplate, setSelectedTemplate] = useState("modern")
  const [username, setUsername] = useState("")
  const [githubRepos, setGithubRepos] = useState([])
  const [selectedRepo, setSelectedRepo] = useState(null)
  const [repoAnalysis, setRepoAnalysis] = useState(null)
  const [showRepoSelector, setShowRepoSelector] = useState(false)
  const [statusMessage, setStatusMessage] = useState(null)
  const [previewMode, setPreviewMode] = useState("markdown") // "markdown" or "template"
  const [showPreview, setShowPreview] = useState(false)

  const [resume, setResume] = useState({
    name: "",
    title: "",
    bio: "",
    experience: "",
    education: "",
    skills: "",
    projects: "",
    contact: "",
  })

  const [atsScore, setAtsScore] = useState(null)
  const [atsFeedback, setAtsFeedback] = useState("")
  const [loading, setLoading] = useState({
    github: false,
    analyze: false,
    optimize: false,
    ats: false,
    section: null,
    save: false,
    load: false,
  })

  // Load resume data from local storage on component mount
  useEffect(() => {
    loadFromLocalStorage()
  }, [])

  // Save resume data to local storage whenever it changes
  useEffect(() => {
    // Debounce saving to avoid excessive writes
    const saveTimer = setTimeout(() => {
      saveToLocalStorage()
    }, 1000)

    return () => clearTimeout(saveTimer)
  }, [resume])

  // Display status message with auto-clear
  const showStatus = (message, duration = 3000) => {
    setStatusMessage(message)
    setTimeout(() => setStatusMessage(null), duration)
  }

  const loadFromLocalStorage = () => {
    setLoading((prev) => ({ ...prev, load: true }))
    try {
      const savedData = localStorage.getItem(RESUME_STORAGE_KEY)
      if (savedData) {
        const parsedData = JSON.parse(savedData)
        setResume(parsedData)
        console.log("Resume data loaded from local storage:", parsedData)
        showStatus("Resume data loaded from local storage")
      }
    } catch (error) {
      console.error("Error loading from local storage:", error)
    } finally {
      setLoading((prev) => ({ ...prev, load: false }))
    }
  }

  const saveToLocalStorage = () => {
    try {
      localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(resume))
      console.log("Resume data saved to local storage")
    } catch (error) {
      console.error("Error saving to local storage:", error)
    }
  }

  const handleManualSave = () => {
    setLoading((prev) => ({ ...prev, save: true }))
    try {
      localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(resume))
      console.log("Resume data manually saved to local storage:", resume)
      showStatus("Resume data saved successfully")
    } catch (error) {
      console.error("Error saving to local storage:", error)
      showStatus("Failed to save resume data")
    } finally {
      setLoading((prev) => ({ ...prev, save: false }))
    }
  }

  const handleInputChange = (field, value) => {
    setResume((prev) => ({ ...prev, [field]: value }))
  }

  const fetchGithubData = async () => {
    if (!username) {
      showStatus("Please enter a GitHub username")
      return
    }

    setLoading((prev) => ({ ...prev, github: true }))
    showStatus("Fetching GitHub data...")

    try {
      const response = await fetch(`/api/github?username=${username}`)

      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`)
      }

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      // Set GitHub repos for selection
      setGithubRepos(data.repos)

      // Set basic profile info
      setResume((prev) => ({
        ...prev,
        name: data.profile.name || prev.name || username,
        bio: data.profile.bio || prev.bio,
        contact:
          prev.contact ||
          `GitHub: github.com/${username}\n${data.profile.email ? `Email: ${data.profile.email}\n` : ""}${data.profile.location ? `Location: ${data.profile.location}` : ""}`,
      }))

      // Format languages with percentages
      const formattedLanguages = data.languages.map((lang) => `${lang.name}: ${lang.percentage}%`).join(", ")

      if (formattedLanguages) {
        setResume((prev) => ({
          ...prev,
          skills: formattedLanguages + (prev.skills ? ", " + prev.skills : ""),
        }))
      }

      // Open repo selector dialog
      setShowRepoSelector(true)
      showStatus("GitHub data fetched successfully")
    } catch (error) {
      console.error("Error fetching GitHub data:", error)
      showStatus("Failed to fetch GitHub data. Check username and try again.")
    } finally {
      setLoading((prev) => ({ ...prev, github: false }))
    }
  }

  const selectRepository = (repo) => {
    setSelectedRepo(repo)
    setShowRepoSelector(false)

    // Analyze the selected repository
    analyzeRepository(repo)
  }

  const analyzeRepository = async (repo) => {
    setLoading((prev) => ({ ...prev, analyze: true }))
    showStatus("Analyzing repository...")

    try {
      const response = await fetch("/api/analyze-repo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          repoName: repo.name,
          username: username,
          repoUrl: repo.html_url,
          language: repo.language,
          description: repo.description,
        }),
      })

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      setRepoAnalysis(data)

      // Add the project to the resume
      const projectDescription = `
## ${repo.name}
${repo.html_url}

${data.summary}

**Technologies:** ${data.technologies.join(", ")}

**Key Features:**
${data.keyFeatures.map((feature) => `- ${feature}`).join("\n")}

**My Contributions:**
${data.contributions.map((contribution) => `- ${contribution}`).join("\n")}

${data.readme ? `**Project Details:**\n${data.readme}` : ""}
      `

      setResume((prev) => ({
        ...prev,
        projects: prev.projects ? prev.projects + "\n\n" + projectDescription : projectDescription,
      }))

      // Add any new skills detected
      if (data.technologies.length > 0) {
        const newSkills = data.technologies.join(", ")
        setResume((prev) => ({
          ...prev,
          skills: prev.skills ? prev.skills + ", " + newSkills : newSkills,
        }))
      }

      showStatus("Project analysis complete and added to resume")
    } catch (error) {
      console.error("Error analyzing repository:", error)
      showStatus("Analysis failed. Using basic information.")

      // Fallback to basic project info
      const basicProjectInfo = `
## ${repo.name}
${repo.html_url}

${repo.description || "No description available"}

**Language:** ${repo.language || "Not specified"}
      `

      setResume((prev) => ({
        ...prev,
        projects: prev.projects ? prev.projects + "\n\n" + basicProjectInfo : basicProjectInfo,
      }))
    } finally {
      setLoading((prev) => ({ ...prev, analyze: false }))
    }
  }

  const optimizeSection = async (section) => {
    if (!resume[section]) {
      showStatus(`The ${section} section is empty`)
      return
    }

    setLoading((prev) => ({ ...prev, section }))
    showStatus(`Optimizing ${section} section...`)

    try {
      const response = await fetch("/api/optimize-section", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: resume[section],
          section,
        }),
      })

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      // Update the resume section with the optimized content
      setResume((prev) => ({
        ...prev,
        [section]: data.optimizedContent,
      }))

      showStatus(`${section} section enhanced successfully`)
    } catch (error) {
      console.error(`Error optimizing ${section}:`, error)
      showStatus(`Could not optimize ${section}. Please try again.`)
    } finally {
      setLoading((prev) => ({ ...prev, section: null }))
    }
  }

  const analyzeATS = async () => {
    // Check if resume has enough content
    const hasContent = Object.values(resume).some((value) => value.trim && value.trim().length > 0)
    if (!hasContent) {
      showStatus("Please add content to your resume before analyzing")
      return
    }

    setLoading((prev) => ({ ...prev, ats: true }))
    showStatus("Analyzing resume for ATS compatibility...")

    try {
      const response = await fetch("/api/ats-score", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ resume }),
      })

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      setAtsScore(data.score)
      setAtsFeedback(data.feedback)

      showStatus(`ATS analysis complete: Score ${data.score}/100`)
    } catch (error) {
      console.error("Error analyzing ATS score:", error)
      showStatus("ATS analysis failed. Please try again.")
    } finally {
      setLoading((prev) => ({ ...prev, ats: false }))
    }
  }

  const handleExportPDF = () => {
    try {
      exportToPDF(resume, selectedTemplate)
      showStatus("Resume exported to PDF")
    } catch (error) {
      console.error("Error exporting PDF:", error)
      showStatus("PDF export failed. Please try again.")
    }
  }

  const handleExportJSON = () => {
    try {
      const success = exportResumeJSON(resume)
      if (success) {
        showStatus("Resume data exported as JSON")
      } else {
        showStatus("Failed to export resume data")
      }
    } catch (error) {
      console.error("Error exporting resume JSON:", error)
      showStatus("Failed to export resume data")
    }
  }

  const resetResume = () => {
    if (confirm("Are you sure you want to reset your resume? This cannot be undone.")) {
      setResume({
        name: "",
        title: "",
        bio: "",
        experience: "",
        education: "",
        skills: "",
        projects: "",
        contact: "",
      })
      setAtsScore(null)
      setAtsFeedback("")
      setSelectedRepo(null)
      setRepoAnalysis(null)
      showStatus("Resume has been reset")
    }
  }

  const togglePreviewMode = () => {
    setShowPreview(!showPreview)
  }

  return (
    <div 
      className="min-h-screen relative"
      style={{
        background: `linear-gradient(135deg, #141629 0%, #1e2139 100%)`,
      }}
    >
      {/* Decorative blurred elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-blue-500/15 rounded-full blur-lg animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 left-1/3 w-28 h-28 bg-purple-600/10 rounded-full blur-2xl animate-pulse delay-2000"></div>
      </div>
      
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
        <div className="space-y-6">

          <Card 
            className="border-2 border-purple-500/30 shadow-2xl transition-all duration-300 hover:shadow-purple-500/20 hover:border-purple-500/50 backdrop-blur-sm"
            style={{
              background: `linear-gradient(135deg, rgba(20, 22, 41, 0.95) 0%, rgba(30, 33, 57, 0.95) 100%)`,
            }}
          >
          <CardContent className="pt-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Import GitHub Data</h2>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-green-500/50 text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 cursor-pointer shadow-lg hover:shadow-green-500/30 hover:scale-105 transition-all duration-300"
                  style={{
                    textShadow: '0 0 10px rgba(34, 197, 94, 0.5)',
                    boxShadow: '0 0 20px rgba(34, 197, 94, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  }}
                  onClick={handleManualSave}
                  disabled={loading.save}
                >
                  {loading.save ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : <Save className="h-4 w-4 mr-1" />}
                  Save
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-blue-500/50 text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 cursor-pointer shadow-lg hover:shadow-blue-500/30 hover:scale-105 transition-all duration-300"
                  style={{
                    textShadow: '0 0 10px rgba(59, 130, 246, 0.5)',
                    boxShadow: '0 0 20px rgba(59, 130, 246, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  }}
                  onClick={handleExportJSON}
                >
                  <Download className="h-4 w-4 mr-1" />
                  Export
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-red-500/50 text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 cursor-pointer shadow-lg hover:shadow-red-500/30 hover:scale-105 transition-all duration-300"
                  style={{
                    textShadow: '0 0 10px rgba(239, 68, 68, 0.5)',
                    boxShadow: '0 0 20px rgba(239, 68, 68, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  }}
                  onClick={resetResume}
                >
                  <RotateCw className="h-4 w-4 mr-1" />
                  Reset
                </Button>
              </div>
            </div>

            {statusMessage && (
              <div 
                className="mb-4 p-3 rounded-lg text-sm text-white border border-purple-500/30 backdrop-blur-sm shadow-lg"
                style={{
                  background: `linear-gradient(135deg, rgba(147, 51, 234, 0.2) 0%, rgba(79, 70, 229, 0.2) 100%)`,
                  boxShadow: '0 0 20px rgba(147, 51, 234, 0.1)'
                }}
              >
                {statusMessage}
              </div>
            )}

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Github className="text-blue-400" size={20} />
                <span className="text-gray-300">GitHub Username</span>
              </div>
              <div className="flex space-x-2">
                <Input
                  placeholder="e.g. octocat"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="border-2 border-purple-500/30 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 backdrop-blur-sm"
                  style={{
                    background: `linear-gradient(135deg, rgba(20, 22, 41, 0.8) 0%, rgba(30, 33, 57, 0.8) 100%)`,
                    boxShadow: '0 0 15px rgba(147, 51, 234, 0.1)'
                  }}
                />
                <Button
                  onClick={fetchGithubData}
                  variant="outline"
                  className="border-blue-500/50 text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 cursor-pointer shadow-lg hover:shadow-blue-500/30 hover:scale-105 transition-all duration-300"
                  style={{
                    textShadow: '0 0 10px rgba(59, 130, 246, 0.5)',
                    boxShadow: '0 0 20px rgba(59, 130, 246, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  }}
                  disabled={loading.github}
                >
                  {loading.github ? <Loader2 className="h-4 w-4 animate-spin" /> : "Fetch"}
                </Button>
              </div>

              {selectedRepo && (
                <div 
                  className="mt-4 p-4 rounded-lg border border-purple-500/30 backdrop-blur-sm shadow-lg transition-all duration-300 hover:shadow-purple-500/20"
                  style={{
                    background: `linear-gradient(135deg, rgba(147, 51, 234, 0.1) 0%, rgba(79, 70, 229, 0.1) 100%)`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Code className="text-purple-400 mr-2" size={16} />
                      <span className="text-white font-medium">{selectedRepo.name}</span>
                    </div>
                    <Badge 
                      variant="outline" 
                      className="bg-purple-500/20 text-purple-300 border-purple-500/50 shadow-lg"
                      style={{ textShadow: '0 0 8px rgba(147, 51, 234, 0.5)' }}
                    >
                      {selectedRepo.language || "No language"}
                    </Badge>
                  </div>
                  <p className="text-gray-300 text-sm mt-2">{selectedRepo.description || "No description"}</p>

                  {loading.analyze ? (
                    <div className="flex items-center mt-2 text-yellow-400 text-sm">
                      <Loader2 className="animate-spin mr-2" size={14} />
                      Analyzing repository...
                    </div>
                  ) : repoAnalysis ? (
                    <div className="flex items-center mt-2 text-green-400 text-sm">
                      <CheckCircle2 className="mr-2" size={14} />
                      Analysis complete and added to projects
                    </div>
                  ) : null}

                  <Button
                    variant="link"
                    className="text-blue-400 p-0 h-auto mt-2"
                    onClick={() => setShowRepoSelector(true)}
                  >
                    Change repository
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card 
          className="border-2 border-purple-500/30 shadow-2xl transition-all duration-300 hover:shadow-purple-500/20 hover:border-purple-500/50 backdrop-blur-sm"
          style={{
            background: `linear-gradient(135deg, rgba(20, 22, 41, 0.95) 0%, rgba(30, 33, 57, 0.95) 100%)`,
          }}
        >
          <CardContent className="pt-6">
            <Tabs defaultValue="personal">
              <TabsList 
                className="grid grid-cols-4 mb-6 p-1 rounded-lg"
                style={{
                  background: `linear-gradient(135deg, rgba(147, 51, 234, 0.2) 0%, rgba(79, 70, 229, 0.2) 100%)`,
                  border: '1px solid rgba(147, 51, 234, 0.3)'
                }}
              >
                <TabsTrigger 
                  value="personal" 
                  className="text-gray-300 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-purple-700"
                  style={{
                    textShadow: '0 0 8px rgba(147, 51, 234, 0.3)',
                  }}
                >
                  Personal
                </TabsTrigger>
                <TabsTrigger
                  value="experience"
                  className="text-gray-300 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-purple-700"
                  style={{
                    textShadow: '0 0 8px rgba(147, 51, 234, 0.3)',
                  }}
                >
                  Experience
                </TabsTrigger>
                <TabsTrigger 
                  value="skills" 
                  className="text-gray-300 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-purple-700"
                  style={{
                    textShadow: '0 0 8px rgba(147, 51, 234, 0.3)',
                  }}
                >
                  Skills
                </TabsTrigger>
                <TabsTrigger 
                  value="projects" 
                  className="text-gray-300 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-purple-700"
                  style={{
                    textShadow: '0 0 8px rgba(147, 51, 234, 0.3)',
                  }}
                >
                  Projects
                </TabsTrigger>
              </TabsList>

          <TabsContent value="personal" className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-gray-300 text-sm font-medium">Full Name</label>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 border-green-500/50 text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 cursor-pointer shadow-lg hover:shadow-green-500/30 hover:scale-105 transition-all duration-300"
                  style={{
                    textShadow: '0 0 8px rgba(34, 197, 94, 0.5)',
                    boxShadow: '0 0 15px rgba(34, 197, 94, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  }}
                  onClick={() => optimizeSection("name")}
                  disabled={loading.section === "name"}
                >
                {loading.section === "name" ? (
                  <Loader2 className="h-3 w-3 animate-spin mr-1" />
                ) : (
                  <Zap className="h-3 w-3 mr-1" />
                )}
                Enhance
              </Button>
            </div>
              <Input
                placeholder="Full Name"
                value={resume.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="border-2 border-purple-500/30 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 backdrop-blur-sm"
                style={{
                  background: `linear-gradient(135deg, rgba(20, 22, 41, 0.8) 0%, rgba(30, 33, 57, 0.8) 100%)`,
                  boxShadow: '0 0 15px rgba(147, 51, 234, 0.1)'
                }}
              />

              <div className="flex justify-between items-center">
                <label className="text-gray-300 text-sm font-medium">Professional Title</label>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 border-green-500/50 text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 cursor-pointer shadow-lg hover:shadow-green-500/30 hover:scale-105 transition-all duration-300"
                  style={{
                    textShadow: '0 0 8px rgba(34, 197, 94, 0.5)',
                    boxShadow: '0 0 15px rgba(34, 197, 94, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  }}
                  onClick={() => optimizeSection("title")}
                  disabled={loading.section === "title"}
                >
                {loading.section === "title" ? (
                  <Loader2 className="h-3 w-3 animate-spin mr-1" />
                ) : (
                  <Zap className="h-3 w-3 mr-1" />
                )}
                Enhance
              </Button>
            </div>
              <Input
                placeholder="Professional Title"
                value={resume.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                className="border-2 border-purple-500/30 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 backdrop-blur-sm"
                style={{
                  background: `linear-gradient(135deg, rgba(20, 22, 41, 0.8) 0%, rgba(30, 33, 57, 0.8) 100%)`,
                  boxShadow: '0 0 15px rgba(147, 51, 234, 0.1)'
                }}
              />

              <div className="flex justify-between items-center">
                <label className="text-gray-300 text-sm font-medium">Professional Summary</label>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 border-green-500/50 text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 cursor-pointer shadow-lg hover:shadow-green-500/30 hover:scale-105 transition-all duration-300"
                  style={{
                    textShadow: '0 0 8px rgba(34, 197, 94, 0.5)',
                    boxShadow: '0 0 15px rgba(34, 197, 94, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  }}
                  onClick={() => optimizeSection("bio")}
                  disabled={loading.section === "bio"}
                >
                {loading.section === "bio" ? (
                  <Loader2 className="h-3 w-3 animate-spin mr-1" />
                ) : (
                  <Zap className="h-3 w-3 mr-1" />
                )}
                Enhance with AI
              </Button>
            </div>
              <Textarea
                placeholder="Bio / Professional Summary"
                value={resume.bio}
                onChange={(e) => handleInputChange("bio", e.target.value)}
                className="min-h-[120px] border-2 border-purple-500/30 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 backdrop-blur-sm resize-none"
                style={{
                  background: `linear-gradient(135deg, rgba(20, 22, 41, 0.8) 0%, rgba(30, 33, 57, 0.8) 100%)`,
                  boxShadow: '0 0 15px rgba(147, 51, 234, 0.1)'
                }}
              />

              <div className="flex justify-between items-center">
                <label className="text-gray-300 text-sm font-medium">Contact Information</label>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 border-green-500/50 text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 cursor-pointer shadow-lg hover:shadow-green-500/30 hover:scale-105 transition-all duration-300"
                  style={{
                    textShadow: '0 0 8px rgba(34, 197, 94, 0.5)',
                    boxShadow: '0 0 15px rgba(34, 197, 94, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  }}
                  onClick={() => optimizeSection("contact")}
                  disabled={loading.section === "contact"}
                >
                {loading.section === "contact" ? (
                  <Loader2 className="h-3 w-3 animate-spin mr-1" />
                ) : (
                  <Zap className="h-3 w-3 mr-1" />
                )}
                Format
              </Button>
            </div>
              <Textarea
                placeholder="Contact Information"
                value={resume.contact}
                onChange={(e) => handleInputChange("contact", e.target.value)}
                className="min-h-[80px] border-2 border-purple-500/30 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 backdrop-blur-sm resize-none"
                style={{
                  background: `linear-gradient(135deg, rgba(20, 22, 41, 0.8) 0%, rgba(30, 33, 57, 0.8) 100%)`,
                  boxShadow: '0 0 15px rgba(147, 51, 234, 0.1)'
                }}
              />
            </TabsContent>

            <TabsContent value="experience">
              <div className="flex justify-between items-center mb-2">
                <label className="text-gray-300 text-sm font-medium">Work Experience</label>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 border-green-500/50 text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 cursor-pointer shadow-lg hover:shadow-green-500/30 hover:scale-105 transition-all duration-300"
                  style={{
                    textShadow: '0 0 8px rgba(34, 197, 94, 0.5)',
                    boxShadow: '0 0 15px rgba(34, 197, 94, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  }}
                  onClick={() => optimizeSection("experience")}
                  disabled={loading.section === "experience"}
                >
                {loading.section === "experience" ? (
                  <Loader2 className="h-3 w-3 animate-spin mr-1" />
                ) : (
                  <Zap className="h-3 w-3 mr-1" />
                )}
                Enhance with AI
              </Button>
            </div>
              <Textarea
                placeholder="Work Experience (Markdown format)"
                value={resume.experience}
                onChange={(e) => handleInputChange("experience", e.target.value)}
                className="min-h-[300px] border-2 border-purple-500/30 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 backdrop-blur-sm resize-none"
                style={{
                  background: `linear-gradient(135deg, rgba(20, 22, 41, 0.8) 0%, rgba(30, 33, 57, 0.8) 100%)`,
                  boxShadow: '0 0 15px rgba(147, 51, 234, 0.1)'
                }}
              />
          </TabsContent>

            <TabsContent value="skills">
              <div className="flex justify-between items-center mb-2">
                <label className="text-gray-300 text-sm font-medium">Skills</label>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 border-green-500/50 text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 cursor-pointer shadow-lg hover:shadow-green-500/30 hover:scale-105 transition-all duration-300"
                  style={{
                    textShadow: '0 0 8px rgba(34, 197, 94, 0.5)',
                    boxShadow: '0 0 15px rgba(34, 197, 94, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  }}
                  onClick={() => optimizeSection("skills")}
                  disabled={loading.section === "skills"}
                >
                {loading.section === "skills" ? (
                  <Loader2 className="h-3 w-3 animate-spin mr-1" />
                ) : (
                  <Zap className="h-3 w-3 mr-1" />
                )}
                Enhance with AI
              </Button>
            </div>
              <Textarea
                placeholder="Skills (comma separated)"
                value={resume.skills}
                onChange={(e) => handleInputChange("skills", e.target.value)}
                className="min-h-[100px] border-2 border-purple-500/30 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 backdrop-blur-sm resize-none mb-4"
                style={{
                  background: `linear-gradient(135deg, rgba(20, 22, 41, 0.8) 0%, rgba(30, 33, 57, 0.8) 100%)`,
                  boxShadow: '0 0 15px rgba(147, 51, 234, 0.1)'
                }}
              />

              <div className="flex justify-between items-center mb-2">
                <label className="text-gray-300 text-sm font-medium">Education</label>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 border-green-500/50 text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 cursor-pointer shadow-lg hover:shadow-green-500/30 hover:scale-105 transition-all duration-300"
                  style={{
                    textShadow: '0 0 8px rgba(34, 197, 94, 0.5)',
                    boxShadow: '0 0 15px rgba(34, 197, 94, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  }}
                  onClick={() => optimizeSection("education")}
                  disabled={loading.section === "education"}
                >
                {loading.section === "education" ? (
                  <Loader2 className="h-3 w-3 animate-spin mr-1" />
                ) : (
                  <Zap className="h-3 w-3 mr-1" />
                )}
                Enhance with AI
              </Button>
            </div>
              <Textarea
                placeholder="Education (Markdown format)"
                value={resume.education}
                onChange={(e) => handleInputChange("education", e.target.value)}
                className="min-h-[200px] border-2 border-purple-500/30 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 backdrop-blur-sm resize-none"
                style={{
                  background: `linear-gradient(135deg, rgba(20, 22, 41, 0.8) 0%, rgba(30, 33, 57, 0.8) 100%)`,
                  boxShadow: '0 0 15px rgba(147, 51, 234, 0.1)'
                }}
              />
          </TabsContent>

            <TabsContent value="projects">
              <div className="flex justify-between items-center mb-2">
                <label className="text-gray-300 text-sm font-medium">Projects</label>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 border-green-500/50 text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 cursor-pointer shadow-lg hover:shadow-green-500/30 hover:scale-105 transition-all duration-300"
                  style={{
                    textShadow: '0 0 8px rgba(34, 197, 94, 0.5)',
                    boxShadow: '0 0 15px rgba(34, 197, 94, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  }}
                  onClick={() => optimizeSection("projects")}
                  disabled={loading.section === "projects"}
                >
                {loading.section === "projects" ? (
                  <Loader2 className="h-3 w-3 animate-spin mr-1" />
                ) : (
                  <Zap className="h-3 w-3 mr-1" />
                )}
                Enhance with AI
              </Button>
            </div>
              <Textarea
                placeholder="Projects (Markdown format)"
                value={resume.projects}
                onChange={(e) => handleInputChange("projects", e.target.value)}
                className="min-h-[300px] border-2 border-purple-500/30 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 backdrop-blur-sm resize-none"
                style={{
                  background: `linear-gradient(135deg, rgba(20, 22, 41, 0.8) 0%, rgba(30, 33, 57, 0.8) 100%)`,
                  boxShadow: '0 0 15px rgba(147, 51, 234, 0.1)'
                }}
              />
            </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <div className="flex flex-wrap gap-3">
          <Button 
            onClick={analyzeATS} 
            className="text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-lg hover:shadow-green-500/30 hover:scale-105 transition-all duration-300" 
            style={{
              textShadow: '0 0 10px rgba(34, 197, 94, 0.5)',
              boxShadow: '0 0 20px rgba(34, 197, 94, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
            }}
            disabled={loading.ats}
          >
            {loading.ats ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
            Analyze ATS Score
          </Button>

          <Button 
            onClick={handleExportPDF} 
            className="text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-blue-500/30 hover:scale-105 transition-all duration-300"
            style={{
              textShadow: '0 0 10px rgba(59, 130, 246, 0.5)',
              boxShadow: '0 0 20px rgba(59, 130, 246, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
            }}
          >
            <FileDown className="mr-2 h-4 w-4" />
            Export PDF
          </Button>

          <Button 
            onClick={togglePreviewMode} 
            className="text-white bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300"
            style={{
              textShadow: '0 0 10px rgba(147, 51, 234, 0.5)',
              boxShadow: '0 0 20px rgba(147, 51, 234, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
            }}
          >
            <Eye className="mr-2 h-4 w-4" />
            {showPreview ? "Edit Mode" : "Preview Resume"}
          </Button>

          <Link href="/verify">
            <Button 
              className="text-white bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300"
              style={{
                textShadow: '0 0 10px rgba(147, 51, 234, 0.5)',
                boxShadow: '0 0 20px rgba(147, 51, 234, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
              }}
            >
              <Shield className="mr-2 h-4 w-4" />
              Verify Resume
            </Button>
          </Link>

          <Link href="/dashboard/skill/resume/cover-letter">
            <Button 
              className="text-white bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300"
              style={{
                textShadow: '0 0 10px rgba(147, 51, 234, 0.5)',
                boxShadow: '0 0 20px rgba(147, 51, 234, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
              }}
            >
              <FileText className="mr-2 h-4 w-4" />
              Cover Letter
            </Button>
          </Link>

          <Link href="/dashboard/skill/resume/project-recommender">
            <Button 
              className="text-white bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300"
              style={{
                textShadow: '0 0 10px rgba(147, 51, 234, 0.5)',
                boxShadow: '0 0 20px rgba(147, 51, 234, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
              }}
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Project Ideas
            </Button>
          </Link>
        </div>

        {atsScore !== null && (
          <Card 
            className="border-2 border-purple-500/30 shadow-2xl transition-all duration-300 hover:shadow-purple-500/20 hover:border-purple-500/50 backdrop-blur-sm"
            style={{
              background: `linear-gradient(135deg, rgba(20, 22, 41, 0.95) 0%, rgba(30, 33, 57, 0.95) 100%)`,
            }}
          >
            <CardContent className="pt-6">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-medium text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">ATS Score</h3>
                <Badge
                  className={`shadow-lg ${
                    atsScore >= 80 
                      ? "bg-gradient-to-r from-green-500 to-green-600 text-white" 
                      : atsScore >= 60 
                        ? "bg-gradient-to-r from-yellow-500 to-yellow-600 text-white" 
                        : "bg-gradient-to-r from-red-500 to-red-600 text-white"
                  }`}
                  style={{
                    textShadow: '0 0 8px rgba(255, 255, 255, 0.3)',
                  }}
                >
                  {atsScore}/100
                </Badge>
              </div>
              <Progress 
                value={atsScore} 
                className="h-3 rounded-full overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, rgba(147, 51, 234, 0.2) 0%, rgba(79, 70, 229, 0.2) 100%)`,
                }}
              />
              <p className="text-sm text-gray-300 mt-2">
                {atsScore >= 80
                  ? "Excellent! Your resume is well-optimized for ATS systems."
                  : atsScore >= 60
                    ? "Good, but there's room for improvement. Try adding more relevant keywords."
                    : "Your resume needs significant improvement to pass ATS filters."}
              </p>

              {atsFeedback && (
                <div 
                  className="mt-4 p-4 rounded-lg border border-purple-500/30 backdrop-blur-sm text-sm text-white"
                  style={{
                    background: `linear-gradient(135deg, rgba(147, 51, 234, 0.1) 0%, rgba(79, 70, 229, 0.1) 100%)`,
                    boxShadow: '0 0 15px rgba(147, 51, 234, 0.1)'
                  }}
                >
                  <h4 className="font-medium mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">AI Feedback:</h4>
                  <p className="whitespace-pre-line text-gray-200">{atsFeedback}</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Blockchain Verification */}
        <BlockchainVerification resume={resume} />
      </div>

        <Card 
          className="border-2 border-purple-500/30 shadow-2xl transition-all duration-300 hover:shadow-purple-500/20 hover:border-purple-500/50 backdrop-blur-sm h-fit sticky top-6"
          style={{
            background: `linear-gradient(135deg, rgba(20, 22, 41, 0.95) 0%, rgba(30, 33, 57, 0.95) 100%)`,
          }}
        >
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 mb-4">Resume Preview</h2>

        {showPreview ? (
          <div>
            <div className="mb-4 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Template Style</h3>
              <Select value={selectedTemplate} onValueChange={setSelectedTemplate} className="w-40">
                <SelectTrigger 
                  className="border-2 border-purple-500/30 text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 backdrop-blur-sm"
                  style={{
                    background: `linear-gradient(135deg, rgba(20, 22, 41, 0.8) 0%, rgba(30, 33, 57, 0.8) 100%)`,
                    boxShadow: '0 0 15px rgba(147, 51, 234, 0.1)'
                  }}
                >
                  <SelectValue placeholder="Select template" />
                </SelectTrigger>
                <SelectContent 
                  className="border-2 border-purple-500/30 text-white backdrop-blur-sm"
                  style={{
                    background: `linear-gradient(135deg, rgba(20, 22, 41, 0.95) 0%, rgba(30, 33, 57, 0.95) 100%)`,
                  }}
                >
                  <SelectItem value="modern">Modern</SelectItem>
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="creative">Creative</SelectItem>
                  <SelectItem value="minimal">Minimal</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <ResumeTemplate resume={resume} templateStyle={selectedTemplate} />
            </div>
          ) : (
            <div className="prose prose-invert max-w-none text-gray-200">
            <MarkdownPreview
              content={`
# ${resume.name || "Your Name"}
${resume.title ? `## ${resume.title}` : ""}

${
  resume.contact
    ? `### Contact
${resume.contact}`
    : ""
}

${
  resume.bio
    ? `### Professional Summary
${resume.bio}`
    : ""
}

${
  resume.experience
    ? `### Experience
${resume.experience}`
    : ""
}

${
  resume.education
    ? `### Education
${resume.education}`
    : ""
}

${
  resume.skills
    ? `### Skills
${resume.skills}`
    : ""
}

${
  resume.projects
    ? `### Projects
${resume.projects}`
    : ""
}
              `}
              />
            </div>
          )}
          </CardContent>
        </Card>
      </div>

      {/* Repository Selection Dialog */}
      <Dialog open={showRepoSelector} onOpenChange={setShowRepoSelector}>
        <DialogContent 
          className="text-white border-2 border-purple-500/30 backdrop-blur-sm max-w-3xl shadow-2xl"
          style={{
            background: `linear-gradient(135deg, rgba(20, 22, 41, 0.95) 0%, rgba(30, 33, 57, 0.95) 100%)`,
          }}
        >
          <DialogHeader>
            <DialogTitle className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Select a GitHub Repository</DialogTitle>
            <DialogDescription className="text-gray-300">
              Choose a repository to analyze and add to your resume
            </DialogDescription>
          </DialogHeader>

        <ScrollArea className="h-[400px] mt-4">
          <div className="space-y-2">
            {githubRepos.map((repo) => (
              <div
                key={repo.id || repo.name}
                className="p-4 rounded-lg border border-purple-500/30 backdrop-blur-sm cursor-pointer flex justify-between items-center transition-all duration-300 hover:shadow-purple-500/20 hover:border-purple-500/50 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, rgba(147, 51, 234, 0.1) 0%, rgba(79, 70, 229, 0.1) 100%)`,
                }}
                onClick={() => selectRepository(repo)}
              >
                <div>
                  <h3 className="font-medium text-purple-300">{repo.name}</h3>
                  <p className="text-sm text-gray-300 mt-1">{repo.description || "No description"}</p>
                  <div className="flex items-center mt-2 space-x-3 text-xs">
                    {repo.language && (
                      <Badge 
                        variant="outline" 
                        className="bg-purple-500/20 text-purple-300 border-purple-500/50"
                        style={{ textShadow: '0 0 6px rgba(147, 51, 234, 0.4)' }}
                      >
                        {repo.language}
                      </Badge>
                    )}
                    <span className="text-gray-400">⭐ {repo.stargazers_count || 0}</span>
                    <span className="text-gray-400">🍴 {repo.forks_count || 0}</span>
                  </div>
                </div>
                <ChevronRight className="text-purple-400" size={20} />
              </div>
            ))}

            {githubRepos.length === 0 && <div className="p-4 text-center text-gray-400">No repositories found</div>}
          </div>
        </ScrollArea>

          <DialogFooter>
            <Button
              variant="outline"
              className="border-purple-500/50 text-white bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300"
              style={{
                textShadow: '0 0 8px rgba(147, 51, 234, 0.5)',
                boxShadow: '0 0 15px rgba(147, 51, 234, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
              }}
              onClick={() => setShowRepoSelector(false)}
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default ResumeBuilder


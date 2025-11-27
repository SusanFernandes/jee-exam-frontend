"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswerIndex: number
  explanation: string
  category: string
}

const MOCK_QUESTIONS: Question[] = [
  {
    id: 1,
    category: "Mathematics",
    question: "What is the value of ∫ sin(x) dx?",
    options: ["cos(x) + C", "-cos(x) + C", "sin(x) + C", "tan(x) + C"],
    correctAnswerIndex: 1,
    explanation:
      "The integral of sin(x) is -cos(x) + C. We add the constant of integration C because there are infinitely many antiderivatives.",
  },
  {
    id: 2,
    category: "Physics",
    question: "Which of the following is NOT a vector quantity?",
    options: ["Velocity", "Acceleration", "Mass", "Displacement"],
    correctAnswerIndex: 2,
    explanation:
      "Mass is a scalar quantity as it has only magnitude. Velocity, acceleration, and displacement all have both magnitude and direction, making them vector quantities.",
  },
  {
    id: 3,
    category: "Chemistry",
    question: "What is the electronic configuration of Sodium (Na)?",
    options: ["1s² 2s² 2p⁶ 3s¹", "1s² 2s² 2p⁵ 3s²", "1s² 2s¹ 2p⁶ 3s²", "1s¹ 2s² 2p⁶ 3s²"],
    correctAnswerIndex: 0,
    explanation:
      "Sodium has an atomic number of 11. Its electrons fill orbitals in order: 1s² 2s² 2p⁶ 3s¹, making it [Ne]3s¹.",
  },
  {
    id: 4,
    category: "Mathematics",
    question: "What is the value of log₁₀(1000)?",
    options: ["1", "2", "3", "4"],
    correctAnswerIndex: 2,
    explanation: "log₁₀(1000) = 3 because 10³ = 1000. By definition, logₐ(b) = c means aᶜ = b.",
  },
  {
    id: 5,
    category: "Physics",
    question: "What is the SI unit of Force?",
    options: ["Kilogram", "Newton", "Joule", "Watt"],
    correctAnswerIndex: 1,
    explanation: "Newton (N) is the SI unit of force. 1 Newton = 1 kg⋅m/s². It is named after Sir Isaac Newton.",
  },
]

type DashboardState = "dashboard" | "quiz" | "results"

export default function Dashboard() {
  const [dashboardState, setDashboardState] = useState<DashboardState>("dashboard")
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(new Array(MOCK_QUESTIONS.length).fill(null))
  const [showFeedback, setShowFeedback] = useState<boolean[]>(new Array(MOCK_QUESTIONS.length).fill(false))

  const [dailyStreak, setDailyStreak] = useState(7)
  const [playedDates, setPlayedDates] = useState<Set<number>>(
    new Set([0, 1, 2, 3, 4, 5, 6]), // Last 7 days played
  )

  const currentQuestion = MOCK_QUESTIONS[currentQuestionIndex]
  const currentAnswer = selectedAnswers[currentQuestionIndex]
  const currentFeedback = showFeedback[currentQuestionIndex]
  const isAnswerCorrect = currentAnswer === currentQuestion.correctAnswerIndex

  const handleAnswerSelect = (optionIndex: number) => {
    if (!showFeedback[currentQuestionIndex]) {
      const newAnswers = [...selectedAnswers]
      newAnswers[currentQuestionIndex] = optionIndex
      setSelectedAnswers(newAnswers)
    }
  }

  const handleRevealFeedback = () => {
    const newFeedback = [...showFeedback]
    newFeedback[currentQuestionIndex] = true
    setShowFeedback(newFeedback)
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < MOCK_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const handleStartQuiz = () => {
    setDashboardState("quiz")
    setCurrentQuestionIndex(0)
    setSelectedAnswers(new Array(MOCK_QUESTIONS.length).fill(null))
    setShowFeedback(new Array(MOCK_QUESTIONS.length).fill(false))
  }

  const handleCompleteQuiz = () => {
    const newPlayedDates = new Set(playedDates)
    newPlayedDates.add(0) // Add today
    setPlayedDates(newPlayedDates)
    setDashboardState("results")
  }

  const correctCount = selectedAnswers.filter((ans, idx) => ans === MOCK_QUESTIONS[idx].correctAnswerIndex).length

  const getLast30Days = () => {
    const days = []
    for (let i = 29; i >= 0; i--) {
      days.push(i)
    }
    return days
  }

  const getDayEmoji = (day: number) => {
    if (day === 0) return "🎯" // Today - target
    if (playedDates.has(day)) return "✅" // Played - checkmark
    return "○" // Not played - empty circle
  }

  if (dashboardState === "dashboard") {
    return (
      <main className="min-h-screen bg-white">
        <div className="border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#006100] rounded-lg flex items-center justify-center text-white font-bold text-sm">
                J
              </div>
              <span className="text-lg sm:text-xl font-bold text-foreground">JEE Practice Hub</span>
            </Link>
            <Link href="/">
              <Button className="bg-gray-200 hover:bg-gray-300 text-foreground text-sm">Home</Button>
            </Link>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Welcome Section */}
          <div className="mb-8 sm:mb-12">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2">Welcome back!</h1>
            <p className="text-base sm:text-lg text-muted-foreground">Continue your JEE preparation journey</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Left Column: Streak & Stats */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="border-[#006100]/20 shadow-md">
                <CardHeader className="pb-4">
                  <CardTitle className="text-[#006100] flex items-center gap-2 text-xl sm:text-2xl">
                    <span>🔥</span> Daily Streak
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-4xl sm:text-5xl font-bold text-[#006100] mb-2">{dailyStreak}</div>
                    <p className="text-muted-foreground mb-4 text-sm sm:text-base">days in a row</p>
                    <div className="p-3 sm:p-4 bg-[#FFC0D9] rounded-lg">
                      <p className="text-xs sm:text-sm font-semibold text-[#006100]">
                        Keep it up! Complete today's quiz to extend your streak.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#CCB300]/20 shadow-md">
                <CardHeader className="pb-4">
                  <CardTitle className="text-[#CCB300] flex items-center gap-2 text-xl sm:text-2xl">
                    <span>📊</span> This Week
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs sm:text-sm text-muted-foreground mb-1">Quizzes Completed</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl sm:text-3xl font-bold text-[#CCB300]">6</span>
                        <span className="text-xs sm:text-sm text-muted-foreground">/7 days</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm text-muted-foreground mb-1">Accuracy</p>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-[#006100] h-2 rounded-full" style={{ width: "82%" }}></div>
                      </div>
                      <p className="text-xs sm:text-sm text-[#006100] font-semibold mt-1">82%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Calendar & Quiz Launcher */}
            <div className="md:col-span-1 lg:col-span-2 space-y-6">
              <Card className="border-gray-200 shadow-md">
                <CardHeader className="pb-4">
                  <CardTitle className="text-foreground flex items-center gap-2 text-xl sm:text-2xl">
                    <span>📅</span> Your Activity
                  </CardTitle>
                  <CardDescription className="text-xs sm:text-sm">Last 30 days of practice</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-7 sm:grid-cols-8 md:grid-cols-10 gap-1 sm:gap-2">
                    {getLast30Days().map((day) => (
                      <div
                        key={day}
                        className="flex items-center justify-center"
                        title={day === 0 ? "Today" : `${30 - day} days ago`}
                      >
                        <span className="text-lg sm:text-xl cursor-pointer hover:scale-110 transition-transform">
                          {getDayEmoji(day)}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Start Quiz Section - Full width card matching hero design */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#006100]/10 to-[#FFC0D9]/10 rounded-2xl sm:rounded-3xl blur-2xl"></div>
                <Card className="relative bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-lg">
                  <div className="space-y-4 sm:space-y-6">
                    <div>
                      <div className="inline-block px-3 sm:px-4 py-1 sm:py-2 bg-[#CCB300]/20 text-[#CCB300] rounded-full text-xs font-semibold mb-3 sm:mb-4">
                        5 QUESTIONS • 10 MINS
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                        Ready for Today's Practice?
                      </h3>
                      <p className="text-base sm:text-lg text-muted-foreground">
                        Test your knowledge across Physics, Chemistry, and Mathematics with our daily quiz.
                      </p>
                    </div>

                    {/* Quiz Stats */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-4 bg-gray-50 rounded-lg sm:rounded-xl p-4">
                      <div className="text-center">
                        <div className="text-xl sm:text-2xl font-bold text-[#006100]">5</div>
                        <p className="text-xs text-muted-foreground mt-1">Questions</p>
                      </div>
                      <div className="text-center border-l border-r border-gray-200">
                        <div className="text-xl sm:text-2xl font-bold text-[#CCB300]">~10</div>
                        <p className="text-xs text-muted-foreground mt-1">Minutes</p>
                      </div>
                      <div className="text-center">
                        <div className="text-xl sm:text-2xl font-bold text-[#FFC0D9]">All</div>
                        <p className="text-xs text-muted-foreground mt-1">Levels</p>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <button
                      onClick={handleStartQuiz}
                      className="w-full bg-[#006100] hover:bg-[#006100]/90 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-lg sm:rounded-xl transition-all text-base sm:text-lg shadow-md hover:shadow-lg"
                    >
                      Start Quiz Now
                    </button>

                    <div className="border-t border-gray-200 pt-3 sm:pt-4 grid grid-cols-3 gap-2 sm:gap-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-lg">⚡</span>
                        <p className="text-xs text-muted-foreground">Instant Feedback</p>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-lg">📝</span>
                        <p className="text-xs text-muted-foreground">Explanations</p>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-lg">📊</span>
                        <p className="text-xs text-muted-foreground">Track Progress</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (dashboardState === "quiz") {
    return (
      <main className="min-h-screen bg-white">
        {/* Header */}
        <div className="border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#006100] rounded-lg flex items-center justify-center text-white font-bold text-sm">
                J
              </div>
              <span className="text-lg sm:text-xl font-bold text-foreground">JEE Practice Hub</span>
            </Link>
            <div className="text-xs sm:text-sm text-muted-foreground">
              Question <span className="font-semibold text-foreground">{currentQuestionIndex + 1}</span> of{" "}
              <span className="font-semibold text-foreground">{MOCK_QUESTIONS.length}</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {/* Progress Bar */}
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2">
              <span className="text-sm font-semibold text-foreground">Your Progress</span>
              <span className="text-sm font-semibold text-[#006100]">
                {correctCount}/{MOCK_QUESTIONS.length} Correct
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-[#006100] h-2 rounded-full transition-all duration-300"
                style={{ width: `${(correctCount / MOCK_QUESTIONS.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question Card */}
          <Card className="mb-6 sm:mb-8 border-gray-200 shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="flex-1">
                  <div className="inline-block px-3 py-1 bg-[#CCB300]/20 text-[#CCB300] rounded-full text-xs font-semibold mb-3">
                    {currentQuestion.category}
                  </div>
                  <CardTitle className="text-xl sm:text-2xl text-foreground">{currentQuestion.question}</CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 sm:space-y-3">
                {currentQuestion.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={currentFeedback}
                    className={`w-full p-3 sm:p-4 text-left border-2 rounded-lg transition-all text-sm sm:text-base ${
                      currentAnswer === index
                        ? "border-[#006100] bg-[#006100]/5"
                        : "border-gray-200 hover:border-gray-300"
                    } ${
                      currentFeedback && index === currentQuestion.correctAnswerIndex
                        ? "border-green-500 bg-green-50"
                        : ""
                    } ${
                      currentFeedback && currentAnswer === index && !isAnswerCorrect ? "border-red-500 bg-red-50" : ""
                    } ${currentFeedback ? "cursor-not-allowed" : "cursor-pointer"}`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          currentAnswer === index ? "border-[#006100] bg-[#006100]" : "border-gray-300"
                        } ${
                          currentFeedback && index === currentQuestion.correctAnswerIndex
                            ? "border-green-500 bg-green-500"
                            : ""
                        } ${
                          currentFeedback && currentAnswer === index && !isAnswerCorrect
                            ? "border-red-500 bg-red-500"
                            : ""
                        }`}
                      >
                        {currentAnswer === index && <span className="text-white text-xs">✓</span>}
                        {currentFeedback && index === currentQuestion.correctAnswerIndex && (
                          <span className="text-white text-xs">✓</span>
                        )}
                        {currentFeedback && currentAnswer === index && !isAnswerCorrect && (
                          <span className="text-white text-xs">✕</span>
                        )}
                      </div>
                      <span className="font-medium text-foreground">{option}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Feedback Section */}
              {currentFeedback && (
                <div
                  className={`mt-4 sm:mt-6 p-3 sm:p-4 rounded-lg text-sm ${
                    isAnswerCorrect ? "bg-green-50 border-l-4 border-green-500" : "bg-red-50 border-l-4 border-red-500"
                  }`}
                >
                  <div className={`font-semibold mb-2 ${isAnswerCorrect ? "text-green-900" : "text-red-900"}`}>
                    {isAnswerCorrect ? "✓ Correct!" : "✕ Incorrect"}
                  </div>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${isAnswerCorrect ? "text-green-800" : "text-red-800"}`}
                  >
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              {/* Action Button */}
              {!currentFeedback && currentAnswer !== null && (
                <button
                  onClick={handleRevealFeedback}
                  className="w-full mt-4 sm:mt-6 bg-[#006100] hover:bg-[#006100]/90 text-white font-semibold py-2 sm:py-3 px-4 rounded-lg transition-colors text-sm sm:text-base"
                >
                  Submit Answer
                </button>
              )}

              {currentFeedback && (
                <div className="mt-4 sm:mt-6 text-center text-xs sm:text-sm text-muted-foreground">
                  Choose the next question to continue
                </div>
              )}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={handlePreviousQuestion}
              disabled={currentQuestionIndex === 0}
              className="w-full sm:w-auto px-6 py-2 border-2 border-gray-200 text-foreground rounded-lg font-semibold hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm sm:text-base"
            >
              Previous
            </button>

            <div className="flex gap-1 sm:gap-2 flex-wrap justify-center">
              {MOCK_QUESTIONS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg font-semibold transition-colors text-xs sm:text-sm ${
                    index === currentQuestionIndex
                      ? "bg-[#006100] text-white"
                      : selectedAnswers[index] !== null
                        ? "bg-[#006100]/20 text-[#006100] border border-[#006100]"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            {currentQuestionIndex === MOCK_QUESTIONS.length - 1 ? (
              <button
                onClick={handleCompleteQuiz}
                className="w-full sm:w-auto px-6 py-2 bg-[#006100] hover:bg-[#006100]/90 text-white rounded-lg font-semibold transition-colors text-sm sm:text-base"
              >
                See Results
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                disabled={currentAnswer === null || !currentFeedback}
                className="w-full sm:w-auto px-6 py-2 border-2 border-gray-200 text-foreground rounded-lg font-semibold hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm sm:text-base"
              >
                Next
              </button>
            )}
          </div>
        </div>
      </main>
    )
  }

  if (dashboardState === "results") {
    return (
      <main className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-2xl">
          <div className="mb-6 sm:mb-8">
            <div className="inline-block p-4 sm:p-6 bg-[#006100]/10 rounded-full mb-4">
              <span className="text-5xl sm:text-6xl">🎉</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3">Quiz Completed!</h1>
            <p className="text-base sm:text-lg text-muted-foreground">Great effort! Here's how you did</p>
          </div>

          <div className="bg-gradient-to-br from-[#006100]/5 to-[#FFC0D9]/5 rounded-2xl sm:rounded-3xl p-6 sm:p-8 mb-6 sm:mb-8">
            <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
              <div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-2">Score</p>
                <div className="text-3xl sm:text-4xl font-bold text-[#006100]">
                  {correctCount}/{MOCK_QUESTIONS.length}
                </div>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-2">Accuracy</p>
                <div className="text-3xl sm:text-4xl font-bold text-[#CCB300]">
                  {Math.round((correctCount / MOCK_QUESTIONS.length) * 100)}%
                </div>
              </div>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
              <div
                className="bg-[#006100] h-3 rounded-full transition-all duration-500"
                style={{ width: `${(correctCount / MOCK_QUESTIONS.length) * 100}%` }}
              ></div>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground">
              {correctCount === MOCK_QUESTIONS.length
                ? "Perfect score! You're a JEE master!"
                : correctCount >= 4
                  ? "Excellent performance! Keep practicing!"
                  : "Good effort! Review the concepts and try again."}
            </p>
          </div>

          <div className="space-y-3 flex flex-col gap-3">
            <button
              onClick={() => setDashboardState("dashboard")}
              className="w-full bg-[#006100] hover:bg-[#006100]/90 text-white font-bold py-3 px-6 rounded-lg transition-colors text-sm sm:text-base"
            >
              Back to Dashboard
            </button>
            <button
              onClick={handleStartQuiz}
              className="w-full border-2 border-[#006100] text-[#006100] hover:bg-[#006100]/5 font-bold py-3 px-6 rounded-lg transition-colors text-sm sm:text-base"
            >
              Try Again
            </button>
          </div>
        </div>
      </main>
    )
  }
}

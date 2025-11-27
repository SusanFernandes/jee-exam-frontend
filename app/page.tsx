import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
              J
            </div>
            <span className="text-2xl font-bold text-foreground">JEE Practice Hub</span>
          </div>
          <Link href="/dashboard">
            <Button className="bg-primary hover:bg-primary/90 text-white">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Master the <span className="text-primary">JEE Exam</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Practice with carefully curated questions, get instant feedback, and track your progress. Prepare
                smarter, not harder.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/dashboard" className="w-full sm:w-auto">
                <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold">
                  Start Practicing Now
                </Button>
              </Link>
              <button className="px-8 py-3 border-2 border-foreground text-foreground rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-12 border-t border-gray-200">
              <div>
                <div className="text-3xl font-bold text-primary">500+</div>
                <p className="text-muted-foreground text-sm">Practice Questions</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary">95%</div>
                <p className="text-muted-foreground text-sm">Success Rate</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">10K+</div>
                <p className="text-muted-foreground text-sm">Students Helped</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl blur-2xl"></div>
              <div className="relative bg-white rounded-3xl p-8 border border-gray-200 shadow-lg">
                <div className="space-y-6">
                  {/* Sample Question Card */}
                  <div className="bg-gradient-to-br from-primary/5 to-transparent p-6 rounded-xl border-l-4 border-primary">
                    <p className="text-sm font-semibold text-primary mb-3">SAMPLE QUESTION</p>
                    <h3 className="font-semibold text-foreground mb-4">What is the value of ∫ sin(x) dx?</h3>
                    <div className="space-y-2">
                      {["cos(x) + C", "-cos(x) + C", "sin(x) + C", "tan(x) + C"].map((option, i) => (
                        <div
                          key={i}
                          className={`p-3 rounded-lg border transition-colors ${i === 1 ? "bg-green-50 border-green-200" : "border-gray-200"}`}
                        >
                          <p className={`text-sm ${i === 1 ? "text-green-700 font-semibold" : "text-foreground"}`}>
                            {option} {i === 1 && "✓"}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 border-t border-gray-200 pt-6">
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center text-white text-xs mt-0.5">
                        ✓
                      </div>
                      <p className="text-sm text-foreground">Instant feedback on every answer</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center text-white text-xs mt-0.5">
                        ✓
                      </div>
                      <p className="text-sm text-foreground">Detailed explanations included</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center text-white text-xs mt-0.5">
                        ✓
                      </div>
                      <p className="text-sm text-foreground">Track your progress</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is JEE? Section */}
      <section className="bg-white py-20 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-4xl font-bold text-foreground">What is JEE?</h2>
                <div className="h-1 w-16 bg-primary rounded-full"></div>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The Joint Entrance Examination (JEE) is one of India's most prestigious engineering entrance exams. It
                serves as a gateway to premier engineering institutions like the Indian Institutes of Technology (IITs)
                and other top colleges.
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">JEE Main</h4>
                    <p className="text-muted-foreground text-sm">
                      National level exam for admissions to NIT, IIIT, and other engineering colleges
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">JEE Advanced</h4>
                    <p className="text-muted-foreground text-sm">
                      For qualifying JEE Main students, leads to admission in prestigious IITs
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Subjects Covered</h4>
                    <p className="text-muted-foreground text-sm">
                      Physics, Chemistry, and Mathematics with equal weightage
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/5 to-accent/10 rounded-2xl p-8 border border-gray-200">
              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6 border-l-4 border-primary">
                  <h4 className="font-semibold text-foreground mb-2">Exam Pattern</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-secondary"></span>
                      Duration: 3 hours
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-secondary"></span>
                      MCQ Format with some numerical answers
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-secondary"></span>
                      Total Marks: 300 (100 per subject)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-secondary"></span>
                      Conducted twice yearly
                    </li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-6 border-l-4 border-secondary">
                  <h4 className="font-semibold text-foreground mb-2">Why JEE Matters</h4>
                  <p className="text-sm text-muted-foreground">
                    Cracking JEE opens doors to world-class engineering education, prestigious career opportunities, and
                    personal growth. It's a career-defining examination for millions of aspirants.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-foreground mb-16">Why Choose JEE Practice Hub?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Expert Questions",
                desc: "Carefully curated by JEE toppers and educators",
                icon: "📚",
              },
              {
                title: "Instant Feedback",
                desc: "Know your answer immediately with explanations",
                icon: "⚡",
              },
              {
                title: "Progress Tracking",
                desc: "Monitor your improvement over time",
                icon: "📊",
              },
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gray-50 py-20 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">What Students Say</h2>
            <p className="text-lg text-muted-foreground">Real success stories from our community of JEE aspirants</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Arjun Sharma",
                college: "IIT Delhi - Mechanical Engineering",
                text: "JEE Practice Hub's questions are incredibly similar to the actual exam. The instant feedback helped me identify weak areas quickly.",
                score: "AIR 156",
              },
              {
                name: "Priya Verma",
                college: "IIT Bombay - Computer Science",
                text: "The detailed explanations for each question were game-changers. I improved my score by 140 points in just 2 months!",
                score: "AIR 289",
              },
              {
                name: "Rahul Patel",
                college: "NIT Trichy - Chemical Engineering",
                text: "Practicing regularly on this platform built my confidence. The mock questions cover all concepts thoroughly.",
                score: "JEE Main: 285",
              },
            ].map((testimonial, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-yellow-400">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-3 mb-3">
                    <p className="font-bold text-primary text-sm">{testimonial.score}</p>
                  </div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.college}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">Ready to Excel in JEE?</h2>
          <p className="text-lg text-muted-foreground mb-8">Start practicing now and see your scores improve.</p>
          <Link href="/dashboard">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold">
              Start Your Practice Session
            </Button>
          </Link>
        </div>
      </section>
    </main>
  )
}

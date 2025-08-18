import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function HomePage() {
  const curiosityHabits = [
    { habit: "Ask Questions", description: "Wonder about everything around you", emoji: "❓" },
    { habit: "Explore Nature", description: "Discover the world outside", emoji: "🌿" },
    { habit: "Read Books", description: "Learn new things every day", emoji: "📖" },
    { habit: "Try New Things", description: "Be brave and experiment", emoji: "🚀" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-100">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="mb-6">
            <h1 className="text-4xl md:text-6xl font-bold text-slate-700 mb-4">🌟 The Curiosity Habit 🌟</h1>
            <div className="bg-gradient-to-r from-slate-100 to-gray-200 rounded-lg p-4 mb-4 max-w-md mx-auto border border-slate-300">
              <p className="text-lg font-semibold text-slate-700">✨ "Asking questions makes you smarter every day!"</p>
            </div>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Discover the amazing world around you! Learn how asking questions and exploring can make you smarter and
              happier every day.
            </p>
          </div>

          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild size="lg" className="bg-slate-600 hover:bg-slate-700">
              <Link href="/demo">
                <span className="mr-2">🔍</span>
                Try the Demo
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg" className="bg-gray-200 hover:bg-gray-300 text-slate-700">
              <Link href="/info">
                <span className="mr-2">📚</span>
                Learn More
              </Link>
            </Button>
          </div>
        </div>

        <Card className="mb-12 bg-gradient-to-br from-white to-slate-100 border-slate-200">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-slate-700">🧾 What is Curiosity?</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-lg text-slate-600">
              Curiosity means wanting to know more. It's when you ask <strong>Why</strong>, <strong>How</strong>, and{" "}
              <strong>What</strong> questions.
            </p>
            <p className="text-lg font-semibold text-slate-700">
              Curious kids explore, discover, and find amazing answers! 🌟
            </p>
          </CardContent>
        </Card>

        {/* Curiosity Habits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {curiosityHabits.map((item, index) => (
            <Card
              key={index}
              className="text-center hover:shadow-lg transition-shadow bg-gradient-to-br from-white to-slate-100 border-slate-200"
            >
              <CardHeader>
                <div className="text-4xl mb-2">{item.emoji}</div>
                <CardTitle className="text-slate-700">{item.habit}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm text-slate-600">{item.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-br from-gray-100 to-slate-200 rounded-lg p-8 text-center mb-12 border border-slate-300">
          <h2 className="text-3xl font-bold text-slate-700 mb-4">💡 Why is Curiosity Important?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            <div>
              <span className="text-3xl block mb-2">🧠</span>
              <h3 className="font-semibold mb-2 text-slate-700">Stronger Brain</h3>
              <p className="text-sm text-slate-600">Every question is like exercise for your mind.</p>
            </div>
            <div>
              <span className="text-3xl block mb-2">🎨</span>
              <h3 className="font-semibold mb-2 text-slate-700">More Creative</h3>
              <p className="text-sm text-slate-600">You think of new ideas and use your imagination.</p>
            </div>
            <div>
              <span className="text-3xl block mb-2">🔍</span>
              <h3 className="font-semibold mb-2 text-slate-700">Better Problem-Solving</h3>
              <p className="text-sm text-slate-600">Questions help you find smart solutions.</p>
            </div>
            <div>
              <span className="text-3xl block mb-2">🚀</span>
              <h3 className="font-semibold mb-2 text-slate-700">Fun Learning</h3>
              <p className="text-sm text-slate-600">Learning becomes an adventure!</p>
            </div>
          </div>
        </div>

        <Card className="mb-12 bg-gradient-to-br from-slate-50 to-gray-100 border-slate-200">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-slate-700">🎲 Curiosity Activities for Kids</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg">
                <div className="text-3xl mb-3">📅</div>
                <h3 className="font-semibold mb-2 text-blue-700">Question of the Day</h3>
                <p className="text-sm text-blue-600">Pick one new question every day and try to answer it.</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg">
                <div className="text-3xl mb-3">📦</div>
                <h3 className="font-semibold mb-2 text-green-700">Curiosity Box</h3>
                <p className="text-sm text-green-600">
                  Write your questions on paper and put them in a box. Pick one each week to explore.
                </p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 rounded-lg">
                <div className="text-3xl mb-3">🔬</div>
                <h3 className="font-semibold mb-2 text-orange-700">Mini Experiment</h3>
                <p className="text-sm text-orange-600">
                  Try small safe experiments at home or school (like mixing colors, floating vs. sinking objects).
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

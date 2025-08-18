import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function InfoPage() {
  const curiosityHabitsDetails = [
    {
      habit: "Ask Questions",
      emoji: "❓",
      when: "When you want to understand something better",
      examples: ["How does this work?", "Why does that happen?", "What would happen if...?"],
      tip: "Questions are the key to unlocking knowledge! Never be afraid to ask.",
    },
    {
      habit: "Explore Nature",
      emoji: "🌿",
      when: "When you're outside or see something interesting",
      examples: ["Let's look under this rock!", "What kind of bird is that?", "Why do leaves change colors?"],
      tip: "Nature is full of amazing discoveries waiting for curious minds!",
    },
    {
      habit: "Try New Things",
      emoji: "🚀",
      when: "When you encounter something unfamiliar",
      examples: ["Can I try that new game?", "What's that food like?", "How do you do that?"],
      tip: "Being brave enough to try new things leads to exciting adventures and skills!",
    },
    {
      habit: "Wonder About Everything",
      emoji: "🤔",
      when: "Throughout your day, about anything and everything",
      examples: [
        "I wonder why the sky is blue?",
        "How do airplanes fly?",
        "What makes people from different places special?",
      ],
      tip: "Wondering is the first step to becoming a lifelong learner and explorer!",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-100">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-700 mb-6">📚 Learn About Curiosity Habits</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium">
            Discover how developing curiosity habits can make you smarter, happier, and more creative every day!
          </p>
        </div>

        {/* Curiosity Habits Details */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {curiosityHabitsDetails.map((item, index) => (
            <Card
              key={index}
              className="h-full bg-gradient-to-br from-white to-slate-100 border-slate-200 shadow-lg hover:shadow-xl transition-shadow"
            >
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl">{item.emoji}</span>
                  <CardTitle className="text-2xl text-slate-700 font-bold">{item.habit}</CardTitle>
                </div>
                <CardDescription className="text-lg font-semibold text-slate-600">{item.when}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-bold mb-3 text-slate-700 text-lg">Examples:</h4>
                  <ul className="space-y-2">
                    {item.examples.map((example, idx) => (
                      <li key={idx} className="text-base italic flex items-start gap-2 text-slate-600">
                        <span className="text-slate-500 font-bold">•</span>"{example}"
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-gradient-to-r from-orange-50 to-amber-100 rounded-lg p-4 border-l-4 border-orange-300">
                  <p className="text-base font-semibold text-orange-700">
                    💡 <strong>Tip:</strong> {item.tip}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Practice Tips */}
        <Card className="mb-8 bg-gradient-to-br from-slate-100 to-gray-200 border-slate-300 shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl text-slate-700 flex items-center gap-2 font-bold">
              <span>🎯</span>
              Building Curiosity Habits - Tips for Parents & Kids
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold mb-4 text-slate-700 text-xl">For Kids:</h3>
                <ul className="space-y-3 text-base">
                  <li className="flex items-start gap-2">
                    <span className="text-slate-600 font-bold text-lg">✓</span>
                    <span className="text-slate-700 font-medium">
                      Ask at least 3 "why" or "how" questions every day
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-slate-600 font-bold text-lg">✓</span>
                    <span className="text-slate-700 font-medium">
                      Try one new thing each week, even if it seems scary
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-slate-600 font-bold text-lg">✓</span>
                    <span className="text-slate-700 font-medium">Look closely at things you usually ignore</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-slate-600 font-bold text-lg">✓</span>
                    <span className="text-slate-700 font-medium">Keep a "wonder journal" of interesting questions</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-4 text-slate-700 text-xl">For Parents:</h3>
                <ul className="space-y-3 text-base">
                  <li className="flex items-start gap-2">
                    <span className="text-slate-600 font-bold text-lg">✓</span>
                    <span className="text-slate-700 font-medium">Answer questions with "Let's find out together!"</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-slate-600 font-bold text-lg">✓</span>
                    <span className="text-slate-700 font-medium">Encourage exploration and hands-on learning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-slate-600 font-bold text-lg">✓</span>
                    <span className="text-slate-700 font-medium">Model curiosity by asking your own questions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-slate-600 font-bold text-lg">✓</span>
                    <span className="text-slate-700 font-medium">
                      Create "curiosity challenges" and celebrate discoveries
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Did You Know? Amazing Curiosity Facts! */}
        <Card className="mb-8 bg-gradient-to-br from-slate-50 to-gray-100 border-slate-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl text-slate-700 flex items-center gap-3 font-bold">
              <span className="text-4xl">🤔</span>
              Did You Know? Amazing Curiosity Facts!
            </CardTitle>
            <CardDescription className="text-xl text-slate-600 font-semibold">
              Discover how curiosity has changed the world!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-slate-100 p-6 rounded-xl border border-slate-200 shadow-sm relative">
                <img
                  src="/airplane-in-blue-sky.png"
                  alt="Airplane"
                  className="absolute top-4 right-4 w-20 h-20 opacity-40 rounded-lg"
                />
                <p className="text-lg font-medium text-slate-700 leading-relaxed pr-24">
                  👉 <strong>Did you know? 🤔</strong> Curious people invented cool things like airplanes ✈️ and video
                  games 🎮! The Wright brothers asked "Why can't humans fly?" and changed the world forever!
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-slate-100 p-6 rounded-xl border border-slate-200 shadow-sm relative">
                <img
                  src="/marie-curie-glowing.png"
                  alt="Marie Curie"
                  className="absolute top-4 right-4 w-20 h-20 opacity-40 rounded-lg"
                />
                <p className="text-lg font-medium text-slate-700 leading-relaxed pr-24">
                  👉 <strong>Amazing fact! 🌟</strong> Marie Curie's curiosity about glowing rocks led her to discover
                  radioactivity and become the first woman to win a Nobel Prize! 🏆
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-slate-100 p-6 rounded-xl border border-slate-200 shadow-sm relative">
                <img
                  src="/penicillin-discovery.png"
                  alt="Penicillin Discovery"
                  className="absolute top-4 right-4 w-20 h-20 opacity-40 rounded-lg"
                />
                <p className="text-lg font-medium text-slate-700 leading-relaxed pr-24">
                  👉 <strong>Cool discovery! 🔬</strong> Alexander Fleming was curious about moldy bread and
                  accidentally discovered penicillin - a medicine that has saved millions of lives! 💊
                </p>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-slate-100 p-6 rounded-xl border border-slate-200 shadow-sm relative">
                <img
                  src="/classic-mickey-drawing.png"
                  alt="Mickey Mouse"
                  className="absolute top-4 right-4 w-20 h-20 opacity-40 rounded-lg"
                />
                <p className="text-lg font-medium text-slate-700 leading-relaxed pr-24">
                  👉 <strong>Fun fact! 🎨</strong> Walt Disney's curiosity about making drawings move led to the
                  creation of Mickey Mouse and all your favorite animated movies! 🐭
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Curiosity Stories Kids Love */}
        <Card className="mb-8 bg-gradient-to-br from-slate-50 to-gray-100 border-slate-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl text-slate-700 flex items-center gap-3 font-bold">
              <span className="text-4xl">📖</span>
              Curiosity Stories Kids Love
            </CardTitle>
            <CardDescription className="text-xl text-slate-600 font-semibold">
              Stories help us remember important lessons about curiosity!
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="bg-gradient-to-br from-teal-50 to-slate-100 p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-700 mb-3 text-xl">🌊 The Little Explorer's Ocean Adventure</h3>
              <p className="text-base text-slate-600 leading-relaxed font-medium">
                Once upon a time, there was a little girl named Luna who always asked "What's under the ocean?" Instead
                of ignoring her questions, her grandmother took her to an aquarium. Luna discovered colorful fish,
                dancing jellyfish, and learned that 95% of the ocean is still unexplored! Her curiosity led her to
                become a marine biologist who now protects sea creatures. <strong>Moral:</strong> Questions can lead to
                amazing careers! 🐠
              </p>
            </div>

            <div className="bg-gradient-to-br from-lime-50 to-slate-100 p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-700 mb-3 text-xl">🌱 The Garden Mystery</h3>
              <p className="text-base text-slate-600 leading-relaxed font-medium">
                Tommy noticed his grandmother's garden always had the biggest tomatoes in the neighborhood. Instead of
                just enjoying them, he asked "How do you grow such amazing tomatoes?" His grandmother taught him about
                soil, sunlight, and patience. Now Tommy grows vegetables for his whole family and even started a school
                garden club!
                <strong>Moral:</strong> Curiosity about everyday things can bloom into wonderful skills! 🍅
              </p>
            </div>

            <div className="bg-gradient-to-br from-violet-50 to-slate-100 p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-700 mb-3 text-xl">🎵 The Musical Mystery</h3>
              <p className="text-base text-slate-600 leading-relaxed font-medium">
                Maya heard beautiful music coming from her neighbor's house and wondered "How do people make such pretty
                sounds?" She knocked on the door and met Mrs. Chen, who taught piano. Maya's curiosity led her to learn
                piano, join the school band, and even compose her own songs! <strong>Moral:</strong> Being curious about
                others can open doors to new friendships and talents! 🎹
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Ready to Explore? */}
        <div className="text-center">
          <Card className="bg-gradient-to-br from-slate-200 to-gray-300 border-slate-400 shadow-xl">
            <CardContent className="pt-8">
              <h2 className="text-4xl font-bold text-slate-700 mb-6">Ready to Explore? 🔍</h2>
              <p className="text-xl text-slate-600 mb-8 font-semibold">
                Try our interactive demo to see curiosity habits in action!
              </p>
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-slate-600 to-gray-700 hover:from-slate-700 hover:to-gray-800 text-lg px-8 py-4 shadow-lg"
              >
                <Link href="/demo">
                  <span className="mr-2 text-xl">🎮</span>
                  Start the Demo
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

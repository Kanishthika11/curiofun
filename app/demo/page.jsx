"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function DemoPage() {
  const [revealedQuestions, setRevealedQuestions] = useState({})
  const [revealedFacts, setRevealedFacts] = useState({})
  const [userQuestion, setUserQuestion] = useState("")
  const [badges, setBadges] = useState([])
  const [currentQuizSet, setCurrentQuizSet] = useState(1)
  const [quizAnswers, setQuizAnswers] = useState({})
  const [showQuizResults, setShowQuizResults] = useState(false)
  const [completedQuizSets, setCompletedQuizSets] = useState([])
  const [showCorrectAnswers, setShowCorrectAnswers] = useState(false)

  const questions = [
    {
      id: 1,
      question: "Why is the sky blue?",
      answer:
        "The sky appears blue because of the way sunlight interacts with tiny particles in our atmosphere. Blue light gets scattered more than other colors!",
      emoji: "🌌",
    },
    {
      id: 2,
      question: "How do birds know where to fly?",
      answer:
        "Birds use amazing navigation skills! They follow the sun, stars, magnetic fields, and even remember landmarks to find their way.",
      emoji: "🐦",
    },
    {
      id: 3,
      question: "Why do we dream?",
      answer:
        "Dreams help our brains process memories and emotions from the day. It's like your brain is organizing and filing away important information!",
      emoji: "💭",
    },
    {
      id: 4,
      question: "How do plants grow without eating food?",
      answer:
        "Plants make their own food using sunlight, water, and air through a process called photosynthesis. They're like nature's solar panels!",
      emoji: "🌱",
    },
    {
      id: 5,
      question: "Why do cats purr?",
      answer:
        "Cats purr when they're happy, but also to heal themselves! The vibrations from purring can help heal bones and reduce pain.",
      emoji: "🐱",
    },
    {
      id: 6,
      question: "How do fish breathe underwater?",
      answer:
        "Fish have special organs called gills that extract oxygen from water, just like how our lungs extract oxygen from air!",
      emoji: "🐠",
    },
    {
      id: 7,
      question: "Why do we have different colored eyes?",
      answer:
        "Eye color comes from a pigment called melanin. More melanin makes darker eyes, less melanin makes lighter eyes!",
      emoji: "👁️",
    },
    {
      id: 8,
      question: "How do butterflies taste with their feet?",
      answer:
        "Butterflies have taste sensors on their feet! When they land on something, they can immediately taste if it's good to eat.",
      emoji: "🦋",
    },
  ]

  const funFacts = [
    {
      id: 1,
      fact: "A group of flamingos is called a 'flamboyance'!",
      emoji: "🦩",
      detail: "Flamingos get their pink color from eating shrimp and algae. Baby flamingos are actually gray!",
    },
    {
      id: 2,
      fact: "Honey never spoils - it can last forever!",
      emoji: "🍯",
      detail: "Archaeologists have found 3000-year-old honey in Egyptian tombs that was still perfectly edible!",
    },
    {
      id: 3,
      fact: "Octopuses have three hearts and blue blood!",
      emoji: "🐙",
      detail: "Two hearts pump blood to their gills, and one pumps blood to the rest of their body.",
    },
    {
      id: 4,
      fact: "A cloud can weigh more than a million pounds!",
      emoji: "☁️",
      detail:
        "Even though clouds look light and fluffy, they contain millions of tiny water droplets that add up to enormous weight!",
    },
    {
      id: 5,
      fact: "Bananas are berries, but strawberries aren't!",
      emoji: "🍌",
      detail:
        "Botanically speaking, berries have seeds inside. Strawberries have seeds on the outside, so they're not true berries!",
    },
  ]

  const explorationActivities = [
    {
      id: 1,
      title: "Nature Detective",
      description: "Go outside and find 5 different shaped leaves. Draw them and wonder why they're different!",
      emoji: "🔍",
    },
    {
      id: 2,
      title: "Shadow Explorer",
      description: "Watch how your shadow changes throughout the day. What makes it longer or shorter?",
      emoji: "👤",
    },
    {
      id: 3,
      title: "Sound Hunter",
      description: "Close your eyes for 2 minutes and list all the different sounds you hear. Where do they come from?",
      emoji: "👂",
    },
    {
      id: 4,
      title: "Water Scientist",
      description: "Drop different objects in water. Which float? Which sink? Can you guess why?",
      emoji: "💧",
    },
  ]

  const quizSet1 = [
    {
      id: 1,
      question: "What should you do when you don't understand something?",
      options: ["Give up", "Ask questions", "Ignore it", "Get frustrated"],
      correct: 1,
      emoji: "❓",
    },
    {
      id: 2,
      question: "When you see something interesting, what's the best thing to do?",
      options: ["Walk away", "Take a closer look", "Tell others to look", "Take a photo only"],
      correct: 1,
      emoji: "👀",
    },
    {
      id: 3,
      question: "What makes someone a good explorer?",
      options: ["Being fast", "Being curious", "Being loud", "Being perfect"],
      correct: 1,
      emoji: "🧭",
    },
  ]

  const quizSet2 = [
    {
      id: 4,
      question: "According to our fun facts, what color are baby flamingos?",
      options: ["Pink", "Gray", "White", "Red"],
      correct: 1,
      emoji: "🦩",
    },
    {
      id: 5,
      question: "How many hearts does an octopus have?",
      options: ["One", "Two", "Three", "Four"],
      correct: 2,
      emoji: "🐙",
    },
    {
      id: 6,
      question: "Why do plants not need to eat food like animals?",
      options: ["They don't need energy", "They make their own food", "They eat soil", "They sleep all day"],
      correct: 1,
      emoji: "🌱",
    },
  ]

  const availableBadges = [
    { id: "questioner", name: "Question Master", emoji: "🤔", description: "Asked your first curious question!" },
    { id: "explorer", name: "Fact Explorer", emoji: "🔍", description: "Discovered 3 amazing facts!" },
    { id: "quiz_beginner", name: "Curiosity Starter", emoji: "🌟", description: "Completed the first quiz set!" },
    { id: "quiz_expert", name: "Curiosity Expert", emoji: "🏆", description: "Mastered both quiz sets!" },
    { id: "super_curious", name: "Super Curious", emoji: "⭐", description: "Unlocked all curiosity activities!" },
  ]

  const earnBadge = (badgeId) => {
    if (!badges.includes(badgeId)) {
      setBadges((prev) => [...prev, badgeId])
    }
  }

  const handleQuestionClick = (questionId) => {
    setRevealedQuestions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }))
  }

  const handleFactClick = (factId) => {
    setRevealedFacts((prev) => ({
      ...prev,
      [factId]: !prev[factId],
    }))

    const revealedCount = Object.values({ ...revealedFacts, [factId]: true }).filter(Boolean).length
    if (revealedCount >= 3) {
      earnBadge("explorer")
    }
  }

  const handleQuizAnswer = (questionId, answerIndex) => {
    setQuizAnswers((prev) => ({
      ...prev,
      [questionId]: answerIndex,
    }))
  }

  const submitQuiz = () => {
    setShowQuizResults(true)
    setShowCorrectAnswers(false)

    const currentQuestions = getCurrentQuizQuestions()
    const score = getQuizScore()
    const allCorrect = score === currentQuestions.length

    if (allCorrect) {
      if (currentQuizSet === 1) {
        earnBadge("quiz_beginner")
        setCompletedQuizSets((prev) => [...prev, 1])
      } else if (currentQuizSet === 2) {
        earnBadge("quiz_expert")
        setCompletedQuizSets((prev) => [...prev, 2])
      }

      if (badges.length >= 3) {
        earnBadge("super_curious")
      }
    }
  }

  const getCurrentQuizQuestions = () => {
    return currentQuizSet === 1 ? quizSet1 : quizSet2
  }

  const getQuizScore = () => {
    const currentQuestions = getCurrentQuizQuestions()
    return currentQuestions.reduce((score, question) => {
      return score + (quizAnswers[question.id] === question.correct ? 1 : 0)
    }, 0)
  }

  const startNextQuizSet = () => {
    const currentScore = getQuizScore()
    const currentQuestions = getCurrentQuizQuestions()

    if (currentScore === currentQuestions.length && completedQuizSets.includes(1)) {
      setCurrentQuizSet(2)
      setQuizAnswers({})
      setShowQuizResults(false)
      setShowCorrectAnswers(false)
    }
  }

  const restartQuiz = () => {
    setShowQuizResults(false)
    setQuizAnswers({})
    setShowCorrectAnswers(false)
  }

  const toggleCorrectAnswers = () => {
    setShowCorrectAnswers(!showCorrectAnswers)
  }




  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-100">
      <Navigation />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-blue-1450 mb-4 ">🔍 Curiosity in Action</h1>
          <p className="text-2xl text-muted-foreground">
            Click on each question to discover amazing answers! Curiosity opens doors to wonderful knowledge.
          </p>
        </div>

        {badges.length > 0 && (
          <div className="mb-8">
            <h2 className="text-3xl font-semibold text-primary mb-4 text-center">🏅 Your Curiosity Badges</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {badges.map((badgeId) => {
                const badge = availableBadges.find((b) => b.id === badgeId)
                return (
                  <Card key={badgeId} className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-300">
                    <CardContent className="p-4 text-center">
                      <div className="text-4xl mb-2">{badge.emoji}</div>
                      <div className="font-semibold text-lg">{badge.name}</div>
                      <div className="text-base text-muted-foreground">{badge.description}</div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )}

        <div className="mb-8">
          <h2 className="text-3xl font-semibold text-primary mb-4 text-center">
            🧠 Curiosity Habits Quiz - Set {currentQuizSet}
          </h2>
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">
                {currentQuizSet === 1 ? "Basic Curiosity Knowledge" : "Advanced Curiosity Challenge"}
              </CardTitle>
              <CardDescription className="text-lg">
                {currentQuizSet === 1
                  ? "Answer ALL questions correctly to earn your Curiosity Starter badge"
                  : "Test what you learned from the facts and questions to earn your Curiosity Expert badge!"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!showQuizResults ? (
                <div className="space-y-8">
                  {getCurrentQuizQuestions().map((question, index) => (
                    <div key={question.id} className="space-y-4">
                      <h3 className="font-semibold flex items-center gap-2 text-xl">
                        <span>{question.emoji}</span>
                        <span>
                          Question {index + 1}: {question.question}
                        </span>
                      </h3>
                      <div className="grid grid-cols-1 gap-2">
                        {question.options.map((option, optionIndex) => (
                          <Button
                            key={optionIndex}
                            variant={quizAnswers[question.id] === optionIndex ? "default" : "outline"}
                            className="justify-start text-left text-lg"
                            onClick={() => handleQuizAnswer(question.id, optionIndex)}
                          >
                            {option}
                          </Button>
                        ))}
                      </div>
                      {showCorrectAnswers && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <p className="text-blue-800 font-medium text-lg">
                            ✅ Correct Answer: {question.options[question.correct]}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="text-center pt-4 space-y-3">
                    <Button
                      onClick={submitQuiz}
                      disabled={Object.keys(quizAnswers).length < getCurrentQuizQuestions().length}
                      className="bg-blue-600 hover:bg-blue-700 text-lg"
                    >
                      Submit Quiz Set {currentQuizSet} 🎯
                    </Button>
                    {Object.keys(quizAnswers).length === getCurrentQuizQuestions().length && (
                      <div>
                        <Button onClick={toggleCorrectAnswers} variant="outline" className="ml-2 bg-transparent text-lg">
                          {showCorrectAnswers ? "Hide Answers" : "Show Correct Answers"} 👁️
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-6">
                  <div className="text-5xl">🎉</div>
                  <h3 className="text-2xl font-semibold">Quiz Set {currentQuizSet} Complete!</h3>
                  <p className="text-xl">
                    You scored {getQuizScore()} out of {getCurrentQuizQuestions().length}!
                  </p>
                  <p className="text-lg text-muted-foreground">
                    {getQuizScore() === getCurrentQuizQuestions().length
                      ? "Perfect! You're mastering curiosity habits!"
                      : "Good try! You need all correct answers to unlock the next level. Keep exploring!"}
                  </p>
                  <div className="flex justify-center gap-4">
                    {currentQuizSet === 1 &&
                      !completedQuizSets.includes(2) &&
                      getQuizScore() === getCurrentQuizQuestions().length && (
                        <Button onClick={startNextQuizSet} className="bg-blue-600 hover:bg-blue-700 text-lg">
                          Unlock Quiz Set 2 🚀
                        </Button>
                      )}
                    <Button onClick={restartQuiz} variant="outline" className="text-lg">
                      Retake This Quiz
                    </Button>
                  </div>
                  {currentQuizSet === 1 && !completedQuizSets.includes(2) && (
                    <p className="text-base text-muted-foreground mt-2">
                      {getQuizScore() === getCurrentQuizQuestions().length
                        ? "Great job! Now you can take Quiz Set 2 to test what you learned!"
                        : "Get all answers correct to unlock Quiz Set 2!"}
                    </p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {completedQuizSets.length > 0 && (
            <div className="mt-4 text-center">
              <div className="flex justify-center gap-2">
                {completedQuizSets.includes(1) && (
                  <Button
                    variant={currentQuizSet === 1 ? "default" : "outline"}
                    size="lg"
                    onClick={() => {
                      setCurrentQuizSet(1)
                      setQuizAnswers({})
                      setShowQuizResults(false)
                    }}
                  >
                    Quiz Set 1
                  </Button>
                )}
                {completedQuizSets.includes(1) && (
                  <Button
                    variant={currentQuizSet === 2 ? "default" : "outline"}
                    size="lg"
                    onClick={() => {
                      setCurrentQuizSet(2)
                      setQuizAnswers({})
                      setShowQuizResults(false)
                    }}
                  >
                    Quiz Set 2
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-semibold text-primary mb-4 text-center">🤔 Curious Questions</h2>
          <div className="space-y-6">
            {questions.map((item) => (
              <Card
                key={item.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleQuestionClick(item.id)}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <span className="text-3xl">{item.emoji}</span>
                    <span>{item.question}</span>
                  </CardTitle>
                </CardHeader>
                {revealedQuestions[item.id] && (
                  <CardContent className="pt-0">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-blue-800 text-lg">{item.answer}</p>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-semibold text-blue-1300 mb-4 text-center">🎉 Amazing Fun Facts</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {funFacts.map((item) => (
              <Card 
                key={item.id}
                className="cursor-pointer hover:shadow-md transition-shadow bg-gradient-to-br from-blue-50 to-blue-100 border-blue-300"
                onClick={() => handleFactClick(item.id)}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <span className="text-2xl text-blue-600">{item.emoji}</span>
                    <span>{item.fact}</span>
                  </CardTitle>
                </CardHeader>
                {revealedFacts[item.id] && (
                  <CardContent className="pt-0">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <p className="text-blue-800 text-lg">{item.detail}</p>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-semibold text-blue-700 mb-4 text-center">🚀 Fun Exploration Activities</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {explorationActivities.map((activity) => (
              <Card key={activity.id} className="bg-gradient-to-br from-blue-100 to-blue-200 border-blue-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl text-blue-800">
                    <span className="text-2xl">{activity.emoji}</span>
                    <span>{activity.title}</span>
                  </CardTitle>
                  <CardDescription className="text-lg text-blue-700">{activity.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
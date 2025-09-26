import { useState } from 'react'
import { CheckCircle2, XCircle, RotateCcw, Trophy, Clock, Play } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation?: string
  category?: string
}

export interface QuizResult {
  score: number
  totalQuestions: number
  timeSpent: number
  correctAnswers: number[]
  userAnswers: (number | null)[]
}

interface QuizComponentProps {
  questions: QuizQuestion[]
  title?: string
  onComplete?: (result: QuizResult) => void
  onRestart?: () => void
}

export function QuizComponent({ questions, title = "Quiz", onComplete, onRestart }: QuizComponentProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(questions.length).fill(null)
  )
  const [showResults, setShowResults] = useState(false)
  const [startTime] = useState(Date.now())
  const [quizStarted, setQuizStarted] = useState(false)

  if (!questions.length) {
    return (
      <Card data-testid="quiz-empty-state">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="text-center space-y-4">
            <h3 className="text-lg font-medium">No quiz available</h3>
            <p className="text-muted-foreground">
              Generate a quiz from your documents to start studying
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!quizStarted) {
    return (
      <Card data-testid="quiz-start-screen">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Trophy className="h-5 w-5 text-primary" />
            <span>{title}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Questions:</span>
              <Badge variant="secondary">{questions.length}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Estimated time:</span>
              <Badge variant="secondary">
                <Clock className="h-3 w-3 mr-1" />
                {Math.ceil(questions.length * 1.5)} min
              </Badge>
            </div>
          </div>
          <Button 
            onClick={() => setQuizStarted(true)} 
            className="w-full"
            data-testid="button-start-quiz"
          >
            <Play className="h-4 w-4 mr-2" />
            Start Quiz
          </Button>
        </CardContent>
      </Card>
    )
  }

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const goToNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      completeQuiz()
    }
  }

  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const completeQuiz = () => {
    const correctAnswers = questions.map((q, index) => q.correctAnswer)
    const score = selectedAnswers.reduce((acc: number, answer, index) => {
      return acc + (answer !== null && answer === correctAnswers[index] ? 1 : 0)
    }, 0)
    
    const result: QuizResult = {
      score: Math.round((score / questions.length) * 100),
      totalQuestions: questions.length,
      timeSpent: Math.round((Date.now() - startTime) / 1000),
      correctAnswers,
      userAnswers: selectedAnswers
    }

    setShowResults(true)
    onComplete?.(result)
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswers(new Array(questions.length).fill(null))
    setShowResults(false)
    setQuizStarted(false)
    onRestart?.()
  }

  if (showResults) {
    const score = selectedAnswers.reduce((acc: number, answer, index) => {
      return acc + (answer !== null && answer === questions[index].correctAnswer ? 1 : 0)
    }, 0)
    const percentage = Math.round((score / questions.length) * 100)

    return (
      <Card data-testid="quiz-results">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Trophy className="h-5 w-5 text-primary" />
            <span>Quiz Complete!</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-2">
            <div className="text-4xl font-bold text-primary">{percentage}%</div>
            <p className="text-muted-foreground">
              {score} out of {questions.length} correct
            </p>
          </div>

          <div className="space-y-4">
            {questions.map((question, index) => {
              const userAnswer = selectedAnswers[index]
              const isCorrect = userAnswer === question.correctAnswer
              
              return (
                <Card key={question.id} className="p-4">
                  <div className="space-y-2">
                    <div className="flex items-start space-x-2">
                      {isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-sm">{question.question}</p>
                        <div className="mt-2 space-y-1">
                          <p className="text-sm">
                            <span className="font-medium">Your answer:</span>{' '}
                            <span className={isCorrect ? 'text-green-600' : 'text-red-600'}>
                              {userAnswer !== null ? question.options[userAnswer] : 'Not answered'}
                            </span>
                          </p>
                          {!isCorrect && (
                            <p className="text-sm">
                              <span className="font-medium">Correct answer:</span>{' '}
                              <span className="text-green-600">
                                {question.options[question.correctAnswer]}
                              </span>
                            </p>
                          )}
                          {question.explanation && (
                            <p className="text-sm text-muted-foreground mt-2">
                              <span className="font-medium">Explanation:</span> {question.explanation}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>

          <Button onClick={restartQuiz} className="w-full" data-testid="button-retake-quiz">
            <RotateCcw className="h-4 w-4 mr-2" />
            Retake Quiz
          </Button>
        </CardContent>
      </Card>
    )
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <Card data-testid="quiz-question">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>
            Question {currentQuestion + 1} of {questions.length}
          </CardTitle>
          {question.category && (
            <Badge variant="outline">{question.category}</Badge>
          )}
        </div>
        <Progress value={progress} className="mt-2" />
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-lg font-medium leading-relaxed">
            {question.question}
          </h3>

          <RadioGroup
            value={selectedAnswers[currentQuestion]?.toString() || ""}
            onValueChange={(value) => handleAnswerSelect(parseInt(value))}
            data-testid="question-options"
          >
            {question.options.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={goToPrevious}
            disabled={currentQuestion === 0}
            data-testid="button-previous-question"
          >
            Previous
          </Button>
          <Button
            onClick={goToNext}
            disabled={selectedAnswers[currentQuestion] === null}
            data-testid="button-next-question"
          >
            {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
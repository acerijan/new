import { useState } from 'react'
import { ChevronLeft, ChevronRight, RotateCcw, Plus, Shuffle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

export interface Flashcard {
  id: string
  front: string
  back: string
  difficulty: 'easy' | 'medium' | 'hard'
  category?: string
  lastReviewed?: Date
  nextReview?: Date
}

interface FlashcardViewerProps {
  cards: Flashcard[]
  onCardUpdate?: (card: Flashcard, rating: 'easy' | 'medium' | 'hard') => void
  onCreateNew?: () => void
}

export function FlashcardViewer({ cards, onCardUpdate, onCreateNew }: FlashcardViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [reviewedCount, setReviewedCount] = useState(0)

  const currentCard = cards[currentIndex]
  
  if (!cards.length) {
    return (
      <Card data-testid="flashcard-empty-state">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="text-center space-y-4">
            <h3 className="text-lg font-medium">No flashcards yet</h3>
            <p className="text-muted-foreground">
              Create flashcards from your documents or add them manually
            </p>
            <Button onClick={onCreateNew} data-testid="button-create-first-flashcard">
              <Plus className="h-4 w-4 mr-2" />
              Create First Flashcard
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const nextCard = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setIsFlipped(false)
    }
  }

  const prevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setIsFlipped(false)
    }
  }

  const handleRating = (rating: 'easy' | 'medium' | 'hard') => {
    console.log(`Card rated as: ${rating}`)
    onCardUpdate?.(currentCard, rating)
    setReviewedCount(prev => prev + 1)
    if (currentIndex < cards.length - 1) {
      nextCard()
    }
  }

  const shuffleCards = () => {
    console.log('Shuffling cards')
    // In a real implementation, this would shuffle the cards array
    setCurrentIndex(0)
    setIsFlipped(false)
  }

  const resetSession = () => {
    setCurrentIndex(0)
    setIsFlipped(false)
    setReviewedCount(0)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'hard': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  const progressPercentage = ((currentIndex + 1) / cards.length) * 100

  return (
    <div className="space-y-6" data-testid="flashcard-viewer">
      {/* Header with controls */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold">Flashcard Study Session</h2>
          <p className="text-muted-foreground">
            Card {currentIndex + 1} of {cards.length} • {reviewedCount} reviewed
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={shuffleCards} size="sm" data-testid="button-shuffle">
            <Shuffle className="h-4 w-4" />
          </Button>
          <Button variant="outline" onClick={resetSession} size="sm" data-testid="button-reset">
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button onClick={onCreateNew} size="sm" data-testid="button-create-new">
            <Plus className="h-4 w-4 mr-2" />
            Add Card
          </Button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>Progress</span>
          <span>{Math.round(progressPercentage)}%</span>
        </div>
        <Progress value={progressPercentage} />
      </div>

      {/* Main flashcard */}
      <Card 
        className="h-[400px] cursor-pointer hover-elevate transition-all duration-300"
        onClick={() => setIsFlipped(!isFlipped)}
        data-testid="flashcard-main"
      >
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <Badge className={getDifficultyColor(currentCard.difficulty)}>
              {currentCard.difficulty}
            </Badge>
            {currentCard.category && (
              <Badge variant="outline">{currentCard.category}</Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="flex-1 flex items-center justify-center p-8">
          <div className="text-center space-y-4">
            <div className="text-lg font-medium">
              {isFlipped ? 'Answer' : 'Question'}
            </div>
            <div className="text-xl leading-relaxed">
              {isFlipped ? currentCard.back : currentCard.front}
            </div>
            {!isFlipped && (
              <p className="text-sm text-muted-foreground">
                Click to reveal answer
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Navigation and rating controls */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={prevCard}
          disabled={currentIndex === 0}
          data-testid="button-previous-card"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>

        {isFlipped && (
          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={() => handleRating('hard')}
              className="text-red-600 hover:text-red-700"
              data-testid="button-rate-hard"
            >
              Hard
            </Button>
            <Button
              variant="outline"
              onClick={() => handleRating('medium')}
              className="text-yellow-600 hover:text-yellow-700"
              data-testid="button-rate-medium"
            >
              Medium
            </Button>
            <Button
              variant="outline"
              onClick={() => handleRating('easy')}
              className="text-green-600 hover:text-green-700"
              data-testid="button-rate-easy"
            >
              Easy
            </Button>
          </div>
        )}

        <Button
          variant="outline"
          onClick={nextCard}
          disabled={currentIndex === cards.length - 1}
          data-testid="button-next-card"
        >
          Next
          <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
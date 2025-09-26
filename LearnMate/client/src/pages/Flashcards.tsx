import { FlashcardViewer, type Flashcard } from '@/components/FlashcardViewer'

// TODO: remove mock functionality - replace with real flashcard data from backend
const mockFlashcards: Flashcard[] = [
  {
    id: '1',
    front: 'What is machine learning?',
    back: 'A subset of artificial intelligence that enables computers to learn and improve from experience without being explicitly programmed.',
    difficulty: 'easy',
    category: 'Fundamentals',
  },
  {
    id: '2',
    front: 'What are the three main types of machine learning?',
    back: 'Supervised learning, unsupervised learning, and reinforcement learning.',
    difficulty: 'medium',
    category: 'Types',
  },
  {
    id: '3',
    front: 'Explain the concept of overfitting in machine learning.',
    back: 'Overfitting occurs when a model learns the training data too well, including noise and fluctuations, resulting in poor performance on new, unseen data.',
    difficulty: 'hard',
    category: 'Concepts',
  }
]

export default function Flashcards() {
  const handleCardUpdate = (card: Flashcard, rating: 'easy' | 'medium' | 'hard') => {
    console.log(`Card ${card.id} rated as: ${rating}`)
    // TODO: remove mock functionality - implement spaced repetition algorithm to schedule next review
  }

  const handleCreateNew = () => {
    console.log('Creating new flashcard')
    // TODO: remove mock functionality - implement flashcard creation form or auto-generation from documents
  }

  return (
    <div className="space-y-6" data-testid="page-flashcards">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Flashcards</h1>
        <p className="text-muted-foreground">
          Study with AI-generated flashcards based on your documents. Rate your performance to optimize review scheduling.
        </p>
      </div>
      
      <FlashcardViewer 
        cards={mockFlashcards}
        onCardUpdate={handleCardUpdate}
        onCreateNew={handleCreateNew}
      />
    </div>
  )
}
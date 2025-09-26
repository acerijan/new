import { FlashcardViewer, type Flashcard } from '../FlashcardViewer'

// Mock flashcard data for demonstration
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
  },
  {
    id: '4',
    front: 'What is the purpose of a validation set?',
    back: 'A validation set is used to tune hyperparameters and make decisions about the model during training, helping to prevent overfitting to the training data.',
    difficulty: 'medium',
    category: 'Evaluation',
  }
]

export default function FlashcardViewerExample() {
  const handleCardUpdate = (card: Flashcard, rating: 'easy' | 'medium' | 'hard') => {
    console.log(`Card ${card.id} rated as: ${rating}`)
  }

  const handleCreateNew = () => {
    console.log('Creating new flashcard')
  }

  return (
    <FlashcardViewer 
      cards={mockFlashcards}
      onCardUpdate={handleCardUpdate}
      onCreateNew={handleCreateNew}
    />
  )
}
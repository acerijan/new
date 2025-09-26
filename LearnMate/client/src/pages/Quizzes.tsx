import { QuizComponent, type QuizQuestion, type QuizResult } from '@/components/QuizComponent'

// TODO: remove mock functionality - replace with real quiz data from backend
const mockQuestions: QuizQuestion[] = [
  {
    id: '1',
    question: 'What is the primary goal of supervised learning?',
    options: [
      'To find hidden patterns in data',
      'To learn from labeled examples to make predictions',
      'To maximize rewards through trial and error',
      'To reduce the dimensionality of data'
    ],
    correctAnswer: 1,
    explanation: 'Supervised learning uses labeled training data to learn a mapping from inputs to outputs.',
    category: 'Machine Learning'
  },
  {
    id: '2',
    question: 'Which of the following is NOT a type of machine learning?',
    options: [
      'Supervised Learning',
      'Unsupervised Learning',
      'Reinforcement Learning',
      'Deterministic Learning'
    ],
    correctAnswer: 3,
    explanation: 'Deterministic Learning is not a recognized type of machine learning.',
    category: 'Machine Learning'
  },
  {
    id: '3',
    question: 'What is the purpose of cross-validation?',
    options: [
      'To increase the size of the training dataset',
      'To evaluate model performance and detect overfitting',
      'To speed up the training process',
      'To select the best features'
    ],
    correctAnswer: 1,
    explanation: 'Cross-validation helps assess how well a model generalizes to unseen data.',
    category: 'Model Evaluation'
  }
]

export default function Quizzes() {
  const handleQuizComplete = (result: QuizResult) => {
    console.log('Quiz completed with result:', result)
    // TODO: remove mock functionality - save quiz results and update study progress
  }

  const handleRestart = () => {
    console.log('Quiz restarted')
    // TODO: remove mock functionality - reset quiz state
  }

  return (
    <div className="space-y-6" data-testid="page-quizzes">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Practice Quizzes</h1>
        <p className="text-muted-foreground">
          Test your knowledge with AI-generated quizzes based on your study materials.
        </p>
      </div>
      
      <QuizComponent 
        questions={mockQuestions}
        title="Machine Learning Fundamentals Quiz"
        onComplete={handleQuizComplete}
        onRestart={handleRestart}
      />
    </div>
  )
}
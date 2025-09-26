import { QuizComponent, type QuizQuestion, type QuizResult } from '../QuizComponent'

// Mock quiz questions for demonstration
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
    explanation: 'Deterministic Learning is not a recognized type of machine learning. The three main types are supervised, unsupervised, and reinforcement learning.',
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
    explanation: 'Cross-validation helps assess how well a model generalizes to unseen data and helps detect overfitting.',
    category: 'Model Evaluation'
  },
  {
    id: '4',
    question: 'What does "bias" refer to in machine learning?',
    options: [
      'The preference for certain data points',
      'The error due to oversimplifying assumptions',
      'The randomness in the training data',
      'The computational complexity of the algorithm'
    ],
    correctAnswer: 1,
    explanation: 'Bias refers to the error introduced by approximating a real-world problem with a simplified model.',
    category: 'Model Evaluation'
  }
]

export default function QuizComponentExample() {
  const handleQuizComplete = (result: QuizResult) => {
    console.log('Quiz completed with result:', result)
  }

  const handleRestart = () => {
    console.log('Quiz restarted')
  }

  return (
    <QuizComponent 
      questions={mockQuestions}
      title="Machine Learning Fundamentals"
      onComplete={handleQuizComplete}
      onRestart={handleRestart}
    />
  )
}
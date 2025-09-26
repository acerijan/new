import { StudyGuide, type StudyTopic, type StudyGoal } from '../StudyGuide'

// Mock study topics for demonstration
const mockTopics: StudyTopic[] = [
  {
    id: '1',
    title: 'Introduction to Machine Learning',
    description: 'Basic concepts and definitions',
    completed: true,
    difficulty: 'easy',
    estimatedTime: 30,
    subtopics: [
      {
        id: '1-1',
        title: 'What is Machine Learning?',
        description: 'Definition and overview',
        completed: true,
        difficulty: 'easy',
        estimatedTime: 10
      },
      {
        id: '1-2',
        title: 'Types of Machine Learning',
        description: 'Supervised, unsupervised, and reinforcement learning',
        completed: false,
        difficulty: 'medium',
        estimatedTime: 20
      }
    ]
  },
  {
    id: '2',
    title: 'Supervised Learning',
    description: 'Learning from labeled data',
    completed: false,
    difficulty: 'medium',
    estimatedTime: 45,
    subtopics: [
      {
        id: '2-1',
        title: 'Classification',
        description: 'Predicting categorical outcomes',
        completed: false,
        difficulty: 'medium',
        estimatedTime: 20
      },
      {
        id: '2-2',
        title: 'Regression',
        description: 'Predicting continuous values',
        completed: false,
        difficulty: 'medium',
        estimatedTime: 25
      }
    ]
  },
  {
    id: '3',
    title: 'Neural Networks',
    description: 'Deep learning fundamentals',
    completed: false,
    difficulty: 'hard',
    estimatedTime: 60
  }
]

const mockGoals: StudyGoal[] = [
  {
    id: '1',
    title: 'Complete ML Fundamentals',
    description: 'Finish studying all basic machine learning concepts',
    targetDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    progress: 33,
    completed: false
  },
  {
    id: '2',
    title: 'Pass Practice Quiz',
    description: 'Score 80% or higher on the machine learning quiz',
    targetDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    progress: 0,
    completed: false
  }
]

export default function StudyGuideExample() {
  const handleTopicClick = (topic: StudyTopic) => {
    console.log('Study topic clicked:', topic.title)
  }

  const handleCreateQuiz = (topic: StudyTopic) => {
    console.log('Create quiz for topic:', topic.title)
  }

  const handleCreateFlashcards = (topic: StudyTopic) => {
    console.log('Create flashcards for topic:', topic.title)
  }

  return (
    <StudyGuide 
      topics={mockTopics}
      goals={mockGoals}
      documentName="Machine Learning Textbook.pdf"
      onTopicClick={handleTopicClick}
      onCreateQuiz={handleCreateQuiz}
      onCreateFlashcards={handleCreateFlashcards}
    />
  )
}
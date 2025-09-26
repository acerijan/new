import { StudyGuide, type StudyTopic, type StudyGoal } from '@/components/StudyGuide'

// TODO: remove mock functionality - replace with real study data from backend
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
    estimatedTime: 45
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
    targetDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    progress: 33,
    completed: false
  }
]

export default function StudyGuidePage() {
  const handleTopicClick = (topic: StudyTopic) => {
    console.log('Study topic clicked:', topic.title)
    // TODO: remove mock functionality - navigate to topic-specific study materials
  }

  const handleCreateQuiz = (topic: StudyTopic) => {
    console.log('Create quiz for topic:', topic.title)
    // TODO: remove mock functionality - generate quiz questions for specific topic
  }

  const handleCreateFlashcards = (topic: StudyTopic) => {
    console.log('Create flashcards for topic:', topic.title)
    // TODO: remove mock functionality - generate flashcards for specific topic
  }

  return (
    <div data-testid="page-study-guide">
      <StudyGuide 
        topics={mockTopics}
        goals={mockGoals}
        documentName="Machine Learning Textbook.pdf"
        onTopicClick={handleTopicClick}
        onCreateQuiz={handleCreateQuiz}
        onCreateFlashcards={handleCreateFlashcards}
      />
    </div>
  )
}
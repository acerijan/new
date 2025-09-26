import { useState } from 'react'
import { BookOpen, FileText, Brain, Clock, CheckCircle2, Target } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

export interface StudyTopic {
  id: string
  title: string
  description: string
  completed: boolean
  difficulty: 'easy' | 'medium' | 'hard'
  estimatedTime: number // in minutes
  subtopics?: StudyTopic[]
}

export interface StudyGoal {
  id: string
  title: string
  description: string
  targetDate: Date
  progress: number
  completed: boolean
}

interface StudyGuideProps {
  topics?: StudyTopic[]
  goals?: StudyGoal[]
  documentName?: string
  onTopicClick?: (topic: StudyTopic) => void
  onCreateQuiz?: (topic: StudyTopic) => void
  onCreateFlashcards?: (topic: StudyTopic) => void
}

export function StudyGuide({ 
  topics = [], 
  goals = [], 
  documentName,
  onTopicClick,
  onCreateQuiz,
  onCreateFlashcards 
}: StudyGuideProps) {
  const [openTopics, setOpenTopics] = useState<Set<string>>(new Set())

  const toggleTopic = (topicId: string) => {
    const newOpenTopics = new Set(openTopics)
    if (newOpenTopics.has(topicId)) {
      newOpenTopics.delete(topicId)
    } else {
      newOpenTopics.add(topicId)
    }
    setOpenTopics(newOpenTopics)
  }

  const markTopicComplete = (topicId: string) => {
    console.log(`Marking topic ${topicId} as complete`)
    // In a real implementation, this would update the topic status
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'hard': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  const completedTopics = topics.filter(topic => topic.completed).length
  const totalTopics = topics.length
  const overallProgress = totalTopics > 0 ? (completedTopics / totalTopics) * 100 : 0

  const renderTopic = (topic: StudyTopic, level = 0) => (
    <Collapsible
      key={topic.id}
      open={openTopics.has(topic.id)}
      onOpenChange={() => toggleTopic(topic.id)}
    >
      <div className={`ml-${level * 4}`}>
        <Card className={`mb-2 ${topic.completed ? 'bg-green-50 dark:bg-green-950' : ''}`}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover-elevate p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    topic.completed 
                      ? 'bg-green-500 border-green-500' 
                      : 'border-muted-foreground'
                  }`}>
                    {topic.completed && <CheckCircle2 className="h-4 w-4 text-white" />}
                  </div>
                  <div>
                    <h3 className="font-medium">{topic.title}</h3>
                    <p className="text-sm text-muted-foreground">{topic.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={getDifficultyColor(topic.difficulty)}>
                    {topic.difficulty}
                  </Badge>
                  <Badge variant="outline">
                    <Clock className="h-3 w-3 mr-1" />
                    {topic.estimatedTime}m
                  </Badge>
                </div>
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="flex space-x-2 mb-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onTopicClick?.(topic)}
                  data-testid={`button-study-${topic.id}`}
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Study
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onCreateQuiz?.(topic)}
                  data-testid={`button-quiz-${topic.id}`}
                >
                  <Brain className="h-4 w-4 mr-2" />
                  Create Quiz
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onCreateFlashcards?.(topic)}
                  data-testid={`button-flashcards-${topic.id}`}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Flashcards
                </Button>
                {!topic.completed && (
                  <Button
                    size="sm"
                    onClick={() => markTopicComplete(topic.id)}
                    data-testid={`button-complete-${topic.id}`}
                  >
                    Mark Complete
                  </Button>
                )}
              </div>
              
              {topic.subtopics && topic.subtopics.length > 0 && (
                <div className="space-y-2">
                  {topic.subtopics.map(subtopic => renderTopic(subtopic, level + 1))}
                </div>
              )}
            </CardContent>
          </CollapsibleContent>
        </Card>
      </div>
    </Collapsible>
  )

  if (!topics.length && !goals.length) {
    return (
      <Card data-testid="study-guide-empty">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="text-center space-y-4">
            <BookOpen className="h-12 w-12 mx-auto text-muted-foreground" />
            <h3 className="text-lg font-medium">No study guide available</h3>
            <p className="text-muted-foreground">
              Upload documents to automatically generate a personalized study guide
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6" data-testid="study-guide">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Study Guide</h1>
        {documentName && (
          <p className="text-muted-foreground">Based on: {documentName}</p>
        )}
      </div>

      {/* Overall Progress */}
      {topics.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-primary" />
              <span>Overall Progress</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{completedTopics} of {totalTopics} topics completed</span>
                <span>{Math.round(overallProgress)}%</span>
              </div>
              <Progress value={overallProgress} />
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="topics" className="space-y-4">
        <TabsList>
          <TabsTrigger value="topics">Study Topics</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
        </TabsList>

        <TabsContent value="topics" className="space-y-4">
          {topics.length > 0 ? (
            <div className="space-y-2">
              {topics.map(topic => renderTopic(topic))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-8 text-center">
                <p className="text-muted-foreground">No study topics available</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="goals" className="space-y-4">
          {goals.length > 0 ? (
            <div className="space-y-4">
              {goals.map(goal => (
                <Card key={goal.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{goal.title}</CardTitle>
                      <Badge variant={goal.completed ? "default" : "secondary"}>
                        {goal.completed ? 'Completed' : 'In Progress'}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{goal.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{goal.progress}%</span>
                      </div>
                      <Progress value={goal.progress} />
                      <p className="text-sm text-muted-foreground">
                        Target date: {goal.targetDate.toLocaleDateString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-8 text-center">
                <p className="text-muted-foreground">No study goals set</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
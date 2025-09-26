import { ChatInterface } from '@/components/ChatInterface'

export default function Chat() {
  const handleSendMessage = (message: string) => {
    console.log('Message sent:', message)
    // TODO: remove mock functionality - integrate with RAG backend for document-based responses
  }

  return (
    <div className="space-y-6" data-testid="page-chat">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Document Chat</h1>
        <p className="text-muted-foreground">
          Ask questions about your uploaded documents and get AI-powered answers with citations.
        </p>
      </div>
      
      <ChatInterface 
        documentName="Machine Learning Fundamentals.pdf"
        onSendMessage={handleSendMessage}
      />
    </div>
  )
}
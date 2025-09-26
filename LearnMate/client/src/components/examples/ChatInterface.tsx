import { ChatInterface } from '../ChatInterface'

export default function ChatInterfaceExample() {
  const handleSendMessage = (message: string) => {
    console.log('Message sent:', message)
  }

  return (
    <ChatInterface 
      documentName="Machine Learning Basics.pdf"
      onSendMessage={handleSendMessage}
    />
  )
}
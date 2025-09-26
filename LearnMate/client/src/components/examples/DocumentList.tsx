import { DocumentList, type Document } from '../DocumentList'

// Mock documents for demonstration
const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Machine Learning Fundamentals.pdf',
    type: 'pdf',
    size: 2048000, // 2MB
    uploadDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    status: 'ready',
    pageCount: 45,
    summary: 'Comprehensive introduction to machine learning concepts, algorithms, and applications.'
  },
  {
    id: '2',
    name: 'Neural Networks Presentation.pptx',
    type: 'pptx',
    size: 5120000, // 5MB
    uploadDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    status: 'ready',
    pageCount: 30,
    summary: 'Deep dive into neural network architectures and training techniques.'
  },
  {
    id: '3',
    name: 'Study Notes.txt',
    type: 'txt',
    size: 15000, // 15KB
    uploadDate: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
    status: 'processing',
    summary: 'Personal notes on machine learning algorithms and concepts.'
  },
  {
    id: '4',
    name: 'Data Science Handbook.pdf',
    type: 'pdf',
    size: 8192000, // 8MB
    uploadDate: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    status: 'ready',
    pageCount: 120,
    summary: 'Complete guide to data science methodologies and best practices.'
  }
]

export default function DocumentListExample() {
  const handleDocumentView = (document: Document) => {
    console.log('View document:', document.name)
  }

  const handleDocumentChat = (document: Document) => {
    console.log('Chat with document:', document.name)
  }

  const handleDocumentDownload = (document: Document) => {
    console.log('Download document:', document.name)
  }

  const handleDocumentDelete = (document: Document) => {
    console.log('Delete document:', document.name)
  }

  return (
    <DocumentList 
      documents={mockDocuments}
      onDocumentView={handleDocumentView}
      onDocumentChat={handleDocumentChat}
      onDocumentDownload={handleDocumentDownload}
      onDocumentDelete={handleDocumentDelete}
    />
  )
}
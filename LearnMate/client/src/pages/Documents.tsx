import { DocumentList, type Document } from '@/components/DocumentList'

// TODO: remove mock functionality - replace with real data from backend
const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Machine Learning Fundamentals.pdf',
    type: 'pdf',
    size: 2048000,
    uploadDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    status: 'ready',
    pageCount: 45,
    summary: 'Comprehensive introduction to machine learning concepts, algorithms, and applications.'
  },
  {
    id: '2',
    name: 'Neural Networks Presentation.pptx',
    type: 'pptx',
    size: 5120000,
    uploadDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    status: 'ready',
    pageCount: 30,
    summary: 'Deep dive into neural network architectures and training techniques.'
  },
  {
    id: '3',
    name: 'Study Notes.txt',
    type: 'txt',
    size: 15000,
    uploadDate: new Date(Date.now() - 3 * 60 * 60 * 1000),
    status: 'processing'
  }
]

export default function Documents() {
  const handleDocumentView = (document: Document) => {
    console.log('View document:', document.name)
    // TODO: remove mock functionality - implement document viewer
  }

  const handleDocumentChat = (document: Document) => {
    console.log('Chat with document:', document.name)
    // TODO: remove mock functionality - navigate to chat with document context
  }

  const handleDocumentDownload = (document: Document) => {
    console.log('Download document:', document.name)
    // TODO: remove mock functionality - implement file download
  }

  const handleDocumentDelete = (document: Document) => {
    console.log('Delete document:', document.name)
    // TODO: remove mock functionality - implement document deletion with confirmation
  }

  return (
    <div data-testid="page-documents">
      <DocumentList 
        documents={mockDocuments}
        onDocumentView={handleDocumentView}
        onDocumentChat={handleDocumentChat}
        onDocumentDownload={handleDocumentDownload}
        onDocumentDelete={handleDocumentDelete}
      />
    </div>
  )
}
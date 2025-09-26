import { DocumentUpload } from '@/components/DocumentUpload'

export default function Home() {
  const handleFileUpload = (files: File[]) => {
    console.log('Files uploaded:', files)
    // TODO: remove mock functionality - integrate with backend file processing
  }

  return (
    <div className="space-y-6" data-testid="page-home">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Welcome to LearnMate</h1>
        <p className="text-muted-foreground text-lg">
          Your AI-powered study assistant. Upload documents to get started with interactive learning.
        </p>
      </div>
      
      <DocumentUpload onFileUpload={handleFileUpload} />
    </div>
  )
}
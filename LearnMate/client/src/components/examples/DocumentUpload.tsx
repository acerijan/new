import { DocumentUpload } from '../DocumentUpload'

export default function DocumentUploadExample() {
  const handleFileUpload = (files: File[]) => {
    console.log('Files uploaded:', files)
  }

  return <DocumentUpload onFileUpload={handleFileUpload} />
}
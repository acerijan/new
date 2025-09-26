import { useState } from 'react'
import { FileText, Download, Trash2, Eye, MessageSquare, MoreHorizontal, Search } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export interface Document {
  id: string
  name: string
  type: 'pdf' | 'pptx' | 'txt'
  size: number
  uploadDate: Date
  status: 'processing' | 'ready' | 'error'
  pageCount?: number
  summary?: string
}

interface DocumentListProps {
  documents: Document[]
  onDocumentView?: (document: Document) => void
  onDocumentChat?: (document: Document) => void
  onDocumentDownload?: (document: Document) => void
  onDocumentDelete?: (document: Document) => void
}

export function DocumentList({
  documents,
  onDocumentView,
  onDocumentChat,
  onDocumentDownload,
  onDocumentDelete
}: DocumentListProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'name' | 'date' | 'size'>('date')

  const filteredDocuments = documents.filter(doc =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const sortedDocuments = [...filteredDocuments].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name)
      case 'date':
        return b.uploadDate.getTime() - a.uploadDate.getTime()
      case 'size':
        return b.size - a.size
      default:
        return 0
    }
  })

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getFileIcon = (type: string) => {
    return <FileText className="h-8 w-8 text-primary" />
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'processing':
        return <Badge variant="secondary">Processing</Badge>
      case 'ready':
        return <Badge variant="default">Ready</Badge>
      case 'error':
        return <Badge variant="destructive">Error</Badge>
      default:
        return null
    }
  }

  if (!documents.length) {
    return (
      <Card data-testid="document-list-empty">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="text-center space-y-4">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground" />
            <h3 className="text-lg font-medium">No documents uploaded</h3>
            <p className="text-muted-foreground">
              Upload your first document to start studying
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6" data-testid="document-list">
      {/* Header with search and controls */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">My Documents</h2>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-64"
              data-testid="input-search-documents"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                Sort by {sortBy}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setSortBy('name')}>
                Name
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy('date')}>
                Upload Date
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy('size')}>
                File Size
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Document grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedDocuments.map((document) => (
          <Card key={document.id} className="hover-elevate" data-testid={`document-card-${document.id}`}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  {getFileIcon(document.type)}
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-sm font-medium truncate">
                      {document.name}
                    </CardTitle>
                    <div className="flex items-center space-x-2 mt-1">
                      {getStatusBadge(document.status)}
                      <Badge variant="outline" className="text-xs">
                        {document.type.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem 
                      onClick={() => onDocumentView?.(document)}
                      data-testid={`button-view-${document.id}`}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => onDocumentChat?.(document)}
                      disabled={document.status !== 'ready'}
                      data-testid={`button-chat-${document.id}`}
                    >
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Chat
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => onDocumentDownload?.(document)}
                      data-testid={`button-download-${document.id}`}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => onDocumentDelete?.(document)}
                      className="text-red-600"
                      data-testid={`button-delete-${document.id}`}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Size</span>
                  <span>{formatFileSize(document.size)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Uploaded</span>
                  <span>{document.uploadDate.toLocaleDateString()}</span>
                </div>
                {document.pageCount && (
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Pages</span>
                    <span>{document.pageCount}</span>
                  </div>
                )}
                {document.summary && (
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                    {document.summary}
                  </p>
                )}
              </div>
              
              {document.status === 'ready' && (
                <div className="flex space-x-2 mt-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => onDocumentView?.(document)}
                    data-testid={`button-view-primary-${document.id}`}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={() => onDocumentChat?.(document)}
                    data-testid={`button-chat-primary-${document.id}`}
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Chat
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDocuments.length === 0 && searchQuery && (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              No documents found matching "{searchQuery}"
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
import { useState } from 'react'
import { CreateBlogForm } from '../components/CreateBlogForm'
import { BlogList } from '../components/BlogList'
import { BlogDetail } from '../components/BlogDetail'

export function Home() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null)

  const handleViewBlog = (id: number) => {
    setSelectedBlogId(id)
  }

  const handleBackToList = () => {
    setSelectedBlogId(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-5">
          <h1 className="text-2xl font-bold tracking-tight">Blog App</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Panel */}
          <div className="space-y-8">
            <CreateBlogForm onSuccess={handleBackToList} />
            <BlogList
              onViewBlog={handleViewBlog}
              onCreateBlog={handleBackToList}
            />
          </div>

          {/* Right Panel */}
          <div className="lg:sticky lg:top-8 lg:self-start">
            {selectedBlogId ? (
              <BlogDetail id={selectedBlogId} onBack={handleBackToList} />
            ) : (
              <div className="flex flex-col items-center justify-center py-16 px-6 border rounded-lg bg-muted/20 text-center">
                <p className="text-muted-foreground text-lg mb-2">No blog selected</p>
                <p className="text-sm text-muted-foreground">Select a blog from the list to view details</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

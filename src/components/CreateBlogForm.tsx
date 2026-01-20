import { useState } from 'react'
import { useCreateBlog } from '../hooks/useBlogs'
import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Label } from './ui/label'

interface CreateBlogFormProps {
  onSuccess?: () => void
  onCancel?: () => void
}

export function CreateBlogForm({ onSuccess, onCancel }: CreateBlogFormProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [author, setAuthor] = useState('')
  const createBlog = useCreateBlog()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim() || !content.trim() || !author.trim()) {
      return
    }

    try {
      await createBlog.mutateAsync({ title, content, author })
      setTitle('')
      setContent('')
      setAuthor('')
      onSuccess?.()
    } catch {
      // Error is handled by the mutation
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Create New Blog</h2>
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="author">Author</Label>
              <Input
                id="author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Your name"
                disabled={createBlog.isPending}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Blog title"
                disabled={createBlog.isPending}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your blog content..."
                rows={8}
                disabled={createBlog.isPending}
                required
                className="resize-none"
              />
            </div>
            {createBlog.error && (
              <p className="text-sm text-destructive">
                Failed to create blog. Please try again.
              </p>
            )}
            <div className="flex gap-3">
              <Button type="submit" disabled={createBlog.isPending || !title.trim() || !content.trim() || !author.trim()}>
                {createBlog.isPending ? 'Creating...' : 'Create Blog'}
              </Button>
              {onCancel && (
                <Button type="button" onClick={onCancel} variant="outline" disabled={createBlog.isPending}>
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

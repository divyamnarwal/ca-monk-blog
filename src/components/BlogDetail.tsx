import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card'
import { Skeleton } from './ui/skeleton'
import { Button } from './ui/button'
import { useBlog } from '../hooks/useBlogs'

interface BlogDetailProps {
  id: number
  onBack: () => void
}

function BlogDetailSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-10 w-32" />
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-1/3 mt-2" />
        </CardHeader>
        <CardContent className="space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </CardContent>
      </Card>
    </div>
  )
}

export function BlogDetail({ id, onBack }: BlogDetailProps) {
  const { data: blog, isLoading, error } = useBlog(id)

  if (isLoading) {
    return <BlogDetailSkeleton />
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4 border rounded-lg bg-muted/20">
        <p className="text-destructive font-medium">Failed to load blog</p>
        <p className="text-sm text-muted-foreground">The blog could not be found or an error occurred</p>
        <Button onClick={onBack} variant="outline">
          Go Back
        </Button>
      </div>
    )
  }

  if (!blog) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4 border rounded-lg bg-muted/20">
        <p className="text-muted-foreground text-lg">Blog not found</p>
        <Button onClick={onBack} variant="outline">
          Go Back
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <Button onClick={onBack} variant="ghost" size="sm">
        ← Back to Blogs
      </Button>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold leading-tight">{blog.title}</CardTitle>
          <CardDescription className="text-base">by {blog.author}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-foreground whitespace-pre-wrap leading-relaxed max-w-none break-words">
            {blog.content}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

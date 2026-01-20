import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from './ui/card'
import { Button } from './ui/button'
import type { Blog } from '../api/blogs'

interface BlogCardProps {
  blog: Blog
  onView: (id: number) => void
}

export function BlogCard({ blog, onView }: BlogCardProps) {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="line-clamp-1">{blog.title}</CardTitle>
        <CardDescription>by {blog.author}</CardDescription>
      </CardHeader>
      <div className="flex-1 px-6">
        <p className="text-sm text-muted-foreground line-clamp-3">{blog.content}</p>
      </div>
      <CardFooter>
        <Button onClick={() => onView(blog.id)} variant="outline" className="w-full">
          Read More
        </Button>
      </CardFooter>
    </Card>
  )
}

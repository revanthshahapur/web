import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, User } from "lucide-react";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Importance of Holistic Education in Modern Times",
      excerpt: "Discover why holistic education is crucial for developing well-rounded individuals prepared for the challenges of the 21st century.",
      author: "Dr. Sharma",
      date: "November 15, 2025",
      category: "Education",
    },
    {
      id: 2,
      title: "Preparing Students for Competitive Exams",
      excerpt: "Strategies and approaches we use to ensure our students excel in competitive examinations while maintaining their overall development.",
      author: "Prof. Kumar",
      date: "November 10, 2025",
      category: "Academic Excellence",
    },
    {
      id: 3,
      title: "The Role of Sports in Character Building",
      excerpt: "How physical education and sports activities contribute to character development and life skills in students.",
      author: "Coach Reddy",
      date: "November 5, 2025",
      category: "Sports",
    },
    {
      id: 4,
      title: "Parent-Teacher Partnership: Key to Student Success",
      excerpt: "Understanding the importance of collaboration between parents and teachers in ensuring student success.",
      author: "Principal",
      date: "October 28, 2025",
      category: "Community",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Insights, news, and stories from our educational community
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="p-6 hover:shadow-lg transition-all border-2 hover:border-accent">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                    <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                  
                  <h2 className="text-2xl font-bold text-primary hover:text-accent transition-colors">
                    {post.title}
                  </h2>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <Button 
                    variant="outline" 
                    className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                  >
                    Read More
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;

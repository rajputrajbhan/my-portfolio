import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';

const Blog = () => {
  return (
    <section id="blog" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          Blog / Articles
        </h2>
        <Card className="max-w-2xl mx-auto border-border bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-center justify-center text-card-foreground">
              <BookOpen className="text-primary" size={32} />
              Coming Soon
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-muted-foreground text-lg">
              I'm working on creating valuable content about web development, React best practices, 
              and the latest tech trends. Check back soon for insightful articles and tutorials!
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Blog;
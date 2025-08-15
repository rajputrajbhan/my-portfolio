import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare } from 'lucide-react';

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          Testimonials
        </h2>
        <Card className="max-w-2xl mx-auto border-border bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-center justify-center text-card-foreground">
              <MessageSquare className="text-primary" size={32} />
              Client Feedback
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-muted-foreground text-lg">
              What clients say about my work will be showcased here. I'm currently building 
              relationships and delivering exceptional projects to earn testimonials from satisfied clients.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Testimonials;
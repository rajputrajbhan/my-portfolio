import React from 'react';
import { Button } from '@/components/ui/button';
import { portfolioData } from '@/data/portfolioData';

const Home = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center bg-gradient-hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <img
            src={portfolioData.profilePhoto}
            alt="Profile"
            className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto mb-6 shadow-lg border-4 border-primary/20"
          />
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            {portfolioData.name}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-4 max-w-3xl mx-auto">
            {portfolioData.role}
          </p>
          <p className="text-lg md:text-xl text-primary italic mb-8">
            {portfolioData.tagline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => scrollToSection('projects')}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3"
            >
              View My Work
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => scrollToSection('contact')}
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3"
            >
              Contact Me
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
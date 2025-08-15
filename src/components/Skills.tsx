import React from 'react';
import { Badge } from '@/components/ui/badge';
import { portfolioData } from '@/data/portfolioData';

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          Skills
        </h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">Technical Skills</h3>
            <div className="flex flex-wrap gap-3">
              {portfolioData.skills.technical.map((skill) => (
                <Badge 
                  key={skill} 
                  variant="secondary"
                  className="bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors px-4 py-2 text-sm font-medium"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">Soft Skills</h3>
            <div className="flex flex-wrap gap-3">
              {portfolioData.skills.soft.map((skill) => (
                <Badge 
                  key={skill} 
                  variant="secondary"
                  className="bg-secondary/20 text-secondary hover:bg-secondary hover:text-secondary-foreground transition-colors px-4 py-2 text-sm font-medium"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
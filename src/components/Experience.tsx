import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, Briefcase, Award } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          Experience & Education
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-card-foreground">
                <GraduationCap className="text-primary" size={24} />
                Education
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground font-medium">{portfolioData.education}</p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-card-foreground">
                <Briefcase className="text-primary" size={24} />
                Work Experience
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {portfolioData.experience.map((exp, index) => (
                  <li key={index} className="text-muted-foreground text-sm leading-relaxed">
                    {exp}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-card-foreground">
                <Award className="text-primary" size={24} />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {portfolioData.achievements.map((achievement, index) => (
                  <Link to={'https://learn.codehelp.in/share-certificate?serialno=PB70FHN5'}  key={index} className="text-primary text-sm leading-relaxed">
                    {achievement}
                  </Link>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;
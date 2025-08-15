import React from 'react';
import { portfolioData } from '@/data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            {portfolioData.bio.map((para, index) => (
              <p key={index} className="text-muted-foreground mb-6 text-lg leading-relaxed">
                {para}
              </p>
            ))}
            <div className="mt-8">
              <h3 className="text-2xl font-semibold text-foreground mb-4">Experience Summary</h3>
              <p className="text-muted-foreground text-lg">
                While I am a fresher in the professional industry, I have completed multiple personal and academic projects using React, Next.js, Node.js, and MongoDB. I have a solid foundation in the React ecosystem and a growing ability to create scalable, maintainable web applications.
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
            <img
              src={portfolioData.aboutPhoto}
              alt="About"
              className="w-80 h-80 rounded-lg shadow-lg object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
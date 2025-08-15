import React from 'react';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

const Footer = () => {
  return (
    <footer className="bg-muted py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6">
          <Button 
            variant="outline"
            className="flex items-center gap-2 mx-auto border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            onClick={() => window.open(portfolioData.resume, '_blank')}
          >
            <Download size={16} />
            Download Resume
          </Button>
        </div>
        <p className="text-muted-foreground">
          &copy; {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
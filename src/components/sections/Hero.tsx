
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';
import { Github, Linkedin, Mail, ChevronRight, Eye } from 'lucide-react';

const Hero = () => {
  const [views, setViews] = useState<number>(0);

  useEffect(() => {
    const storedViews = localStorage.getItem('portfolio_views');
    const currentViews = storedViews ? parseInt(storedViews) : 1240;
    const newViews = currentViews + 1;
    setViews(newViews);
    localStorage.setItem('portfolio_views', newViews.toString());
  }, []);

  const imagesArray = Array.isArray(PlaceHolderImages) ? PlaceHolderImages : [];
  const profileImg = imagesArray.find(img => img.id === 'profile-pic');

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 md:pt-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        <div className="space-y-6 md:space-y-8 animate-fade-in order-2 lg:order-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-wider mx-auto lg:mx-0">
            <Eye className="h-3 w-3" />
            {views.toLocaleString()} Impressions
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold leading-tight">
              I&apos;m <span className="text-accent">Avijnan Bardhan</span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-lg leading-relaxed mx-auto lg:mx-0">
              PGDM (FinTech) student with 3 years of experience in Salesforce CRM development, Veeva CRM implementation, and data-driven process automation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-4 items-center justify-center lg:justify-start">
            <Button asChild size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white px-8 h-12 rounded-full">
              <a href="#projects">
                Explore Projects <ChevronRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            
            <div className="flex items-center gap-4 px-2">
              <a href="https://github.com/avi4931" target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-accent transition-colors">
                <Github className="h-6 w-6" />
              </a>
              <a href="https://www.linkedin.com/in/avijnanbardhan/" target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-accent transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="mailto:ricavjason@gmail.com" className="p-2 text-muted-foreground hover:text-accent transition-colors">
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end animate-fade-in [animation-delay:200ms] order-1 lg:order-2">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
            <div className="absolute inset-0 bg-primary/20 rounded-3xl rotate-6 -z-10"></div>
            <div className="absolute inset-0 border-2 border-accent rounded-3xl -rotate-3 -z-10"></div>
            <div className="w-full h-full rounded-3xl overflow-hidden border-4 border-white/5">
              <Image
                src={profileImg?.imageUrl || 'https://picsum.photos/seed/profolio-user/600/600'}
                alt="Avijnan Bardhan"
                width={600}
                height={600}
                className="object-cover w-full h-full"
                data-ai-hint={profileImg?.imageHint || "professional developer"}
              />
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-6 h-10 border-2 border-muted rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-accent rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

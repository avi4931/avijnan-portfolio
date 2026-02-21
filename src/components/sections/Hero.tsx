import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';
import { Github, Linkedin, Mail, ChevronRight, FileText } from 'lucide-react';

const Hero = () => {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile-pic');

  return (
    <section className="relative min-h-screen flex items-center pt-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight">
              I&apos;m <span className="text-glow">Avijnan Bardhan</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-lg leading-relaxed">
              PGDM (FinTech) student with 3 years of experience in Salesforce CRM development, Veeva CRM implementation, and data-driven process automation. Transitioning into FinTech with a focus on digital finance and financial systems.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 items-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 h-12 rounded-full">
              <a href="#projects">
                Explore Projects <ChevronRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            
            <Button asChild variant="outline" size="lg" className="border-accent text-accent hover:bg-accent hover:text-white px-8 h-12 rounded-full">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <FileText className="mr-2 h-4 w-4" /> Download CV
              </a>
            </Button>

            <div className="flex items-center gap-4 px-2">
              <a href="#" className="p-2 text-muted-foreground hover:text-accent transition-colors">
                <Github className="h-6 w-6" />
              </a>
              <a href="#" className="p-2 text-muted-foreground hover:text-accent transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="#" className="p-2 text-muted-foreground hover:text-accent transition-colors">
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end animate-fade-in [animation-delay:200ms]">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-primary/20 rounded-3xl rotate-6 -z-10"></div>
            <div className="absolute inset-0 border-2 border-accent rounded-3xl -rotate-3 -z-10"></div>
            <div className="w-full h-full rounded-3xl overflow-hidden border-4 border-white/5">
              <Image
                src={profileImg?.imageUrl || ''}
                alt="Avijnan Bardhan"
                width={600}
                height={600}
                className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
                data-ai-hint={profileImg?.imageHint}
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

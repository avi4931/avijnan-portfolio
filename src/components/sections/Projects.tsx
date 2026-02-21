import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  // Safe fallback for PlaceHolderImages to prevent TypeError if the import is undefined during initialization
  const images = PlaceHolderImages || [];

  const projects = [
    {
      id: 'project-1',
      title: 'NexTrade Dashboard',
      description: 'A comprehensive analytics platform for real-time market trading data.',
      tags: ['React', 'D3.js', 'Socket.io'],
      image: images.find(img => img.id === 'project-1'),
    },
    {
      id: 'project-2',
      title: 'Aura Social App',
      description: 'A privacy-first social media application built with end-to-end encryption.',
      tags: ['React Native', 'Firebase', 'WebRTC'],
      image: images.find(img => img.id === 'project-2'),
    },
    {
      id: 'project-3',
      title: 'Visionary UI',
      description: 'Open-source design system and component library for modern web apps.',
      tags: ['TypeScript', 'Storybook', 'Vite'],
      image: images.find(img => img.id === 'project-3'),
    },
  ];

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-headline font-bold">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A selection of my recent work exploring the intersection of design and technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card key={project.id} className="group overflow-hidden bg-card/40 border-white/5 hover:border-accent/50 transition-all duration-300 flex flex-col h-full">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image?.imageUrl || 'https://picsum.photos/seed/project/800/600'}
                  alt={project.title}
                  width={800}
                  height={600}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  data-ai-hint={project.image?.imageHint || "dashboard ui"}
                />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <Button size="icon" variant="secondary" className="rounded-full">
                    <Github className="h-5 w-5" />
                  </Button>
                  <Button size="icon" variant="secondary" className="rounded-full">
                    <ExternalLink className="h-5 w-5" />
                  </Button>
                </div>
              </div>
              <CardHeader>
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase font-bold tracking-widest text-accent">
                      {tag}
                    </span>
                  ))}
                </div>
                <CardTitle className="text-xl group-hover:text-accent transition-colors">
                  {project.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground line-clamp-3">
                  {project.description}
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="link" className="p-0 text-accent font-semibold group-hover:underline">
                  Case Study <ExternalLink className="ml-1 h-3 w-3" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

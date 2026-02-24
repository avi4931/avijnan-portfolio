
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen } from 'lucide-react';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

export default function PublicationsPage() {
  const images = Array.isArray(PlaceHolderImages) ? PlaceHolderImages : [];
  const researchImg = images.find(img => img.id === 'research-paper');

  const publications = [
    {
      title: "Study of Automatic Solar Power based Micro-irrigation System",
      publisher: "Springer",
      date: "August 2021",
      description: "This improve farmers' agricultural production methodology, so that maximum yield is achieved without much difficulty.",
      link: "https://link.springer.com/chapter/10.1007/978-981-16-9154-6_64",
      image: researchImg?.imageUrl || '/Research Paper.jpg'
    }
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto py-32 px-6">
        <div className="flex items-center gap-4 mb-12">
          <BookOpen className="h-10 w-10 text-accent" />
          <h1 className="text-4xl md:text-6xl font-headline font-bold">Publications</h1>
        </div>
        
        <div className="grid grid-cols-1 gap-12">
          {publications.map((pub, index) => (
            <Card key={index} className="glass-morphism border-white/10 overflow-hidden rounded-3xl group hover:border-accent/50 transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-4 relative h-64 lg:h-auto overflow-hidden">
                  <Image
                    src={pub.image}
                    alt={pub.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    data-ai-hint="research paper"
                  />
                </div>
                <div className="lg:col-span-8 flex flex-col">
                  <CardHeader className="pt-8 px-8 md:px-12">
                    <CardTitle className="text-2xl md:text-3xl font-bold font-headline group-hover:text-accent transition-colors">
                      {pub.title}
                    </CardTitle>
                    <p className="text-muted-foreground text-sm font-medium mt-2">
                      {pub.publisher} • {pub.date}
                    </p>
                  </CardHeader>
                  <CardContent className="px-8 md:px-12 pb-6 flex-grow">
                    <p className="text-muted-foreground text-lg leading-relaxed italic">
                      &ldquo;{pub.description}&rdquo;
                    </p>
                  </CardContent>
                  <CardFooter className="px-8 md:px-12 pb-10">
                    <Button asChild variant="link" className="p-0 text-accent font-semibold flex items-center gap-2 hover:no-underline group/link">
                      <a href={pub.link} target="_blank" rel="noopener noreferrer">
                        Read Publication 
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                      </a>
                    </Button>
                  </CardFooter>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}

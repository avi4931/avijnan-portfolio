
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen } from 'lucide-react';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

export default function PublicationsPage() {
  const images = Array.isArray(PlaceHolderImages) ? PlaceHolderImages : [];
  const researchImg1 = images.find(img => img.id === 'research-paper');

  const publications = [
    {
      title: "Application of a Hesitant Fuzzy Programming Technique",
      publisher: "Springer",
      date: "March 2019",
      description: "An in-depth look at creating intuitive and engaging user interfaces with modern design principles.",
      link: null,
      image: null
    },
    {
      title: "Study of Automatic Solar Power based Micro-irrigation System",
      publisher: "Springer",
      date: "August 2021",
      description: "This improve farmers' agricultural production methodology, so that maximum yield is achieved without much difficulty.",
      link: "https://link.springer.com/chapter/10.1007/978-981-16-9154-6_64",
      image: researchImg1?.imageUrl || '/Research Paper.jpg'
    }
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto py-24 md:py-32 px-6">
        <div className="flex items-center gap-4 mb-10 md:mb-12">
          <BookOpen className="h-8 w-8 md:h-10 md:w-10 text-accent" />
          <h1 className="text-3xl md:text-6xl font-headline font-bold">Publications</h1>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Left Column: Publication Cards */}
          <div className="lg:col-span-8 space-y-8 md:space-y-12">
            {publications.map((pub, index) => (
              <Card key={index} className="glass-morphism border-white/10 overflow-hidden rounded-3xl group hover:border-accent/50 transition-all duration-500 shadow-2xl shadow-black/50 hover:shadow-[0_0_50px_rgba(0,188,212,0.2)]">
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  {pub.image && (
                    <div className="sm:col-span-4 relative h-48 sm:h-auto overflow-hidden">
                      <Image
                        src={pub.image}
                        alt={pub.title}
                        fill
                        className="object-cover"
                        data-ai-hint="research paper"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-background/20 to-transparent pointer-events-none" />
                    </div>
                  )}
                  <div className={`${pub.image ? 'sm:col-span-8' : 'sm:col-span-12'} flex flex-col relative`}>
                    <div className="absolute -top-12 -right-12 sm:-top-24 sm:-right-24 w-32 h-32 sm:w-48 sm:h-48 bg-accent/10 blur-[60px] sm:blur-[80px] rounded-full pointer-events-none group-hover:bg-accent/20 transition-colors duration-500" />
                    
                    <CardHeader className="pt-6 sm:pt-8 px-6 sm:px-10 md:px-12 relative z-10">
                      <CardTitle className="text-xl md:text-3xl font-bold font-headline group-hover:text-accent transition-colors duration-300">
                        {pub.title}
                      </CardTitle>
                      <p className="text-muted-foreground text-xs md:text-sm font-medium mt-2 flex items-center flex-wrap gap-2">
                        <span className="text-accent">{pub.publisher}</span> 
                        <span className="hidden sm:inline w-1 h-1 rounded-full bg-border" /> 
                        <span>{pub.date}</span>
                      </p>
                    </CardHeader>
                    <CardContent className="px-6 sm:px-10 md:px-12 pb-6 flex-grow relative z-10">
                      <p className="text-muted-foreground text-base md:text-lg leading-relaxed italic border-l-2 border-accent/20 pl-4 md:pl-6 py-2">
                        &ldquo;{pub.description}&rdquo;
                      </p>
                    </CardContent>
                    {pub.link && (
                      <CardFooter className="px-6 sm:px-10 md:px-12 pb-8 sm:pb-10 relative z-10">
                        <Button asChild variant="link" className="p-0 text-accent font-semibold flex items-center gap-2 hover:no-underline group/link">
                          <a href={pub.link} target="_blank" rel="noopener noreferrer">
                            Read Publication 
                            <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-2" />
                          </a>
                        </Button>
                      </CardFooter>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Right Column: Visual Element - Hidden on mobile or moved */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 mt-8 lg:mt-0">
            <div className="relative group max-w-sm mx-auto lg:max-w-none">
              <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full scale-75 group-hover:scale-100 transition-transform duration-700"></div>
              <div className="relative aspect-[4/5] sm:aspect-[3/4] rounded-3xl overflow-hidden glass-morphism p-2 sm:p-3 shadow-2xl border-white/10">
                <Image 
                  src="/INv.webp" 
                  alt="Innovation Visual" 
                  fill
                  className="rounded-2xl transition-all duration-500 object-cover"
                  data-ai-hint="innovation abstract"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}

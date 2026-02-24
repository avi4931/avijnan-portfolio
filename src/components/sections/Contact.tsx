
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

const Contact = () => {
  const notebookImg = PlaceHolderImages.find(img => img.id === 'notebook-mockup');

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden bg-background">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Top Section: Notebook Content Overlay */}
        <div className="relative w-full max-w-5xl mx-auto aspect-[3/2] rounded-3xl overflow-hidden shadow-2xl border border-border/50">
          <Image
            src={notebookImg?.imageUrl || 'https://picsum.photos/seed/notebook/1200/800'}
            alt="Contact Mockup"
            fill
            className="object-cover opacity-90"
            data-ai-hint="notebook mockup"
          />
          
          {/* Overlay Content focused on the "right page" of the notebook */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-2 w-full h-full">
              {/* Left Page (Visual/Blank) */}
              <div className="hidden md:flex items-center justify-center p-12">
                <div className="rotate-[-2deg] opacity-80">
                  <Image 
                    src="/ThankYou.gif" 
                    alt="Thank You" 
                    width={200} 
                    height={200} 
                    unoptimized 
                    className="rounded-lg shadow-lg grayscale"
                  />
                </div>
              </div>

              {/* Right Page (Contact Info) */}
              <div className="col-span-2 md:col-span-1 flex flex-col justify-center p-8 md:p-12 lg:p-20 space-y-6 md:space-y-8 bg-white/10 md:bg-transparent backdrop-blur-sm md:backdrop-blur-0">
                <div className="space-y-2">
                  <h2 className="text-3xl md:text-5xl font-headline font-bold text-foreground md:text-black/80 dark:md:text-white/80">Let&apos;s Connect</h2>
                  <p className="text-muted-foreground md:text-black/60 dark:md:text-white/60 text-sm md:text-base font-medium max-w-xs">
                    I&apos;m always open to discussing new opportunities or creative collaborations.
                  </p>
                </div>

                <div className="space-y-4 md:space-y-6">
                  <ContactInfoItem 
                    icon={<Mail className="h-4 w-4" />} 
                    label="Email" 
                    value="ricavjason@gmail.com" 
                    variant="notebook"
                  />
                  <ContactInfoItem 
                    icon={<MapPin className="h-4 w-4" />} 
                    label="Location" 
                    value="Bengaluru, Karnataka" 
                    variant="notebook"
                  />
                  <ContactInfoItem 
                    icon={<Phone className="h-4 w-4" />} 
                    label="Phone" 
                    value="+91 8240219711" 
                    variant="notebook"
                  />
                </div>

                <div className="space-y-3">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground md:text-black/40 dark:md:text-white/40">Follow Me</h4>
                  <div className="flex gap-3">
                    <SocialIcon href="https://github.com/avi4931" icon={<Github className="h-4 w-4" />} />
                    <SocialIcon href="https://www.linkedin.com/in/avijnanbardhan/" icon={<Linkedin className="h-4 w-4" />} />
                    <SocialIcon href="#" icon={<Twitter className="h-4 w-4" />} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Contact Form */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-morphism p-8 md:p-12 rounded-3xl space-y-8">
            <div className="text-center space-y-2 mb-4">
              <h3 className="text-2xl font-headline font-bold">Send a Message</h3>
              <p className="text-muted-foreground">I&apos;ll get back to you as soon as possible.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <Input placeholder="Avijnan Bardhan" className="bg-white/5 border-white/10 focus:border-accent/50" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input placeholder="ricavjason@gmail.com" className="bg-white/5 border-white/10 focus:border-accent/50" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <Input placeholder="Project Inquiry" className="bg-white/5 border-white/10 focus:border-accent/50" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <Textarea placeholder="Tell me more about your project..." className="min-h-[150px] bg-white/5 border-white/10 focus:border-accent/50" />
            </div>
            <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-12 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99]">
              Send Message
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactInfoItem = ({ icon, label, value, variant }: { icon: React.ReactNode; label: string; value: string; variant?: 'notebook' }) => (
  <div className="flex items-center gap-3 group">
    <div className={`p-2 rounded-lg transition-all duration-300 ${
      variant === 'notebook' 
        ? 'bg-black/5 md:bg-black/10 dark:md:bg-white/10 text-accent' 
        : 'bg-secondary text-accent'
    }`}>
      {icon}
    </div>
    <div>
      <p className={`text-[10px] font-bold uppercase tracking-wider ${
        variant === 'notebook' ? 'text-black/40 dark:md:text-white/40' : 'text-muted-foreground'
      }`}>{label}</p>
      <p className={`text-sm md:text-base font-semibold ${
        variant === 'notebook' ? 'text-black/80 dark:md:text-white/80' : 'text-foreground'
      }`}>{value}</p>
    </div>
  </div>
);

const SocialIcon = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-black/5 md:bg-black/10 dark:md:bg-white/10 hover:bg-accent hover:text-white rounded-full transition-all duration-300 text-muted-foreground md:text-black/60 dark:md:text-white/60 shadow-sm">
    {icon}
  </a>
);

export default Contact;

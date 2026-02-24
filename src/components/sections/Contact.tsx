
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';
import Image from 'next/image';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden bg-background">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-headline font-bold">Let&apos;s Connect</h2>
              <p className="text-muted-foreground text-lg max-w-md">
                I&apos;m always open to discussing new opportunities, creative collaborations, or hearing your feedback.
              </p>
            </div>

            <div className="space-y-6">
              <ContactInfoItem 
                icon={<Mail className="h-5 w-5" />} 
                label="Email" 
                value="ricavjason@gmail.com" 
              />
              <ContactInfoItem 
                icon={<MapPin className="h-5 w-5" />} 
                label="Location" 
                value="Bengaluru, Karnataka" 
              />
              <ContactInfoItem 
                icon={<Phone className="h-5 w-5" />} 
                label="Phone" 
                value="+91 8240219711" 
              />
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Follow Me</h4>
              <div className="flex gap-4">
                <SocialIcon href="https://github.com/avi4931" icon={<Github className="h-5 w-5" />} />
                <SocialIcon href="https://www.linkedin.com/in/avijnanbardhan/" icon={<Linkedin className="h-5 w-5" />} />
                <SocialIcon href="#" icon={<Twitter className="h-5 w-5" />} />
              </div>
            </div>

            <div className="pt-8">
              <div className="relative w-48 h-48 rounded-2xl overflow-hidden glass-morphism p-2 shadow-xl">
                <Image 
                  src="/ThankYou.gif" 
                  alt="Thank You" 
                  width={200} 
                  height={200} 
                  unoptimized 
                  className="rounded-xl grayscale hover:grayscale-0 transition-all duration-500 w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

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

const ContactInfoItem = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="flex items-center gap-4 group">
    <div className="p-3 rounded-xl bg-secondary/50 group-hover:bg-accent transition-colors duration-300 text-accent group-hover:text-white">
      {icon}
    </div>
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold text-foreground">{value}</p>
    </div>
  </div>
);

const SocialIcon = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    className="p-3 bg-secondary/50 hover:bg-accent hover:text-white rounded-full transition-all duration-300 text-muted-foreground shadow-sm"
  >
    {icon}
  </a>
);

export default Contact;

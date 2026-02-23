
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';
import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';

const Contact = () => {
  const images = Array.isArray(PlaceHolderImages) ? PlaceHolderImages : [];
  const contactImg = images.find(img => img.id === 'contact-illustration');

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Top Section: Info and Illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-headline font-bold">Let&apos;s Connect</h2>
              <p className="text-muted-foreground text-lg max-w-md">
                Have a project in mind or just want to say hi? I&apos;m always open to discussing new opportunities.
              </p>
            </div>

            <div className="space-y-6">
              <ContactInfoItem icon={<Mail className="h-5 w-5" />} label="Email" value="ricavjason@gmail.com" />
              <ContactInfoItem icon={<MapPin className="h-5 w-5" />} label="Location" value="Bengaluru, Karnataka" />
              <ContactInfoItem icon={<Phone className="h-5 w-5" />} label="Phone" value="+91 8240219711" />
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Follow Me</h4>
              <div className="flex gap-4">
                <SocialIcon href="https://github.com/avi4931" icon={<Github />} />
                <SocialIcon href="https://www.linkedin.com/in/avijnanbardhan/" icon={<Linkedin />} />
                <SocialIcon href="#" icon={<Twitter />} />
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-accent/20 rounded-3xl blur-2xl group-hover:bg-accent/30 transition-all -z-10"></div>
            <div className="relative aspect-square md:aspect-video lg:aspect-square w-full max-w-lg mx-auto overflow-hidden rounded-3xl border border-white/10 glass-morphism">
              <Image
                src={contactImg?.imageUrl || 'https://picsum.photos/seed/contact/800/800'}
                alt="Contact Illustration"
                width={800}
                height={800}
                className="object-cover w-full h-full opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                data-ai-hint="business communication"
              />
            </div>
          </div>
        </div>

        {/* Bottom Section: Contact Form */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-morphism p-8 md:p-12 rounded-3xl space-y-8">
            <div className="text-center space-y-2 mb-4">
              <h3 className="text-2xl font-headline font-bold">Send a Message</h3>
              <p className="text-muted-foreground">I'll get back to you as soon as possible.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <Input placeholder="Avijnan Bardhan" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input placeholder="ricavjason@gmail.com" className="bg-white/5 border-white/10" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <Input placeholder="Project Inquiry" className="bg-white/5 border-white/10" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <Textarea placeholder="Tell me more about your project..." className="min-h-[150px] bg-white/5 border-white/10" />
            </div>
            <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-12 rounded-xl">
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
    <div className="p-3 bg-secondary rounded-xl text-accent group-hover:bg-accent group-hover:text-white transition-all">
      {icon}
    </div>
    <div>
      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{label}</p>
      <p className="text-lg font-medium">{value}</p>
    </div>
  </div>
);

const SocialIcon = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 hover:bg-accent hover:text-white rounded-full transition-all text-muted-foreground">
    {icon}
  </a>
);

export default Contact;

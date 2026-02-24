
import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';
import Image from 'next/image';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden bg-background">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center space-y-16">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-headline font-bold">Let&apos;s Connect</h2>
            <p className="text-muted-foreground text-lg">
              I&apos;m always open to discussing new opportunities, creative collaborations, or hearing your feedback.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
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

          <div className="space-y-6 flex flex-col items-center">
            <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Follow Me</h4>
            <div className="flex gap-6">
              <SocialIcon href="https://github.com/avi4931" icon={<Github className="h-6 w-6" />} />
              <SocialIcon href="https://www.linkedin.com/in/avijnanbardhan/" icon={<Linkedin className="h-6 w-6" />} />
              <SocialIcon href="#" icon={<Twitter className="h-6 w-6" />} />
            </div>
          </div>

          <div className="pt-8">
            <div className="relative w-48 h-48 rounded-2xl overflow-hidden glass-morphism p-2 shadow-2xl">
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
      </div>
    </section>
  );
};

const ContactInfoItem = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="flex flex-col items-center gap-4 group glass-morphism p-6 rounded-3xl transition-all duration-300 hover:border-accent/50">
    <div className="p-4 rounded-2xl bg-secondary/50 group-hover:bg-accent transition-colors duration-300 text-accent group-hover:text-white">
      {icon}
    </div>
    <div className="space-y-1">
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
    className="p-4 bg-secondary/50 hover:bg-accent hover:text-white rounded-full transition-all duration-300 text-muted-foreground shadow-lg hover:shadow-accent/20"
  >
    {icon}
  </a>
);

export default Contact;

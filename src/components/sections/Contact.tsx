
import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';
import Image from 'next/image';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden bg-background border-t border-border/5">
      {/* Spaceship Vector Animations using ship.jpg */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute left-[10%] bottom-[-10%] animate-rocket">
          <Image 
            src="/ship.jpg" 
            alt="Ship Animation" 
            width={40} 
            height={40} 
            className="opacity-30"
          />
        </div>
        <div className="absolute left-[40%] bottom-[-10%] animate-rocket [animation-delay:4s] [animation-duration:15s]">
          <Image 
            src="/ship.jpg" 
            alt="Ship Animation" 
            width={60} 
            height={60} 
            className="opacity-20"
          />
        </div>
        <div className="absolute left-[70%] bottom-[-10%] animate-rocket [animation-delay:7s] [animation-duration:10s]">
          <Image 
            src="/ship.jpg" 
            alt="Ship Animation" 
            width={50} 
            height={50} 
            className="opacity-40"
          />
        </div>
        <div className="absolute left-[90%] bottom-[-10%] animate-rocket [animation-delay:2s] [animation-duration:18s]">
          <Image 
            src="/ship.jpg" 
            alt="Ship Animation" 
            width={30} 
            height={30} 
            className="opacity-30"
          />
        </div>
      </div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Content & Info */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-headline font-bold">Let&apos;s Connect</h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                I&apos;m always open to discussing new opportunities, creative collaborations, or hearing your feedback.
              </p>
            </div>

            <div className="flex flex-col gap-6 w-full max-w-md">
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
              <div className="flex flex-col justify-center items-start gap-4 p-6 rounded-3xl glass-morphism border-white/10">
                <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Social Profiles</h4>
                <div className="flex gap-4">
                  <SocialIcon href="https://github.com/avi4931" icon={<Github className="h-5 w-5" />} />
                  <SocialIcon href="https://www.linkedin.com/in/avijnanbardhan/" icon={<Linkedin className="h-5 w-5" />} />
                  <SocialIcon href="#" icon={<Twitter className="h-5 w-5" />} />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group w-full max-w-md lg:max-w-full">
              <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full scale-75 group-hover:scale-100 transition-transform duration-700"></div>
              
              <div className="relative aspect-square rounded-3xl overflow-hidden glass-morphism p-3 shadow-2xl border-white/10">
                <Image 
                  src="/ThankYou.gif" 
                  alt="Thank You" 
                  width={600} 
                  height={600} 
                  unoptimized 
                  className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactInfoItem = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="flex items-center gap-6 group glass-morphism p-5 rounded-3xl transition-all duration-300 hover:border-accent/50 hover:bg-white/5 w-full">
    <div className="shrink-0 w-12 h-12 flex items-center justify-center rounded-2xl bg-secondary/50 group-hover:bg-accent transition-colors duration-300 text-accent group-hover:text-white">
      {icon}
    </div>
    <div className="space-y-0.5">
      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="text-base font-semibold text-foreground">{value}</p>
    </div>
  </div>
);

const SocialIcon = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    className="w-11 h-11 flex items-center justify-center bg-secondary/50 hover:bg-accent hover:text-white rounded-2xl transition-all duration-300 text-muted-foreground shadow-lg hover:shadow-accent/20"
  >
    {icon}
  </a>
);

export default Contact;

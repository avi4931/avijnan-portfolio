
import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';
import Image from 'next/image';

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-24 px-6 relative overflow-hidden bg-background border-t border-border/5">
      <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">
          {/* Left Column: Content & Info */}
          <div className="lg:col-span-7 space-y-10 md:space-y-12">
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="text-3xl md:text-5xl font-headline font-bold">Let&apos;s Connect</h2>
              <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto lg:mx-0">
                I&apos;m always open to discussing new opportunities, creative collaborations, or hearing your feedback.
              </p>
            </div>

            <div className="flex flex-col gap-4 md:gap-6 w-full max-w-md mx-auto lg:mx-0">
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
              <div className="flex flex-col justify-center items-center lg:items-start gap-4 p-5 md:p-6 rounded-3xl glass-morphism border-white/10">
                <h4 className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-muted-foreground">Social Profiles</h4>
                <div className="flex gap-4">
                  <SocialIcon href="https://github.com/avi4931" icon={<Github className="h-5 w-5" />} />
                  <SocialIcon href="https://www.linkedin.com/in/avijnanbardhan/" icon={<Linkedin className="h-5 w-5" />} />
                  <SocialIcon href="#" icon={<Twitter className="h-5 w-5" />} />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group w-full max-w-sm lg:max-w-full">
              <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full scale-75 group-hover:scale-100 transition-transform duration-700"></div>
              
              <div className="relative aspect-square rounded-3xl overflow-hidden glass-morphism p-2 sm:p-3 shadow-2xl border-white/10">
                <Image 
                  src="/ThankYou.gif" 
                  alt="Thank You" 
                  width={600} 
                  height={600} 
                  unoptimized 
                  className="rounded-2xl w-full h-full object-cover"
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
  <div className="flex items-center gap-4 md:gap-6 group glass-morphism p-4 md:p-5 rounded-3xl transition-all duration-300 hover:border-accent/50 hover:bg-white/5 w-full">
    <div className="shrink-0 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-2xl bg-secondary/50 group-hover:bg-accent transition-colors duration-300 text-accent group-hover:text-white">
      {icon}
    </div>
    <div className="space-y-0.5 overflow-hidden">
      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="text-sm md:text-base font-semibold text-foreground truncate">{value}</p>
    </div>
  </div>
);

const SocialIcon = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    className="w-10 h-10 md:w-11 md:h-11 flex items-center justify-center bg-secondary/50 hover:bg-accent hover:text-white rounded-2xl transition-all duration-300 text-muted-foreground shadow-lg hover:shadow-accent/20"
  >
    {icon}
  </a>
);

export default Contact;

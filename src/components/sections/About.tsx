import { Badge } from '@/components/ui/badge';
import { Plus, Minus, X, Percent, Divide, Equal, Infinity, DollarSign } from 'lucide-react';

const About = () => {
  const skills = [
    'Salesforce CRM', 'Veeva CRM', 'Apex', 'LWC',
    'FinTech', 'Data Analytics', 'Process Automation',
    'TypeScript', 'React.js', 'Next.js', 'SQL'
  ];

  return (
    <section id="about" className="py-24 px-6 bg-black/5 dark:bg-black/20 relative overflow-hidden">
      {/* Decorative Vector Falling Animations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[5%] animate-fall drop-shadow-[0_0_15px_rgba(0,188,212,0.6)]">
          <Plus className="h-10 w-10 text-accent opacity-60" />
        </div>
        <div className="absolute top-[-15%] left-[15%] animate-fall [animation-delay:2s] [animation-duration:12s] drop-shadow-[0_0_15px_rgba(63,81,181,0.6)]">
          <Minus className="h-12 w-12 text-primary opacity-50" />
        </div>
        <div className="absolute top-[-10%] left-[30%] animate-fall [animation-delay:4s] [animation-duration:15s] drop-shadow-[0_0_15px_rgba(0,188,212,0.6)]">
          <X className="h-8 w-8 text-accent opacity-40" />
        </div>
        <div className="absolute top-[-20%] left-[45%] animate-fall [animation-delay:1s] [animation-duration:11s] drop-shadow-[0_0_15px_rgba(63,81,181,0.6)]">
          <Percent className="h-14 w-14 text-primary opacity-60" />
        </div>
        <div className="absolute top-[-10%] left-[60%] animate-fall [animation-delay:6s] [animation-duration:14s] drop-shadow-[0_0_15px_rgba(0,188,212,0.6)]">
          <Divide className="h-10 w-10 text-accent opacity-50" />
        </div>
        <div className="absolute top-[-15%] left-[75%] animate-fall [animation-delay:3s] [animation-duration:13s] drop-shadow-[0_0_15px_rgba(63,81,181,0.6)]">
          <Equal className="h-12 w-12 text-primary opacity-40" />
        </div>
        <div className="absolute top-[-10%] left-[85%] animate-fall [animation-delay:7s] [animation-duration:16s] drop-shadow-[0_0_15px_rgba(0,188,212,0.6)]">
          <Infinity className="h-10 w-10 text-accent opacity-60" />
        </div>
        <div className="absolute top-[-5%] left-[92%] animate-fall [animation-delay:5s] [animation-duration:10s] drop-shadow-[0_0_15px_rgba(63,81,181,0.6)]">
          <DollarSign className="h-12 w-12 text-primary opacity-50" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">
              Driven by <span className="text-accent text-glow">Innovation</span> & Strategy
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                I am a results-driven CRM professional with hands-on experience in Salesforce CRM and Veeva development. I specialize in designing, customizing, and deploying scalable CRM solutions that align technology with business goals.
              </p>
              <p>
                Currently pursuing PGDM in FinTech, I am focused on bridging the gap between advanced CRM systems and modern financial technologies. My approach focuses on building efficient, reliable systems that improve operations and strategic productivity.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6">
              <h3 className="text-xl font-headline font-semibold uppercase tracking-wider text-muted-foreground">
                Technical Toolkit
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="px-4 py-1.5 text-sm bg-secondary/50 hover:bg-primary transition-colors cursor-default">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-headline font-semibold uppercase tracking-wider text-muted-foreground">
                Core Experience
              </h3>
              <div className="space-y-6">
                <ExperienceItem
                  role="CRM Developer & Implementation Specialist"
                  company="Professional Experience"
                  period="3 Years"
                />
                <ExperienceItem
                  role="PGDM (FinTech)"
                  company="Higher Education"
                  period="Present"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ExperienceItem = ({ role, company, period }: { role: string; company: string; period: string }) => (
  <div className="relative pl-8 border-l-2 border-white/10 group">
    <div className="absolute left-[-9px] top-1.5 w-4 h-4 rounded-full bg-secondary group-hover:bg-accent transition-colors shadow-[0_0_8px_rgba(0,188,212,0.3)]"></div>
    <div className="space-y-1">
      <h4 className="text-xl font-semibold text-foreground">{role}</h4>
      <div className="flex justify-between items-center text-sm">
        <span className="text-accent font-medium">{company}</span>
        <span className="text-muted-foreground">{period}</span>
      </div>
    </div>
  </div>
);

export default About;

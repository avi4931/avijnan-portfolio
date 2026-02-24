import { Badge } from '@/components/ui/badge';
import { Plus, Minus, X, Percent } from 'lucide-react';

const About = () => {
  const skills = [
    'Salesforce CRM', 'Veeva CRM', 'Apex', 'LWC',
    'FinTech', 'Data Analytics', 'Process Automation',
    'TypeScript', 'React.js', 'Next.js', 'SQL'
  ];

  return (
    <section id="about" className="py-24 px-6 bg-black/5 dark:bg-black/20 relative overflow-hidden">
      {/* Decorative Vector Animations */}
      <div className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-60">
        <div className="absolute top-10 left-10 animate-float drop-shadow-[0_0_15px_rgba(0,188,212,0.4)]">
          <Plus className="h-12 w-12 text-accent" />
        </div>
        <div className="absolute bottom-20 left-1/4 animate-float [animation-delay:1s] drop-shadow-[0_0_15px_rgba(63,81,181,0.4)]">
          <Minus className="h-16 w-16 text-primary" />
        </div>
        <div className="absolute top-1/2 right-10 animate-float [animation-delay:2s] drop-shadow-[0_0_15px_rgba(0,188,212,0.4)]">
          <X className="h-14 w-14 text-accent" />
        </div>
        <div className="absolute top-20 right-1/4 animate-float [animation-delay:1.5s] drop-shadow-[0_0_15px_rgba(63,81,181,0.4)]">
          <Percent className="h-10 w-10 text-primary" />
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

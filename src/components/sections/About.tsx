import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const skills = [
    'React.js', 'Next.js', 'TypeScript', 'Tailwind CSS',
    'Node.js', 'PostgreSQL', 'Figma', 'GraphQL',
    'Three.js', 'System Design', 'Cloud Computing'
  ];

  return (
    <section id="about" className="py-24 px-6 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">
              Driven by <span className="text-accent">Curiosity</span> & Innovation
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
              I am a results-driven CRM professional with hands-on experience in Salesforce CRM and Veeva development. I specialize in designing, customizing, and deploying scalable CRM solutions that align technology with business goals. My expertise includes Apex development, Lightning components, workflow automation, data modeling, system integrations, and performance optimization.
              In my role, I have translated complex business requirements into practical technical solutions, ensuring seamless implementation and strong user adoption. I have worked extensively on configuring and enhancing Veeva CRM solutions, supporting structured workflows and compliance-driven processes. My approach focuses on building efficient, reliable systems that improve sales operations, customer engagement, and overall productivity.
              </p>
              <p>
              I value structured problem-solving, system resilience, and continuous improvement. By combining technical depth with business understanding, I strive to deliver CRM solutions that are not only technically sound but also strategically impactful and scalable for long-term growth.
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
                  role="Senior Full-Stack Developer"
                  company="TechVanguard Solutions"
                  period="2022 - Present"
                />
                <ExperienceItem
                  role="Frontend Engineer"
                  company="CreativePixel Agency"
                  period="2020 - 2022"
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
    <div className="absolute left-[-9px] top-1.5 w-4 h-4 rounded-full bg-secondary group-hover:bg-accent transition-colors"></div>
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
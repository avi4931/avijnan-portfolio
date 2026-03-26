
import { Briefcase, MapPin, Calendar } from 'lucide-react';

const WorkExperience = () => {
  const experiences = [
    {
      title: "Associate",
      company: "Cognizant Technology Solutions",
      period: "10/2023 – 07/2024",
      location: "Kolkata, India",
      tasks: [
        "Experienced in Providing functional support service and support to business and also worked on org setup and refresh activities.",
        "Experienced in multi-country end to end implementation of Veeva CRM.",
        "Ability to understand complex business processes and exposed to problem solving and trouble shooting.",
        "A strategic thinker with proven ability to deliver innovative and effective automations that impact positively on business."
      ]
    },
    {
      title: "Programmer Analyst",
      company: "Cognizant Technology Solutions",
      period: "07/2021 - 07/2023",
      location: "Bangalore, India",
      tasks: [
        "2x Certified salesforce developer with 2+ years of IT experience in Pharma domain.",
        "Worked on Metric Configuration and Data load activity by loading Users, Territory, Products, Permission Set and Accounts for Life Science Company and helped in Org Refresh activity.",
        "Proficiency in Administration tasks like Setup Roles & Profiles, Validation Rules, Salesforce User Setup, Reports & Dashboards.",
        "Worked for Veeva CRM rollout in setting up training org for commercial & medical team."
      ]
    }
  ];

  return (
    <section id="work-experience" className="py-24 px-6 border-t border-border/5">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-headline font-bold mb-10 md:mb-16 flex items-center gap-4">
          <Briefcase className="h-8 w-8 md:h-12 md:w-12 text-accent" />
          Work Experience
        </h2>

        <div className="space-y-8 md:space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="glass-morphism p-6 md:p-12 rounded-3xl relative overflow-hidden group hover:border-accent/30 transition-all duration-500 shadow-2xl shadow-black/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl -z-10 group-hover:bg-accent/10 transition-colors"></div>
              
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8 md:mb-10">
                <div className="space-y-2">
                  <h3 className="text-2xl md:text-3xl font-bold font-headline text-foreground leading-tight">{exp.title}</h3>
                  <p className="text-lg md:text-xl font-medium text-accent">{exp.company}</p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 md:gap-8 text-xs md:text-sm text-muted-foreground font-medium bg-white/5 p-3 md:p-4 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-accent" />
                    {exp.period}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-accent" />
                    {exp.location}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <span className="h-px flex-grow bg-accent/20"></span>
                  <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-muted-foreground/80">Achievements & Tasks</p>
                  <span className="h-px flex-grow bg-accent/20"></span>
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                  {exp.tasks.map((task, tIdx) => (
                    <li key={tIdx} className="flex gap-4 text-muted-foreground group/item">
                      <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-accent mt-2 group-hover/item:scale-150 transition-transform"></span>
                      <span className="text-sm md:text-base leading-relaxed">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;


import { GraduationCap } from 'lucide-react';

const Academics = () => {
  const education = [
    {
      degree: 'Bachelor of Technology',
      shortDegree: 'B.Tech',
      period: '2018 - 2021',
      grades: [
        { label: 'CGPA', value: '8.73/10' },
        { label: 'Percentage', value: '82.94%' }
      ],
      details: [
        { label: 'Institution', value: 'ASANSOL ENGINEERING COLLEGE' },
        { label: 'Board/University', value: 'MAKAUT' },
        { label: 'Program/Degree', value: 'Bachelor of Technology' },
        { label: 'Branch/Specialization', value: 'ELECTRICAL ENGINEERING' },
        { label: 'Education Type', value: 'Full Time' },
      ],
    },
    {
      degree: 'Diploma (3 years)',
      shortDegree: 'Dip (3 Years)',
      period: '2015 - 2018',
      grades: [
        { label: 'Percentage', value: '73.4%' }
      ],
      details: [
        { label: 'Institution', value: 'APC ROY POLYTECHNIC' },
        { label: 'Board/University', value: 'WBSCTE' },
        { label: 'Program/Degree', value: 'Diploma (3 years)' },
        { label: 'Branch/Specialization', value: 'Electrical Engineering' },
        { label: 'Education Type', value: 'Full Time' },
      ],
    },
    {
      degree: 'Class XII',
      shortDegree: 'Class XII',
      period: '2014 - 2015',
      grades: [
        { label: 'Percentage', value: '85.4%' }
      ],
      details: [
        { label: 'Institution', value: 'KENDRIYA VIDYALAYA CHITTARANJAN' },
        { label: 'Board/University', value: 'CBSE' },
        { label: 'Program/Degree', value: '12th' },
        { label: 'Branch/Specialization', value: 'NA' },
        { label: 'Education Type', value: 'Full Time' },
      ],
    },
    {
      degree: 'Class X',
      shortDegree: 'Class X',
      period: '2012 - 2013',
      grades: [
        { label: 'Percentage', value: '85.71%' }
      ],
      details: [
        { label: 'Institution', value: 'CHITTARANJAN HIGH SCHOOL' },
        { label: 'Board/University', value: 'West Bengal Board of Secondary Education (WBBSE)' },
        { label: 'Program/Degree', value: '10th' },
        { label: 'Branch/Specialization', value: 'NA' },
        { label: 'Education Type', value: 'Full Time' },
      ],
    }
  ];

  return (
    <section id="academics" className="py-20 md:py-24 px-6 border-t border-border/5 bg-secondary/5">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-headline font-bold mb-10 md:mb-12 flex items-center gap-4">
          <GraduationCap className="h-8 w-8 md:h-12 md:w-12 text-accent" />
          Academics
        </h2>

        <div className="space-y-8 md:space-y-12">
          {education.map((edu, index) => (
            <div key={index} className="glass-morphism rounded-3xl overflow-hidden animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
              <div className="p-6 md:p-12">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 md:mb-12">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-2xl md:text-3xl font-bold font-headline">{edu.shortDegree}</h3>
                      <div className="flex gap-1">
                        <span className="w-2 h-2 rounded-full bg-destructive/50"></span>
                        <span className="w-2 h-2 rounded-full bg-blue-400/50"></span>
                      </div>
                    </div>
                    <p className="text-sm md:text-base text-muted-foreground font-medium">{edu.period}</p>
                  </div>

                  <div className="flex flex-wrap gap-6 md:gap-8 md:items-end">
                    {edu.grades.map((grade, gIdx) => (
                      <div key={gIdx} className={`text-left sm:text-right ${gIdx > 0 ? 'sm:border-l border-border/20 sm:pl-8' : ''}`}>
                        <p className="text-3xl md:text-4xl font-bold text-accent">
                          {grade.value.split('/')[0]}
                          {grade.value.includes('/') && (
                            <span className="text-xs uppercase tracking-tighter text-muted-foreground ml-1">
                              /{grade.value.split('/')[1]}
                            </span>
                          )}
                          {!grade.value.includes('/') && grade.value.includes('%') && (
                            <span className="text-lg font-bold text-accent">%</span>
                          )}
                        </p>
                        <p className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground mt-1">
                          {grade.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                  {edu.details.map((detail) => (
                    <div key={detail.label} className="flex flex-col gap-1 border-b border-border/10 pb-4 group">
                      <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-muted-foreground group-hover:text-accent transition-colors">
                        {detail.label}
                      </span>
                      <span className="text-base md:text-lg font-medium text-foreground/90">
                        {detail.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Academics;

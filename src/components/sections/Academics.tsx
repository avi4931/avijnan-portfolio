
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GraduationCap, Download, FileText } from 'lucide-react';

const Academics = () => {
  const academicDetails = [
    { label: 'Institution', value: 'ASANSOL ENGINEERING COLLEGE' },
    { label: 'Board/University', value: 'MAKAUT' },
    { label: 'Program/Degree', value: 'Bachelor of Technology' },
    { label: 'Branch/Specialization', value: 'ELECTRICAL ENGINEERING' },
    { label: 'Education Type', value: 'Full Time' },
  ];

  return (
    <section id="academics" className="py-24 px-6 border-t border-border/5 bg-secondary/5">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-headline font-bold mb-12 flex items-center gap-4">
          <GraduationCap className="h-8 w-8 md:h-12 md:w-12 text-accent" />
          Academics
        </h2>

        <div className="glass-morphism rounded-3xl overflow-hidden">
          <div className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl md:text-3xl font-bold font-headline">B.Tech</h3>
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-destructive/50"></span>
                    <span className="w-2 h-2 rounded-full bg-blue-400/50"></span>
                  </div>
                </div>
                <p className="text-muted-foreground font-medium">2018 - 2021</p>
              </div>

              <div className="flex gap-8 items-end">
                <div className="text-right">
                  <p className="text-3xl md:text-4xl font-bold text-accent">
                    8.73/10 <span className="text-xs uppercase tracking-tighter text-muted-foreground">CGPA</span>
                  </p>
                </div>
                <div className="text-right border-l border-border/20 pl-8">
                  <p className="text-3xl md:text-4xl font-bold text-accent">
                    82.94<span className="text-lg">%</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 mb-12">
              {academicDetails.map((detail) => (
                <div key={detail.label} className="flex flex-col gap-1 border-b border-border/10 pb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    {detail.label}
                  </span>
                  <span className="text-lg font-medium text-foreground/90">
                    {detail.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Marksheet</h4>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 max-w-md group hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-destructive/20 rounded-lg">
                    <FileText className="h-6 w-6 text-destructive" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold">Degree CERT.pdf</span>
                    <span className="text-[10px] text-muted-foreground">Academic Achievement</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="hover:text-accent" asChild>
                  <a href="/resume/Avijnan_Profile%20(1).pdf" download>
                    <Download className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Academics;

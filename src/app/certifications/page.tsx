
'use client';

import React from 'react';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Award, FileText, ExternalLink } from 'lucide-react';

const CertificationsPage = () => {
  const certifications = [
    {
      title: "Salesforce Platform Developer I",
      issuer: "Salesforce",
      date: "2023",
      pdf: "/resume/Salesforce platform developer 1.pdf",
      color: "from-blue-500/20 to-cyan-500/20",
      description: "Demonstrates knowledge and skills in building custom declarative and programmatic applications on the Salesforce platform."
    },
    {
      title: "Salesforce Certified Administrator",
      issuer: "Salesforce",
      date: "2022",
      pdf: "/resume/Salesforce admin cert.pdf",
      color: "from-indigo-500/20 to-purple-500/20",
      description: "Validation of expertise in managing Salesforce orgs, including user management, security, and standard platform features."
    },
    {
      title: "Oracle Cloud Infrastructure",
      issuer: "Oracle",
      date: "2022",
      pdf: "/resume/Oracle_cert.pdf",
      color: "from-red-500/20 to-orange-500/20",
      description: "Certification in Oracle Cloud Infrastructure (OCI) fundamentals and cloud-based architecture solutions."
    },
    {
      title: "BMC Professional Certification",
      issuer: "BMC Software",
      date: "2021",
      pdf: "/resume/Avijnan_bmc.pdf",
      color: "from-emerald-500/20 to-teal-500/20",
      description: "Professional accreditation for technical proficiency in BMC Software's enterprise management tools."
    }
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto py-24 md:py-32 px-6">
        <div className="flex items-center gap-4 mb-10 md:mb-16">
          <Award className="h-8 w-8 md:h-12 md:w-12 text-accent" />
          <h1 className="text-3xl md:text-6xl font-headline font-bold">Certifications</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Flip Cards Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {certifications.map((cert, index) => (
              <div key={index} className="group h-[350px] [perspective:1000px]">
                <div className="relative h-full w-full rounded-3xl transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  
                  {/* Front Side */}
                  <div className={`absolute inset-0 h-full w-full rounded-3xl p-8 flex flex-col items-center justify-center text-center glass-morphism border-white/10 [backface-visibility:hidden] bg-gradient-to-br ${cert.color}`}>
                    <div className="mb-6 p-4 rounded-2xl bg-background/50 border border-white/10">
                      <FileText className="h-10 w-10 text-accent" />
                    </div>
                    <h3 className="text-xl font-bold font-headline mb-2">{cert.title}</h3>
                    <p className="text-accent font-medium text-sm">{cert.issuer}</p>
                    <p className="text-muted-foreground text-xs mt-4 uppercase tracking-widest">{cert.date}</p>
                    <div className="mt-8">
                      <p className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground animate-pulse">Hover to reveal</p>
                    </div>
                  </div>

                  {/* Back Side */}
                  <div className="absolute inset-0 h-full w-full rounded-3xl p-8 flex flex-col items-center justify-center text-center glass-morphism border-white/10 [transform:rotateY(180deg)] [backface-visibility:hidden] bg-secondary/30">
                    <h3 className="text-lg font-bold font-headline mb-4">Credential Details</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                      {cert.description}
                    </p>
                    <Button asChild className="bg-accent hover:bg-accent/90 text-white rounded-full">
                      <a href={cert.pdf} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                        View PDF <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>

                </div>
              </div>
            ))}
          </div>

          {/* Right: Side Visual */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 hidden lg:block">
            <div className="relative group">
              <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full scale-75"></div>
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass-morphism p-3 shadow-2xl border-white/10">
                <Image 
                  src="/INv.webp" 
                  alt="Professional Certification Visual" 
                  fill
                  className="rounded-2xl object-cover"
                  data-ai-hint="innovation abstract"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
};

export default CertificationsPage;

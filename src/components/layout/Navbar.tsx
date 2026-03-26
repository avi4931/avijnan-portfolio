
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ModeToggle } from '@/components/ui/mode-toggle';
import { Menu } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const Navbar = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const mainNavItems = [
    { name: 'About', href: '/#about' },
    { name: 'Projects', href: '/#projects' },
    { name: 'Contact', href: '/#contact' },
  ];

  const extendedNavItems = [
    { name: 'Work Experience', href: '/#work-experience' },
    { name: 'Academics', href: '/academics' },
    { name: 'Certifications', href: '/certifications' },
    { name: 'Publications', href: '/publications' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism border-b border-border/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {mounted ? (
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-accent/10">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] glass-morphism border-r border-border/10">
                <SheetHeader className="mb-8">
                  <SheetTitle className="text-2xl font-bold tracking-tighter text-accent text-left">
                    MENU
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-6">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-2">Navigation</h4>
                    <div className="flex flex-col gap-2">
                      {[...mainNavItems, ...extendedNavItems].map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="text-lg font-medium px-2 py-2 rounded-lg hover:bg-accent/10 hover:text-accent transition-all"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          ) : (
            <div className="w-10 h-10" /> // Placeholder to prevent layout shift
          )}

          <Link href="/" className="font-headline text-2xl font-bold tracking-tighter text-accent">
            PRO<span className="text-foreground">FOLIO</span>
          </Link>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {mainNavItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-accent transition-colors"
            >
              {item.name}
            </Link>
          ))}
          <Button asChild variant="outline" className="border-accent text-accent hover:bg-accent hover:text-white transition-all">
            <a href="/resume/Avijnan_Profile%20(1).pdf" target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </Button>
          {mounted ? <ModeToggle /> : <div className="w-10 h-10" />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

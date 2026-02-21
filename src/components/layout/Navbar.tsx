
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ModeToggle } from '@/components/ui/mode-toggle';

const Navbar = () => {
  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism border-b border-border/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-headline text-2xl font-bold tracking-tighter text-accent">
          PRO<span className="text-foreground">FOLIO</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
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
          <ModeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

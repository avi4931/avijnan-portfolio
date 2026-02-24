
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function PublicationsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto py-32 px-6">
        <h1 className="text-4xl md:text-6xl font-headline font-bold mb-8">Publications</h1>
        <div className="glass-morphism p-8 md:p-12 rounded-3xl">
          <p className="text-muted-foreground text-xl">
            This section will detail research papers, articles, and documented thought leadership.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}

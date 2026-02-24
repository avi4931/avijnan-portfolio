
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Academics from '@/components/sections/Academics';

export default function AcademicsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-16">
        <Academics />
      </div>
      <Footer />
    </main>
  );
}

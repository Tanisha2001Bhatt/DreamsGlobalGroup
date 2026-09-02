import PageLoader from '@/components/PageLoader';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import GroupStructure from '@/components/GroupStructure';
import About from '@/components/About';
import Services from '@/components/Services';
import Industries from '@/components/Industries';
import GlobalPresence from '@/components/GlobalPresence';
import WhyChooseUs from '@/components/WhyChooseUs';
import Leadership from '@/components/Leadership';
import TrustImpact from '@/components/TrustImpact';
import CallToAction from '@/components/CallToAction';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main>
      <PageLoader />
      <Header />
      <Hero />
      <GroupStructure />
      <About />
      <Services />
      <Industries />
      <GlobalPresence />
      <WhyChooseUs />
      <Leadership />
      <TrustImpact />
      <CallToAction />
      <Contact />
      <Footer />
    </main>
  );
}

import ScrollProgressBar from '../components/ScrollProgressBar';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import ServicePlans from '../components/ServicePlans';
import TrustSection from '../components/TrustSection';
import ContactFooter from '../components/ContactFooter';
import WhatsAppButton from '../components/WhatsAppButton';

export default function Home() {
    return (
        <div className="min-h-screen overflow-x-hidden bg-[#050505] text-[#f5f5f5]">
            <ScrollProgressBar />
            <Navbar />
            <main>
                <Hero />
                <Services />
                <ServicePlans />
                <TrustSection />
            </main>
            <ContactFooter />
            <WhatsAppButton />
        </div>
    );
}

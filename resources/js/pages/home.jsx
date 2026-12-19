import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import ScrollProgressBar from '../components/ScrollProgressBar';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import ServicePlans from '../components/ServicePlans';
import TrustSection from '../components/TrustSection';
import ContactFooter from '../components/ContactFooter';
import WhatsAppButton from '../components/WhatsAppButton';
import SectionDots from '../components/SectionDots';

export default function Home() {
    return (
        <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">
                <div className="min-h-screen overflow-x-clip bg-[#050505] text-[#f5f5f5]">
                    <ScrollProgressBar />
                    <Navbar />
                    <SectionDots />
                    <main>
                        <Hero />
                        <Services />
                        <ServicePlans />
                        <TrustSection />
                    </main>
                    <ContactFooter />
                    <WhatsAppButton />
                </div>
            </MotionConfig>
        </LazyMotion>
    );
}

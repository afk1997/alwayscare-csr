import { motion } from 'framer-motion';
import { Container } from '../layout/Container';

const partners = [
    "AYSG", "Sun Pharma", "Man Infra", "Global Rescue", "PetSafe"
];

export const Trust = () => {
    return (
        <section id="trust" className="py-24 bg-gray-50">
            <Container className="text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold text-text mb-6"
                >
                    Trusted by Leaders
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto mb-12"
                >
                    <p className="text-text-light text-lg">
                        Always Care Project operates under Arham Yuva Seva Group, inspired by the teachings of Rashtra Sant Param Gurudev Shri Namramuni Maharaj Saheb. Our Nagpur expansion was recently inaugurated by Hon. Chief Minister Shri Devendra Fadnavis.
                    </p>
                </motion.div>

                {/* Logo Carousel Placeholder */}
                <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                    {partners.map((partner, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-xl font-bold font-serif text-text/80 items-center flex"
                        >
                            {/* Placeholder for actual logos */}
                            <span className="text-2xl">❖</span> {partner}
                        </motion.div>
                    ))}
                </div>

                {/* Video Placeholder */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="relative max-w-4xl mx-auto aspect-video bg-black rounded-2xl shadow-xl overflow-hidden group"
                >
                    <iframe
                        width="100%"
                        height="100%"
                        src="https://www.youtube.com/embed/pUMqosJIBzY?si=u2z11z5-00000000"
                        title="YouTube video player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="w-full h-full"
                    ></iframe>
                </motion.div>
            </Container>
        </section>
    );
};

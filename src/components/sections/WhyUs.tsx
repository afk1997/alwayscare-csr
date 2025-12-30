import { motion } from 'framer-motion';
import { Container } from '../layout/Container';

export const WhyUs = () => {
    return (
        <section id="why-us" className="py-24 bg-white">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold text-text mb-6"
                    >
                        Why Animal Welfare for Your CSR?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-text-light text-lg leading-relaxed mb-6"
                    >
                        Every day, thousands of street animals across India suffer from road accidents, injuries, and illness, with no one to help. Your CSR investment with Always Care Project creates measurable, visible impact: animals rescued, treated, and returned to their communities.
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-text-light text-lg leading-relaxed font-medium text-text"
                    >
                        Unlike abstract initiatives, animal rescue delivers tangible outcomes your employees and stakeholders can see, feel, and celebrate.
                    </motion.p>
                </div>
            </Container>
        </section>
    );
};

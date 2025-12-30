import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';

export const CTA = () => {
    return (
        <section className="py-24 bg-gray-50">
            <Container className="text-center max-w-3xl">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold text-text mb-6"
                >
                    Make a Difference
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-xl text-text-light mb-10 leading-relaxed"
                >
                    Let's discuss how your organization can save lives while fulfilling CSR objectives. Our team will create a customized partnership proposal within 48 hours.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col sm:flex-row justify-center gap-4 mb-8"
                >
                    <Button size="lg">Schedule a Call</Button>
                    <Button variant="outline" size="lg">Download CSR Brochure</Button>
                </motion.div>

                <p className="text-text-light">
                    Or reach us directly: <a href="mailto:support@alwayscare.org" className="text-primary font-medium hover:underline">support@alwayscare.org</a>
                </p>
            </Container>
        </section>
    );
};

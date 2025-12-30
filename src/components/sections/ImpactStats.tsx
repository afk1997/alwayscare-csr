import { motion } from 'framer-motion';
import { Container } from '../layout/Container';

const stats = [
    { value: "36+", label: "Ambulances Operational" },
    { value: "6+", label: "Cities Covered" },
    { value: "500+", label: "Daily Rescues" },
    { value: "24/7", label: "Emergency Response" },
];

export const ImpactStats = () => {
    return (
        <section id="impact" className="py-20 bg-section-beige">
            <Container>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-text">The Always Care Impact</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center"
                        >
                            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">
                                {stat.value}
                            </h3>
                            <p className="text-text-light font-medium uppercase tracking-wider text-sm">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

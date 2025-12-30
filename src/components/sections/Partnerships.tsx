import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { Card } from '../ui/Card';
import { Handshake, Building2, GraduationCap, Utensils } from 'lucide-react';

const opportunities = [
    {
        icon: Handshake,
        title: "Ambulance Sponsorship",
        description: "Put your brand on the road. Sponsor a fully-equipped animal ambulance operating in your city. Includes branding, monthly impact reports, and employee engagement."
    },
    {
        icon: Building2,
        title: "Clinic & Treatment Support",
        description: "Fund medical treatments, surgeries, and rehabilitation for rescued animals. Receive detailed case reports and recovery updates."
    },
    {
        icon: GraduationCap,
        title: "City Launch Partnership",
        description: "Be the founding partner as we expand to new cities. Premium visibility and naming opportunities available."
    },
    {
        icon: Utensils,
        title: "Custom Initiatives",
        description: "Design a bespoke program aligned with your specific CSR objectives like vaccination/sterilization, surgery camps, or awareness drives."
    }
];

export const Partnerships = () => {
    return (
        <section id="partners" className="py-24 bg-white">
            <Container>
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-primary font-semibold tracking-wide uppercase text-sm"
                        >
                            Join Forces
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-4xl font-bold text-text mt-2"
                        >
                            CSR Partnership Opportunities
                        </motion.h2>
                    </div>

                    <motion.p
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-text-light max-w-md text-right md:text-left"
                    >
                        Collaborate not only to help animals but to build a compassionate community together.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {opportunities.map((item) => (
                        <Card key={item.title} className="flex gap-6 items-start p-8 hover:border-primary/30 transition-colors">
                            <div className="bg-primary/10 p-3 rounded-lg text-primary shrink-0">
                                <item.icon size={28} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-text mb-2">{item.title}</h3>
                                <p className="text-text-light leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </Card>
                    ))}
                </div>
            </Container>
        </section>
    );
};

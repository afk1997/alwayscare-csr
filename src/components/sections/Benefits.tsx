import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { CheckCircle2 } from 'lucide-react';

const benefits = [
    "Measurable Impact — Monthly reports with rescue numbers",
    "Brand Visibility — Logo placement on ambulances & social media",
    "Employee Engagement — Volunteer opportunities & rescue visits",
    "Tax Benefits — 80G certification for all donations",
    "Content Assets — Photos, videos, and case studies"
];

export const Benefits = () => {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <Container className="grid md:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-text mb-6">
                        What Your Partnership <br />
                        <span className="text-primary">Delivers</span>
                    </h2>
                    <p className="text-text-light text-lg mb-8 leading-relaxed">
                        Becoming a recurring donor or partner comes with its own set of rewards, aside from the joy of saving lives.
                    </p>

                    <div className="space-y-4">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center gap-4 group"
                            >
                                <div className="text-secondary group-hover:scale-110 transition-transform">
                                    <CheckCircle2 size={24} />
                                </div>
                                <span className="text-lg text-text font-medium group-hover:text-primary transition-colors">
                                    {benefit}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Visual Side */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="relative h-[500px] bg-gray-100 rounded-3xl overflow-hidden"
                >
                    <img
                        src="https://images.unsplash.com/photo-1570018144715-4311024d38bd?q=80&w=2938&auto=format&fit=crop"
                        alt="Happy Volunteer with Cat"
                        className="w-full h-full object-cover"
                    />
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-8 left-8 text-white max-w-xs">
                        <p className="font-medium text-lg">"The best feeling in the world is seeing them find a forever home."</p>
                        <p className="text-sm opacity-80 mt-2">— Sarah, Volunteer</p>
                    </div>
                </motion.div>
            </Container>
        </section>
    );
};

import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { Container } from '../layout/Container';

export const Hero = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-gradient-to-b from-hero-gradient-start via-hero-gradient-start/30 to-background">
            {/* Background Abstract Blob - Optional */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

            <Container className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <div className="max-w-2xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <span className="inline-block px-4 py-1 mb-6 text-sm font-semibold text-white bg-accent rounded-full">
                            Non-Profit Organization
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-text leading-[1.1] mb-6">
                            Partner With Purpose. <br />
                            <span className="text-primary">Save Lives Every Day.</span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        className="text-lg md:text-xl text-text-light mb-8 leading-relaxed max-w-lg"
                    >
                        Align your CSR goals with India's largest on-ground animal rescue network. 36+ ambulances. 7+ states. Thousands of lives saved monthly.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                        className="flex flex-wrap gap-4"
                    >
                        <Button size="lg" className="shadow-lg shadow-accent/20">
                            Become a Partner
                        </Button>
                        <Button variant="outline" size="lg">
                            View Our Work
                        </Button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="mt-12 flex items-center gap-6 text-sm text-text-light font-medium"
                    >
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs overflow-hidden">
                                    {/* Placeholder for avatars */}
                                    <div className="w-full h-full bg-gray-300" />
                                </div>
                            ))}
                        </div>
                        <p>Trusted by <span className="text-text font-bold">5,000+</span> supporters</p>
                    </motion.div>
                </div>

                {/* Hero Image / Illustration Placeholder */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="hidden md:block relative"
                >
                    <div className="relative aspect-square rounded-full bg-gradient-to-tr from-gray-100 to-gray-50 overflow-hidden shadow-2xl border-4 border-white">
                        {/* Using a placeholder image from Unsplash for "Dog" */}
                        <img
                            src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=2874&auto=format&fit=crop"
                            alt="Happy Dog"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Floating stats card */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="absolute bottom-10 -left-10 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4"
                    >
                        <div className="bg-green-100 p-3 rounded-full text-green-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                        </div>
                        <div>
                            <p className="text-xs text-text-light font-medium">Lives Saved</p>
                            <p className="text-lg font-bold text-text">12,450+</p>
                        </div>
                    </motion.div>
                </motion.div>
            </Container>
        </section>
    );
};

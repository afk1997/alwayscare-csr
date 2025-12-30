import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../layout/Container';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

const faqs = [
    {
        question: "Is Always Care Project registered for 80G tax benefits?",
        answer: "Yes, all donations are eligible for tax deductions under Section 80G of the Income Tax Act."
    },
    {
        question: "What is the minimum CSR partnership amount?",
        answer: "We offer flexible partnership tiers starting from ₹2 lakhs annually. Contact us for a customized proposal best suited to your budget and goals."
    },
    {
        question: "How will we receive impact reports?",
        answer: "Partners receive monthly reports with rescue statistics, treatment updates, photo/video documentation, and individual animal stories to showcase the impact of your contribution."
    },
    {
        question: "Can our employees volunteer?",
        answer: "Absolutely. We organize rescue center visits, awareness drives, and hands-on volunteering opportunities specifically designed for corporate teams."
    }
];

export const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-24 bg-white">
            <Container className="max-w-3xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-text mb-12">
                    Frequently Asked Questions
                </h2>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border-b border-gray-100 last:border-none">
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
                            >
                                <span className="text-lg font-medium text-text group-hover:text-primary transition-colors">
                                    {faq.question}
                                </span>
                                <ChevronDown
                                    className={cn(
                                        "text-text-light transition-transform duration-300",
                                        openIndex === index ? "rotate-180 text-primary" : ""
                                    )}
                                />
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="pb-6 text-text-light leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        quote: "Thrive Agency transformerade vårt varumärke helt och hållet. Deras strategiska tillvägagångssätt och kreativa utförande överträffade alla förväntningar. Omsättningen ökade med 340% inom sex månader.",
        author: "Sara Andersson",
        role: "VD, Lumina Finance",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80"
    },
    {
        quote: "Teamet på Thrive levererar inte bara projekt—de blir verkliga partners i din framgång. Deras arbete med vår omprofilering var inget annat än exceptionellt.",
        author: "Marcus Bergström",
        role: "Grundare, Apex Athletics",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80"
    },
    {
        quote: "Att arbeta med Thrive var en game-changer. De förstod vår vision omedelbart och förverkligade den med en precision och kreativitet vi inte visste var möjlig.",
        author: "Emma Lindqvist",
        role: "CMO, Verdant Skincare",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&auto=format&fit=crop&q=80"
    },
];

export default function TestimonialsSection() {
    return (
        <section className="relative py-32 bg-white overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-violet-100 to-transparent rounded-full blur-3xl opacity-50" />

            <div className="relative max-w-7xl mx-auto px-6">
                {/* Section header */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sm font-medium text-violet-600 tracking-wide uppercase mb-4"
                    >
                        Kundkärlek
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight"
                    >
                        Ord från dem
                        <br />
                        <span className="text-gray-400">vi hjälpt blomstra</span>
                    </motion.h2>
                </div>

                {/* Testimonials grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                            className="relative p-8 rounded-3xl bg-gray-50 hover:bg-gray-100/80 transition-all duration-500"
                        >
                            <Quote className="w-10 h-10 text-violet-200 mb-6" />

                            <p className="text-gray-600 leading-relaxed mb-8">
                                "{testimonial.quote}"
                            </p>

                            <div className="flex items-center gap-4">
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.author}
                                    className="w-12 h-12 rounded-full object-cover"
                                />
                                <div>
                                    <p className="font-semibold text-gray-900">{testimonial.author}</p>
                                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

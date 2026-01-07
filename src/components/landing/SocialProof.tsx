import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        quote: "Thrive har ökat vår synlighet enormt. Professionella, snabba och fokuserade på resultat.",
        author: "Mahdi Noori",
        role: "VD, Deen's Hot Chicken"
    },
    {
        quote: "Äntligen en byrå som förstår både innehåll och affär. Våra leads har trefaldigats.",
        author: "Hassan Ismail",
        role: "Dry Ice Store"
    },
    {
        quote: "Bästa investeringen vi gjort. Thrive tar hand om allt från strategi till annonsering.",
        author: "Basel El Hissi",
        role: "GR8 Solutions"
    },
];

export default function SocialProof() {
    return (
        <section className="py-20 sm:py-28 md:py-36 lg:py-40 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16 md:mb-20">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-xs sm:text-sm font-medium text-violet-600 tracking-wide uppercase mb-3 sm:mb-4"
                    >
                        Vad våra kunder säger
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 tracking-tight"
                    >
                        Äkta resultat
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 hover:shadow-2xl transition-all duration-500"
                        >
                            <Quote className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-violet-400 mb-4 sm:mb-6" />
                            <p className="text-gray-700 mb-6 sm:mb-8 leading-relaxed text-base sm:text-lg">
                                "{testimonial.quote}"
                            </p>
                            <div>
                                <div className="font-semibold text-gray-900 text-base sm:text-lg">
                                    {testimonial.author}
                                </div>
                                <div className="text-sm sm:text-base text-gray-500">
                                    {testimonial.role}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

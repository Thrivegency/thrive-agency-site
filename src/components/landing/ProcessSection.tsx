import React from 'react';
import { motion } from 'framer-motion';
import { Search, Lightbulb, Video, Megaphone, BarChart } from 'lucide-react';

const steps = [
    {
        number: '01',
        icon: Search,
        title: 'Analys & mål',
        color: 'from-violet-500 to-purple-600'
    },
    {
        number: '02',
        icon: Lightbulb,
        title: 'Strategi & plan',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        number: '03',
        icon: Video,
        title: 'Produktion',
        color: 'from-pink-500 to-rose-500'
    },
    {
        number: '04',
        icon: Megaphone,
        title: 'Publicering & annonsering',
        color: 'from-orange-500 to-amber-500'
    },
    {
        number: '05',
        icon: BarChart,
        title: 'Uppföljning & optimering',
        color: 'from-green-500 to-emerald-500'
    },
];

export default function ProcessSection() {
    return (
        <section className="relative py-32 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                {/* Section header */}
                <div className="max-w-3xl mx-auto text-center mb-20">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sm font-medium text-violet-600 tracking-wide uppercase mb-4"
                    >
                        Hur vi jobbar
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight"
                    >
                        Vår process
                    </motion.h2>
                </div>

                {/* Process steps */}
                <div className="grid md:grid-cols-5 gap-6">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative"
                        >
                            <div className="text-center">
                                <div className={`inline-flex p-6 rounded-2xl bg-gradient-to-br ${step.color} mb-4 relative`}>
                                    <step.icon className="w-8 h-8 text-white" />
                                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white flex items-center justify-center text-xs font-bold text-gray-900">
                                        {step.number}
                                    </div>
                                </div>
                                <h3 className="text-base font-semibold text-gray-900">
                                    {step.title}
                                </h3>
                            </div>

                            {/* Arrow connector */}
                            {index < steps.length - 1 && (
                                <div className="hidden md:block absolute top-12 left-[calc(50%+3rem)] w-[calc(100%-6rem)] h-0.5 bg-gradient-to-r from-gray-300 to-transparent" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

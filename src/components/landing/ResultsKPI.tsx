import React from 'react';
import { motion } from 'framer-motion';
import { Target, MousePointerClick, Phone, TrendingUp } from 'lucide-react';

const metrics = [
    {
        icon: Target,
        title: 'Räckvidd som når rätt målgrupp',
        color: 'from-violet-500 to-purple-600'
    },
    {
        icon: MousePointerClick,
        title: 'Klick & konverteringar',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: Phone,
        title: 'Bokningar, leads & försäljning',
        color: 'from-green-500 to-emerald-500'
    },
    {
        icon: TrendingUp,
        title: 'Innehåll som faktiskt presterar',
        color: 'from-pink-500 to-rose-500'
    },
];

export default function ResultsKPI() {
    return (
        <section className="py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sm font-medium text-violet-600 tracking-wide uppercase mb-4"
                    >
                        Resultat & KPI-fokus
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-6"
                    >
                        Vi fokuserar på
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {metrics.map((metric, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center p-8 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors"
                        >
                            <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${metric.color} mb-4`}>
                                <metric.icon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-sm font-semibold text-gray-900 leading-tight">
                                {metric.title}
                            </h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

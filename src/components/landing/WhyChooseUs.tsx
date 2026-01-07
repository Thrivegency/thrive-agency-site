import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Zap, Smartphone, TrendingUp, UserCheck } from 'lucide-react';

const reasons = [
    {
        icon: Briefcase,
        title: 'Fokus på affär, inte bara content',
        color: 'from-violet-500 to-purple-600'
    },
    {
        icon: Zap,
        title: 'Snabb leverans & tydlig struktur',
        color: 'from-orange-500 to-amber-500'
    },
    {
        icon: Smartphone,
        title: 'Plattformanpassat innehåll',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: TrendingUp,
        title: 'Mätbara resultat',
        color: 'from-green-500 to-emerald-500'
    },
    {
        icon: UserCheck,
        title: 'En kontakt – helhetsansvar',
        color: 'from-pink-500 to-rose-500'
    },
];

export default function WhyChooseUs() {
    return (
        <section className="relative py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                {/* Section header */}
                <div className="max-w-3xl mx-auto text-center mb-20">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sm font-medium text-violet-600 tracking-wide uppercase mb-4"
                    >
                        Varför oss
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight"
                    >
                        Varför välja oss?
                    </motion.h2>
                </div>

                {/* Reasons grid */}
                <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
                    {reasons.map((reason, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center"
                        >
                            <div className={`inline-flex p-5 rounded-2xl bg-gradient-to-br ${reason.color} mb-4`}>
                                <reason.icon className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="text-sm font-semibold text-gray-900 leading-tight">
                                {reason.title}
                            </h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

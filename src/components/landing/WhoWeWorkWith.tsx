import React from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, Briefcase, ShoppingCart, Building2, TrendingUp, Target } from 'lucide-react';

const audience = [
    {
        icon: UtensilsCrossed,
        title: 'Restauranger & caféer',
        color: 'from-orange-500 to-amber-500'
    },
    {
        icon: Briefcase,
        title: 'Kliniker & tjänsteföretag',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: ShoppingCart,
        title: 'E-handel & DTC-varumärken',
        color: 'from-pink-500 to-rose-500'
    },
    {
        icon: Building2,
        title: 'B2B-företag',
        color: 'from-indigo-500 to-violet-500'
    },
    {
        icon: TrendingUp,
        title: 'Lokala & växande företag',
        color: 'from-green-500 to-emerald-500'
    },
    {
        icon: Target,
        title: 'Varumärken som vill ha resultat',
        color: 'from-violet-500 to-purple-600'
    },
];

export default function WhoWeWorkWith() {
    return (
        <section className="py-16 sm:py-24 md:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-xs sm:text-sm font-medium text-violet-600 tracking-wide uppercase mb-3 sm:mb-4"
                    >
                        För vem är vi?
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4 sm:mb-6"
                    >
                        Företag vi jobbar bäst med
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-5xl mx-auto">
                    {audience.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-3 sm:gap-4 p-5 sm:p-6 rounded-xl sm:rounded-2xl bg-gray-50 hover:bg-gray-100/80 transition-all duration-300"
                        >
                            <div className={`flex-shrink-0 p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-br ${item.color}`}>
                                <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                            </div>
                            <div className="flex-1 pt-0.5 sm:pt-1">
                                <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                                    {item.title}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

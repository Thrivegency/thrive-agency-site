import React from 'react';
import { motion } from 'framer-motion';

export default function TeamSection() {
    return (
        <section className="py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="order-2 lg:order-1"
                    >
                        <p className="text-sm font-medium text-violet-600 tracking-wide uppercase mb-4">
                            Teamet bakom Thrive
                        </p>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                            Vi är här för att hjälpa dig växa
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-6">
                            Thrive drivs av ett team med bakgrund inom content, annonsering och tillväxt på sociala medier.
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Vi jobbar nära våra kunder – med fokus på resultat, inte fluff.
                        </p>
                    </motion.div>

                    {/* Images */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="order-1 lg:order-2 flex gap-6 justify-center items-start"
                    >
                        <div className="w-64">
                            <img
                                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/e5df6e9c1_BildhemsidarattstorlekAdamomar.jpg"
                                alt="Thrive Agency Team"
                                className="w-full h-auto object-cover rounded-2xl shadow-xl"
                            />
                        </div>
                        <div className="w-64">
                            <img
                                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/be1e81228_Thrivebildomarhemsidastorlek.jpg"
                                alt="Thrive Agency Team"
                                className="w-full h-auto object-cover rounded-2xl shadow-xl"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

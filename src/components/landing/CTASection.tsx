import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTASection() {
    return (
        <section className="relative py-32 bg-[#0a0a0a] overflow-hidden">
            {/* Gradient orbs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-600/20 rounded-full blur-[150px]" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-fuchsia-600/10 rounded-full blur-[100px]" />

            <div className="relative max-w-4xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-12"
                >
                    <Sparkles className="w-4 h-4 text-violet-400" />
                    <span className="text-sm text-white/70">Begränsat antal platser kvar 2026</span>
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight mb-16"
                >
                    <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
                        Redo att växa?
                    </span>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <Button
                        size="lg"
                        asChild
                        className="bg-white text-black hover:bg-white/90 rounded-full px-12 py-8 text-lg font-semibold group shadow-2xl shadow-white/20"
                    >
                        <a href="mailto:hello@thriveagency.se?subject=Förfrågan från hemsidan&body=Hej Thrive Agency,%0D%0A%0D%0AJag skulle vilja diskutera ett projekt med er.%0D%0A%0D%0ANamn:%0D%0AFöretag:%0D%0ATelefon:%0D%0A%0D%0ABästa hälsningar">
                            Boka strategimöte
                            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </a>
                    </Button>
                    <p className="mt-6 text-sm text-white/40">
                        Kostnadsfritt • Svar inom 24h
                    </p>
                </motion.div>
            </div>
        </section>
    );
}

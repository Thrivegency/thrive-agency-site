import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from 'lucide-react';

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-blue-50">
            {/* Logo */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute top-8 left-6 md:left-12 z-50"
            >
                <img
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/9c656c500_ThriveAgencyTEXTLOGGASvart_.png"
                    alt="Thrive Agency"
                    className="h-24 md:h-32 w-auto"
                />
            </motion.div>

            {/* Gradient orbs */}
            <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-200/30 rounded-full blur-[128px]" />
            <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-gray-200/30 rounded-full blur-[128px]" />
            
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
            
            <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
                <div className="text-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/5 border border-black/10 backdrop-blur-sm mb-8"
                    >
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-sm text-gray-600">Tar in ett begränsat antal nya samarbeten</span>
                    </motion.div>
                    
                    {/* Main headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-gray-900 tracking-tight leading-[1.1] mb-6"
                    >
                        Vi bygger content som
                        <br />
                        <span className="bg-gradient-to-r from-blue-600 to-gray-900 bg-clip-text text-transparent">
                            driver faktiska affärer.
                        </span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed"
                    >
                        TikTok, Reels & annonser – från strategi till resultat.
                    </motion.p>
                    
                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="flex flex-row flex-wrap items-center justify-center gap-4"
                    >
                        <Button
                            size="lg"
                            asChild
                            className="bg-gray-900 text-white hover:bg-gray-800 rounded-full px-8 py-6 text-base font-medium group"
                        >
                            <a href="mailto:hello@thriveagency.se?subject=Förfrågan från hemsidan&body=Hej Thrive Agency,%0D%0A%0D%0AJag skulle vilja diskutera ett projekt med er.%0D%0A%0D%0ANamn:%0D%0AFöretag:%0D%0ATelefon:%0D%0A%0D%0ABästa hälsningar" className="inline-flex items-center">
                                Boka möte
                                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </a>
                        </Button>
                        <Button 
                            size="lg" 
                            variant="ghost" 
                            className="text-gray-900 hover:bg-gray-100 rounded-full px-8 py-6 text-base font-medium"
                        >
                            <Play className="mr-2 h-4 w-4 fill-current" />
                            Se hur vi jobbar
                        </Button>
                    </motion.div>
                    
                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="mt-24 grid grid-cols-2 gap-12 md:gap-24 max-w-2xl mx-auto"
                    >
                        {[
                            { value: '150+', label: 'Levererade projekt' },
                            { value: '98%', label: 'Kundnöjdhet' },
                        ].map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">{stat.value}</div>
                                <div className="text-base text-gray-600">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
            
            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <div className="w-6 h-10 rounded-full border-2 border-gray-300 flex items-start justify-center p-2">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-1.5 h-1.5 rounded-full bg-gray-600"
                    />
                </div>
            </motion.div>
        </section>
    );
}
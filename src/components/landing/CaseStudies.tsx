import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp } from 'lucide-react';

const cases = [
    {
        client: "Deen's Hot Chicken",
        logo: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/24b1d71fe_DeenshotchickenHemsidalogga.png',
        challenge: 'Låg synlighet och varumärkeskännedom',
        campaign: 'Influencer marketing challenge – 7 kreatörer utmanades att äta Deen\'s starkaste kyckling',
        results: [
            { label: 'Visningar', value: '671 600' },
            { label: 'Likes', value: '25 400+' },
            { label: 'Delningar', value: '2 800+' },
            { label: 'Kommentarer', value: '470+' }
        ],
        metric: '671K',
        color: 'from-orange-500 to-red-500',
        video: 'https://vimeo.com/1150890509?fl=ip&fe=ec'
    },
    {
        client: 'Dry Ice Store',
        logo: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/10ac2e122_DryiceHemsida.png',
        challenge: 'Svårt att förklara produkten online',
        campaign: 'Visuellt innehåll + edukerande storytelling-kampanj',
        results: [
            { label: 'Engagemang', value: '3x ökning' },
            { label: 'Fler leads', value: '+85%' }
        ],
        metric: '3x',
        color: 'from-blue-500 to-cyan-500',
        video: 'https://vimeo.com/1150890473?fl=ip&fe=ec'
    },
    {
        client: 'Rekas Burgers',
        logo: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/d4fc5858e_RekasHemsida.png',
        challenge: 'Behövde skapa viral buzz kring 1KG burger challenge',
        campaign: 'Influencer marketing-kampanj med 6 kreatörer i challenge-format',
        results: [
            { label: 'Visningar', value: '1,08 miljoner' },
            { label: 'Likes', value: '39 500+' },
            { label: 'Delningar', value: '5 534' },
            { label: 'Sparningar', value: '3 244' }
        ],
        metric: '1.08M',
        color: 'from-violet-500 to-purple-600',
        video: 'https://vimeo.com/1150890536?fl=ip&fe=ec'
    },
];

export default function CaseStudies() {
    return (
        <section className="py-16 sm:py-24 md:py-32 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Section header */}
                <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 md:mb-20">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-xs sm:text-sm font-medium text-violet-600 tracking-wide uppercase mb-3 sm:mb-4"
                    >
                        Våra resultat
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight"
                    >
                        Case & exempel
                    </motion.h2>
                </div>

                {/* Cases grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {cases.map((caseItem, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 hover:shadow-xl transition-all duration-300"
                        >
                            {/* Video (if available) */}
                            {caseItem.video && (
                                <div className="mb-4 sm:mb-6 rounded-xl sm:rounded-2xl overflow-hidden aspect-video bg-gray-100">
                                    <iframe
                                        src={`https://player.vimeo.com/video/${caseItem.video.match(/vimeo\.com\/(\d+)/)[1]}?autoplay=1&loop=1&muted=1&background=1`}
                                        className="w-full h-full"
                                        frameBorder="0"
                                        allow="autoplay; fullscreen; picture-in-picture"
                                        allowFullScreen
                                    />
                                </div>
                            )}

                            {/* Logo */}
                            <div className="h-12 sm:h-16 flex items-center mb-6 sm:mb-8">
                                <img
                                    src={caseItem.logo}
                                    alt={caseItem.client}
                                    className="max-h-full max-w-[140px] sm:max-w-[180px] object-contain grayscale opacity-70"
                                />
                            </div>

                            {/* Metric badge */}
                            <div className={`inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gradient-to-r ${caseItem.color} mb-4 sm:mb-6`}>
                                <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                                <span className="text-sm sm:text-base text-white font-bold">{caseItem.metric}</span>
                            </div>

                            {/* Challenge → Campaign → Results */}
                            <div className="space-y-3 sm:space-y-4">
                                <div>
                                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                                        Utmaning
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-600">
                                        {caseItem.challenge}
                                    </p>
                                </div>

                                <div className="flex items-center">
                                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-300" />
                                </div>

                                <div>
                                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                                        Kampanj
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-600">
                                        {caseItem.campaign}
                                    </p>
                                </div>

                                <div className="flex items-center">
                                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-300" />
                                </div>

                                <div>
                                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                                        Kampanjresultat
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                                        {caseItem.results.map((result, idx) => (
                                            <div key={idx} className="bg-gray-50 rounded-lg p-2.5 sm:p-3">
                                                <div className="text-xs text-gray-500 mb-0.5 sm:mb-1">{result.label}</div>
                                                <div className="text-xs sm:text-sm font-bold text-gray-900">{result.value}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

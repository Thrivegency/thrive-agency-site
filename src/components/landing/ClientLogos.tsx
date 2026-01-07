import React from 'react';
import { motion } from 'framer-motion';

const partners = [
    {
        name: "Deen's Hot Chicken",
        logo: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/24b1d71fe_DeenshotchickenHemsidalogga.png'
    },
    {
        name: 'Dry Ice Store',
        logo: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/10ac2e122_DryiceHemsida.png'
    },
    {
        name: 'GDK',
        logo: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/ce5444702_GDKHemsida.png'
    },
    {
        name: 'GR8 Solutions',
        logo: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/8c9e47d94_Gr8solutionshemsida.png'
    },
    {
        name: 'Qopla',
        logo: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/131315eb3_QOPLA.png'
    },
    {
        name: 'Rekas Burgers',
        logo: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/d4fc5858e_RekasHemsida.png'
    },
    {
        name: 'Ford',
        logo: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/eb723dfbf_Ford_logo_flatsvg.png'
    },
    {
        name: 'Palestine Drinks Shop',
        logo: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/cb12222f0_PalestineDrinksHemsida.png'
    }
];

export default function ClientLogos() {
    return (
        <section className="py-12 sm:py-16 md:py-20 bg-gray-50 border-y border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center text-xs sm:text-sm text-gray-400 uppercase tracking-wider mb-8 sm:mb-10 md:mb-12"
                >
                    Några av våra partners
                </motion.p>

                <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 sm:gap-x-10 sm:gap-y-8 md:gap-x-12">
                    {partners.map((partner, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="grayscale hover:grayscale-0 transition-all duration-300 w-32 h-20 sm:w-40 sm:h-24 md:w-48 md:h-32 flex items-center justify-center"
                        >
                            <img
                                src={partner.logo}
                                alt={partner.name}
                                className={
                                    partner.name === 'Qopla' ? "max-w-[80px] sm:max-w-[100px] md:max-w-[120px] max-h-[50px] sm:max-h-[65px] md:max-h-[80px] object-contain" :
                                    partner.name === 'Ford' ? "max-w-[70px] sm:max-w-[85px] md:max-w-[100px] max-h-[40px] sm:max-h-[50px] md:max-h-[60px] object-contain" :
                                    "max-w-full max-h-full object-contain"
                                }
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

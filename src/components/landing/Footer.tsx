import React from 'react';
import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

const footerLinks = {
    Kontakt: ['hello@thriveagency.se', 'Malmö, Sverige'],
    Tjänster: ['Innehållsskapande', 'Annonsering', 'Strategi & planering', 'Analys & uppföljning'],
    Juridiskt: ['Integritetspolicy', 'Cookie-policy'],
};

const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/thriveagency__/', label: 'Instagram' },
];

export default function Footer() {
    return (
        <footer className="bg-[#0a0a0a] border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-4 lg:col-span-2">
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                        >
                            <img
                                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/9c656c500_ThriveAgencyTEXTLOGGASvart_.png"
                                alt="Thrive Agency"
                                className="h-20 w-auto mb-4 brightness-0 invert"
                            />
                            <p className="text-white/50 max-w-sm leading-relaxed mb-6">
                                Innehåll, annonser och strategi – vi tar helhetsansvar för ditt företags sociala medier.
                            </p>
                            <div className="flex items-center gap-4">
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.href}
                                        className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all duration-300"
                                    >
                                        <social.icon className="w-4 h-4" />
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([title, links], index) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                                {title}
                            </h4>
                            <ul className="space-y-3">
                                {links.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                        <a
                                            href="#"
                                            className="text-white/50 hover:text-white transition-colors duration-300 text-sm"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-white/40">
                        © 2025 Thrive Agency. Alla rättigheter förbehållna.
                    </p>
                    <p className="text-sm text-white/40">
                        Skapad med passion i Malmö
                    </p>
                </div>
            </div>
        </footer>
    );
}

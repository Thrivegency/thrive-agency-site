import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Video, Target, Share2, TrendingUp, Sparkles, BarChart3, Users, Globe, Palette, Film, Camera, Lightbulb, Megaphone, X, Zap } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import ContactForm from './ContactForm';

const primaryServices = [
    {
        icon: Share2,
        title: 'Sociala medier-hantering',
        description: 'Komplett hantering av era kanaler – från innehållsplanering till publicering och community management.',
        color: 'from-green-500 to-emerald-500',
        details: {
            whatWeDo: 'Vi tar komplett ansvar för era sociala medier – från strategi och innehållsproduktion till publicering, interaktion och optimering.',
            howWeDoIt: [
                'Planering av innehåll i contentkalender',
                'Produktion av anpassat material för varje kanal',
                'Schemaläggning och publicering vid rätt tidpunkt',
                'Community management och svar på kommentarer/DM',
                'Löpande analys och anpassning av innehållsstrategi'
            ],
            result: 'Närvaro som bygger varumärke och skapar resultat – utan att du behöver tänka på det.'
        }
    },
    {
        icon: Camera,
        title: 'Foto & filmproduktion',
        description: 'Professionell fotografering och videoproduktion anpassad för sociala medier, hemsidor och kampanjer.',
        color: 'from-violet-500 to-purple-600',
        details: {
            whatWeDo: 'Vi producerar professionellt foto- och videomaterial anpassat för sociala medier, annonser och hemsidor – med fokus på kortformat som faktiskt fångar uppmärksamhet.',
            howWeDoIt: [
                'Planering av inspelning utifrån strategi och mål',
                'Inspelning on-site eller i studio',
                'Anpassning för vertikala format (9:16)',
                'Fokus på storytelling, tempo och hooks',
                'Material som kan användas både organiskt och i annonser'
            ],
            result: 'Content som ser professionellt ut men känns äkta och engagerande.'
        }
    },
    {
        icon: Megaphone,
        title: 'Annonsering & kampanjer',
        description: 'Vi skapar, testar och optimerar annonser på Meta, TikTok och Google för maximal ROI.',
        color: 'from-orange-500 to-red-500',
        details: {
            whatWeDo: 'Vi driver er betalda trafik från start till skalning – med fokus på att maximera avkastning på varje annonserad krona.',
            howWeDoIt: [
                'Upplägg av kampanjstruktur på Meta, TikTok och Google',
                'Skapande av annonsmaterial (video, bilder, texter)',
                'A/B-testning av budskap, format och målgrupper',
                'Löpande optimering för lägre CPA och högre ROAS',
                'Rapportering med transparenta resultat och rekommendationer'
            ],
            result: 'Annonser som levererar faktiska affärsresultat, inte bara exponering.'
        }
    },
    {
        icon: Globe,
        title: 'Hemsidor & funnels',
        description: 'Moderna, konverteringsfokuserade webbplatser som förstärker er digitala närvaro.',
        color: 'from-cyan-500 to-blue-500',
        details: {
            whatWeDo: 'Vi bygger moderna hemsidor och landningssidor som är designade för att konvertera besökare till kunder – snabba, snygga och mobilanpassade.',
            howWeDoIt: [
                'Design anpassad efter ditt varumärke och målgrupp',
                'Tydlig struktur med fokus på konvertering',
                'Optimering för mobil, hastighet och SEO',
                'Integration med bokningssystem, e-handel eller CRM',
                'Löpande support och uppdateringar'
            ],
            result: 'En hemsida som representerar ditt varumärke och driver affär.'
        }
    },
];

const additionalServices = [
    {
        icon: Zap,
        title: 'AI & Automation',
        description: 'Vi sätter upp AI-drivna lösningar som automatiserar kunddialog, leadhantering och interna flöden – så att ditt företag sparar tid och aldrig missar affärer.',
        color: 'from-amber-500 to-orange-500',
        details: {
            whatWeDo: 'Vi sätter upp AI-drivna lösningar som automatiserar kunddialog, leadhantering och interna flöden – så att ditt företag sparar tid och aldrig missar affärer.',
            howWeDoIt: [
                'AI-assistent tränad på ditt företag',
                'Automatiska svar på vanliga frågor',
                'Kvalificering av leads & bokningar',
                'Smart uppföljning utan manuellt arbete'
            ],
            result: 'Snabbare svar, färre tappade leads och mer tid till det som faktiskt skapar tillväxt.'
        }
    },
    {
        icon: Users,
        title: 'Influencer marketing',
        description: 'Strategiska samarbeten med rätt profiler för att nå nya målgrupper och bygga trovärdighet.',
        color: 'from-emerald-500 to-teal-500',
        details: {
            whatWeDo: 'Vi identifierar och samarbetar med influencers som når din målgrupp och matchar ditt varumärke – för att skapa trovärdighet, spridning och konvertering.',
            howWeDoIt: [
                'Analys av vilka profiler som når din målgrupp',
                'Förhandling och upplägg av samarbeten',
                'Framtagning av brief och kreativa koncept',
                'Uppföljning av kampanjresultat och ROI',
                'Långsiktiga partnerskap med rätt ambassadörer'
            ],
            result: 'Räckvidd till nya målgrupper med genuint engagemang och förtroende.'
        }
    },
    {
        icon: Palette,
        title: 'Grafisk design',
        description: 'Varumärkesidentitet, grafiska koncept och designmaterial som sticker ut i flödet.',
        color: 'from-purple-500 to-fuchsia-500',
        details: {
            whatWeDo: 'Vi tar fram grafisk design som stärker ditt varumärke och gör att ditt innehåll sticker ut i flödet – utan att kännas överproducerat.',
            howWeDoIt: [
                'Design anpassad för sociala medier och annonser',
                'Tydlig visuell identitet (färger, typografi, formspråk)',
                'Thumbnails, overlays och kampanjgrafik',
                'Design som fungerar tillsammans med video och content'
            ],
            result: 'Ett konsekvent och igenkännbart visuellt uttryck.'
        }
    },
    {
        icon: Film,
        title: 'Video editing',
        description: 'Skräddarsydd redigering av kortformat innehåll för TikTok, Reels och Shorts med storytelling i fokus.',
        color: 'from-pink-500 to-rose-500',
        details: {
            whatWeDo: 'Vi redigerar kortformat videoinnehåll optimerat för TikTok, Instagram Reels och YouTube Shorts – byggt för retention och konvertering.',
            howWeDoIt: [
                'Snabb, tight klippning för maximal tittartid',
                'Text overlays som förklarar budskapet direkt',
                'Anpassning efter plattformarnas algoritmer',
                'Musik, tempo och struktur som matchar målgruppen',
                'Iteration baserat på vad som presterar bäst'
            ],
            result: 'Videor som folk faktiskt tittar klart på – och agerar på.'
        }
    },
    {
        icon: BarChart3,
        title: 'Analys & rapportering',
        description: 'Kontinuerlig uppföljning av KPI:er och transparenta rapporter som visar verklig affärsnytta.',
        color: 'from-indigo-500 to-violet-500',
        details: {
            whatWeDo: 'Vi följer upp, analyserar och rapporterar vad som faktiskt driver resultat – så att ni alltid vet var ni står och vart ni är på väg.',
            howWeDoIt: [
                'Uppföljning av KPI:er kopplade till era affärsmål',
                'Analys av vad som presterar bäst (och varför)',
                'Månadsrapporter med insikter och rekommendationer',
                'Transparens kring annonsbudget och ROI',
                'Strategiska justeringar baserat på data'
            ],
            result: 'Full kontroll och insikt i vad som faktiskt fungerar.'
        }
    },
    {
        icon: Target,
        title: 'Strategi & idéutveckling',
        description: 'Datadriven strategi och kreativa koncept som säkerställer att varje publicering har ett tydligt syfte och mål.',
        color: 'from-blue-500 to-cyan-500',
        details: {
            whatWeDo: 'Vi tar fram en tydlig content- och marknadsstrategi baserad på ditt företags mål, målgrupp och affär. Allt innehåll vi producerar ska ha ett syfte: att bygga varumärke, skapa efterfrågan eller driva försäljning.',
            howWeDoIt: [
                'Analys av ditt varumärke, erbjudande och målgrupp',
                'Research av vad som fungerar i din bransch på TikTok, Instagram och Shorts',
                'Framtagning av content-koncept, vinklar och format',
                'Plan för publicering, kampanjer och annonser',
                'Löpande optimering baserat på data och resultat'
            ],
            result: 'Du slipper gissa. Allt innehåll följer en tydlig strategi.'
        }
    },
];

export default function ServicesSection() {
    const [selectedService, setSelectedService] = useState(null);
    const [showContactForm, setShowContactForm] = useState(false);
    const [showAllServices, setShowAllServices] = useState(false);

    const displayedServices = showAllServices
        ? [...primaryServices, ...additionalServices]
        : primaryServices;

    return (
        <section className="relative py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="max-w-3xl mb-20">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sm font-medium text-violet-600 tracking-wide uppercase mb-4"
                    >
                        Vad vi gör
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight mb-6"
                    >
                        Tjänster byggda för
                        <br />
                        <span className="text-gray-400">moderna varumärken</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-gray-500 leading-relaxed"
                    >
                        Vi erbjuder en komplett svit av tjänster designade för att lyfta ditt varumärke
                        och driva mätbara resultat i dagens digitala landskap.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {displayedServices.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => setSelectedService(service)}
                            className="group relative p-8 rounded-3xl bg-gray-50 hover:bg-gray-100/80 transition-all duration-500 cursor-pointer overflow-hidden"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                            <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${service.color} mb-6`}>
                                <service.icon className="w-6 h-6 text-white" />
                            </div>

                            <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-500 leading-relaxed">
                                {service.description}
                            </p>

                            <div className="mt-6 flex items-center text-sm font-medium text-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                Läs mer
                                <svg className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {!showAllServices && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-12 text-center"
                    >
                        <Button
                            onClick={() => setShowAllServices(true)}
                            className="bg-gray-900 text-white hover:bg-gray-800 rounded-full px-8 py-6 text-base font-medium"
                        >
                            Visa fler tjänster
                        </Button>
                    </motion.div>
                )}
            </div>

            <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                    {selectedService && (
                        <div className="space-y-6">
                            <DialogHeader>
                                <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${selectedService.color} mb-4`}>
                                    <selectedService.icon className="w-6 h-6 text-white" />
                                </div>
                                <DialogTitle className="text-3xl font-bold text-gray-900">
                                    {selectedService.title}
                                </DialogTitle>
                            </DialogHeader>

                            {selectedService.details ? (
                                <>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Vad vi gör</h3>
                                        <p className="text-gray-600 leading-relaxed">
                                            {selectedService.details.whatWeDo}
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Hur vi gör det</h3>
                                        <ul className="space-y-2">
                                            {selectedService.details.howWeDoIt.map((item, idx) => (
                                                <li key={idx} className="flex items-start gap-3">
                                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-600 flex-shrink-0" />
                                                    <span className="text-gray-600">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="bg-violet-50 border border-violet-100 rounded-2xl p-6">
                                        <p className="text-gray-900 font-medium">
                                            👉 Resultat: {selectedService.details.result}
                                        </p>
                                    </div>

                                    <div className="border-t pt-6">
                                        <p className="text-center text-gray-700 font-medium mb-4">
                                            Vill du veta om detta passar ditt företag?
                                        </p>
                                        <Button
                                            className="w-full bg-gray-900 text-white hover:bg-gray-800 rounded-full py-6 text-base"
                                        >
                                            Boka möte
                                        </Button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <p className="text-gray-600 leading-relaxed">
                                        {selectedService.description}
                                    </p>
                                    <div className="border-t pt-6">
                                        <p className="text-center text-gray-700 font-medium mb-4">
                                            Vill du veta om detta passar ditt företag?
                                        </p>
                                        <Button
                                            onClick={() => {
                                                setSelectedService(null);
                                                setShowContactForm(true);
                                            }}
                                            className="w-full bg-gray-900 text-white hover:bg-gray-800 rounded-full py-6 text-base"
                                        >
                                            Kontakta oss
                                        </Button>
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            <ContactForm open={showContactForm} onOpenChange={setShowContactForm} />
        </section>
    );
}

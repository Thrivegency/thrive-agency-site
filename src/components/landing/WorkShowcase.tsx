import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

const mediaGallery = [
    {
        type: 'image',
        url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/912424e68_1.jpg',
        title: 'Rekas Burgers',
        description: 'Utveckling av ny meny och visuellt uttryck för Rekas Burgers'
    },
    {
        type: 'video',
        url: 'https://player.vimeo.com/video/1150898140',
        thumbnail: 'https://i.vimeocdn.com/video/1993639177-8c8e9b5e3c3e5f4a0b7e3b5e3b5e3b5e3b5e3b5e3b5e3b5e3b5e3b5e3b5e3b5e_640.jpg',
        title: 'Ford Sverige',
        description: 'Inspelning på plats för Ford Sverige'
    },
    {
        type: 'video',
        url: 'https://player.vimeo.com/video/1150898149',
        thumbnail: 'https://i.vimeocdn.com/video/1993639187-9d9e9b5e3c3e5f4a0b7e3b5e3b5e3b5e3b5e3b5e3b5e3b5e3b5e3b5e3b5e3b5e_640.jpg',
        title: 'Palestine Cola',
        description: 'Videoproduktion för Palestine Cola'
    },
    {
        type: 'image',
        url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69519bb4e7d539186c1b2b75/fc74e524c_DeensHotChickenbild3.jpg',
        title: 'Deen\'s Hot Chicken',
        description: 'Socialt innehåll producerat för Deen\'s Hot Chicken'
    },
    {
        type: 'video',
        url: 'https://player.vimeo.com/video/1150898134',
        thumbnail: 'https://i.vimeocdn.com/video/1993639169-7b7e9b5e3c3e5f4a0b7e3b5e3b5e3b5e3b5e3b5e3b5e3b5e3b5e3b5e3b5e3b5e_640.jpg',
        title: 'Dry Ice Kampanj',
        description: 'Kampanjproduktion: 100 kg Dry Ice vs vatten'
    },
];

export default function WorkShowcase() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPlaying, setIsPlaying] = useState<number | null>(null);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % mediaGallery.length);
        setIsPlaying(null);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + mediaGallery.length) % mediaGallery.length);
        setIsPlaying(null);
    };

    return (
        <section className="relative py-16 sm:py-24 md:py-32 bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Section header */}
                <div className="mb-12 sm:mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-xs sm:text-sm font-medium text-blue-400 tracking-wide uppercase mb-3 sm:mb-4"
                    >
                        Utvalda projekt
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight"
                    >
                        Projekt som
                        <br />
                        <span className="text-white/40">talar sitt tydliga språk</span>
                    </motion.h2>
                </div>

                {/* Media Gallery Carousel */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 sm:mb-16 md:mb-20"
                >
                    <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-black/20 backdrop-blur-sm max-w-[280px] sm:max-w-sm mx-auto shadow-2xl">
                        <div className="relative aspect-[9/16]">
                            {mediaGallery[currentSlide].type === 'video' ? (
                                isPlaying === currentSlide ? (
                                    <iframe
                                        src={`${mediaGallery[currentSlide].url}?autoplay=1&muted=1`}
                                        className="absolute inset-0 w-full h-full"
                                        frameBorder="0"
                                        allow="autoplay; fullscreen"
                                        allowFullScreen
                                    />
                                ) : (
                                    <div
                                        className="absolute inset-0 cursor-pointer group"
                                        onClick={() => setIsPlaying(currentSlide)}
                                    >
                                        <img
                                            src={mediaGallery[currentSlide].thumbnail}
                                            alt={mediaGallery[currentSlide].title}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                            <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:scale-110 group-hover:bg-white/20 transition-all">
                                                <Play className="w-7 h-7 text-white fill-white ml-1" />
                                            </div>
                                        </div>
                                    </div>
                                )
                            ) : (
                                <img
                                    src={mediaGallery[currentSlide].url}
                                    alt={mediaGallery[currentSlide].title}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                            )}
                        </div>

                        {/* Navigation */}
                        <button
                            onClick={prevSlide}
                            className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 transition-all"
                        >
                            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 transition-all"
                        >
                            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>

                        {/* Description overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-black/80 via-black/50 to-transparent">
                            <p className="text-white/90 text-xs sm:text-sm mb-1">
                                {mediaGallery[currentSlide].description}
                            </p>
                        </div>

                        {/* Dots */}
                        <div className="absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 flex gap-1.5">
                            {mediaGallery.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => {
                                        setCurrentSlide(index);
                                        setIsPlaying(null);
                                    }}
                                    className={`h-1.5 rounded-full transition-all ${
                                        index === currentSlide
                                            ? 'bg-white w-6'
                                            : 'bg-white/40 hover:bg-white/60 w-1.5'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}

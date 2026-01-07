import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { listVideos, type Video } from '../../lib/videoService';

const youtubeVideos: Video[] = [
    {
        id: 'yt-4d0CEjj28Y8',
        name: 'YouTube Short 1',
        url: '4d0CEjj28Y8',
        createdAt: new Date().toISOString(),
        type: 'youtube'
    },
    {
        id: 'yt-z01_kN0rGkc',
        name: 'YouTube Short 2',
        url: 'z01_kN0rGkc',
        createdAt: new Date().toISOString(),
        type: 'youtube'
    },
    {
        id: 'yt-3rKK2XL3tgo',
        name: 'YouTube Short 3',
        url: '3rKK2XL3tgo',
        createdAt: new Date().toISOString(),
        type: 'youtube'
    },
    {
        id: 'yt-3yv-KC6Pfec',
        name: 'YouTube Short 4',
        url: '3yv-KC6Pfec',
        createdAt: new Date().toISOString(),
        type: 'youtube'
    },
    {
        id: 'yt-NIChnU80isQ',
        name: 'YouTube Short 5',
        url: 'NIChnU80isQ',
        createdAt: new Date().toISOString(),
        type: 'youtube'
    }
];

export default function VerticalVideoCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [videos, setVideos] = useState<Video[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchVideos = async () => {
            const { data, error } = await listVideos();
            const uploadedVideos = data || [];
            setVideos([...youtubeVideos, ...uploadedVideos]);
            setLoading(false);
        };

        fetchVideos();
    }, []);

    useEffect(() => {
        if (videos.length === 0) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % videos.length);
        }, 60000);

        return () => clearInterval(interval);
    }, [videos.length]);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % videos.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);
    };

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
    };

    const getVisibleVideos = () => {
        const visible = [];
        for (let i = -1; i <= 1; i++) {
            const index = (currentIndex + i + videos.length) % videos.length;
            visible.push({ ...videos[index], position: i });
        }
        return visible;
    };

    if (loading) {
        return (
            <section className="relative py-16 sm:py-24 md:py-32 bg-gradient-to-b from-white to-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
                    <p className="text-sm sm:text-base text-gray-600">Laddar videor...</p>
                </div>
            </section>
        );
    }

    if (videos.length === 0) {
        return null;
    }

    return (
        <section className="relative py-16 sm:py-24 md:py-32 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <p className="text-xs sm:text-sm font-medium text-blue-600 tracking-wide uppercase mb-3 sm:mb-4">
                        Vårt arbete
                    </p>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                        Se vad vi skapar
                    </h2>
                </motion.div>

                {/* Carousel */}
                <div className="relative h-[450px] sm:h-[550px] md:h-[600px] flex items-center justify-center">
                    <AnimatePresence initial={false}>
                        {getVisibleVideos().map((video) => {
                            const isCurrent = video.position === 0;

                            return (
                                <motion.div
                                    key={video.id}
                                    initial={{
                                        x: video.position * 250,
                                        scale: 0.8,
                                        opacity: 0.5,
                                        rotateY: video.position * 15
                                    }}
                                    animate={{
                                        x: video.position * 250,
                                        scale: isCurrent ? 1 : 0.75,
                                        opacity: isCurrent ? 1 : 0.4,
                                        rotateY: video.position * 15,
                                        zIndex: isCurrent ? 10 : 0
                                    }}
                                    exit={{
                                        x: video.position * 250,
                                        scale: 0.8,
                                        opacity: 0
                                    }}
                                    transition={{
                                        duration: 0.5,
                                        ease: [0.32, 0.72, 0, 1]
                                    }}
                                    className="absolute"
                                    style={{ perspective: '1000px' }}
                                >
                                    <div
                                        className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-black"
                                        style={{
                                            width: '220px',
                                            aspectRatio: '9/16'
                                        }}
                                    >
                                        {video.type === 'youtube' ? (
                                            <iframe
                                                key={video.id}
                                                src={`https://www.youtube.com/embed/${video.url}?autoplay=${isCurrent ? 1 : 0}&loop=1&mute=1&playlist=${video.url}&controls=0&modestbranding=1&rel=0`}
                                                className="absolute inset-0 w-full h-full"
                                                allow="autoplay; encrypted-media"
                                                allowFullScreen
                                                style={{ border: 'none' }}
                                            />
                                        ) : (
                                            <video
                                                key={video.id}
                                                src={video.url}
                                                className="absolute inset-0 w-full h-full object-cover"
                                                autoPlay={isCurrent}
                                                loop
                                                muted
                                                playsInline
                                            />
                                        )}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>

                    {/* Navigation Arrows */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-2 sm:left-4 md:left-12 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-900 hover:bg-gray-50 transition-all"
                    >
                        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-2 sm:right-4 md:right-12 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-900 hover:bg-gray-50 transition-all"
                    >
                        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                </div>

                {/* Dots Navigation */}
                <div className="flex justify-center gap-1.5 sm:gap-2 mt-8 sm:mt-10 md:mt-12">
                    {videos.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`transition-all ${
                                index === currentIndex
                                    ? 'w-8 h-2 bg-blue-600'
                                    : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                            } rounded-full`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

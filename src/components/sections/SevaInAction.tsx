import { motion, useAnimationControls } from 'framer-motion';
import { Container } from '../layout/Container';
import { useState, useRef, useEffect } from 'react';

// Using Unsplash images for animal rescue/care - Row 1
const photosRow1 = [
    { src: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop', alt: 'Dog rescue' },
    { src: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop', alt: 'Dogs playing' },
    { src: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop', alt: 'Cat care' },
    { src: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=300&fit=crop', alt: 'Animal treatment' },
    { src: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=300&fit=crop', alt: 'Dog treatment' },
    { src: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop', alt: 'Cat rescue' },
];

// Row 2 - scrolls in opposite direction
const photosRow2 = [
    { src: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=400&h=300&fit=crop', alt: 'Puppy care' },
    { src: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop', alt: 'Animal hospital' },
    { src: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400&h=300&fit=crop', alt: 'Cat treatment' },
    { src: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&h=300&fit=crop', alt: 'Puppy rescue' },
    { src: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=400&h=300&fit=crop', alt: 'Happy dog' },
    { src: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=400&h=300&fit=crop', alt: 'Kitten care' },
];

// Photo card component for the marquee
const PhotoCard = ({ photo, isDragging }: { photo: { src: string; alt: string }; isDragging: boolean }) => (
    <div className={`group flex-shrink-0 mx-2 md:mx-3 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}>
        <div className="relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
            <img
                src={photo.src}
                alt={photo.alt}
                className="w-40 h-32 sm:w-52 sm:h-40 md:w-64 md:h-48 lg:w-72 lg:h-52 object-cover transition-transform duration-500 group-hover:scale-105 select-none pointer-events-none"
                loading="lazy"
                draggable={false}
            />
            {/* Subtle overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
    </div>
);

// Marquee row component with drag-to-scroll
const MarqueeRow = ({
    photos,
    direction = 'left',
    duration = 30
}: {
    photos: { src: string; alt: string }[];
    direction?: 'left' | 'right';
    duration?: number;
}) => {
    const [isDragging, setIsDragging] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const controls = useAnimationControls();

    // Duplicate photos multiple times for seamless loop
    const duplicatedPhotos = [...photos, ...photos, ...photos, ...photos];

    // Calculate the width for drag constraints
    const getConstraints = () => {
        if (!containerRef.current) return { left: -2000, right: 0 };
        const scrollWidth = containerRef.current.scrollWidth / 2;
        return { left: -scrollWidth, right: 0 };
    };

    // Start the auto-scroll animation
    const startAnimation = () => {
        controls.start({
            x: direction === 'left' ? '-50%' : '0%',
            transition: {
                x: {
                    repeat: Infinity,
                    repeatType: 'loop',
                    duration: duration,
                    ease: 'linear',
                },
            },
        });
    };

    // Initialize animation on mount
    useEffect(() => {
        if (!isPaused) {
            // Set initial position
            controls.set({ x: direction === 'left' ? '0%' : '-50%' });
            startAnimation();
        }
    }, [isPaused, direction]);

    const handleDragStart = () => {
        setIsDragging(true);
        setIsPaused(true);
        controls.stop();
    };

    const handleDragEnd = () => {
        setIsDragging(false);
        // Resume auto-scroll after a short delay
        setTimeout(() => {
            setIsPaused(false);
        }, 1500);
    };

    return (
        <div className="relative overflow-hidden py-2 md:py-3">
            <motion.div
                ref={containerRef}
                className={`flex ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                animate={controls}
                drag="x"
                dragConstraints={getConstraints()}
                dragElastic={0.1}
                dragMomentum={true}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                whileTap={{ cursor: 'grabbing' }}
            >
                {duplicatedPhotos.map((photo, index) => (
                    <PhotoCard key={`${photo.alt}-${index}`} photo={photo} isDragging={isDragging} />
                ))}
            </motion.div>
        </div>
    );
};


export const SevaInAction = () => {
    return (
        <section className="relative pt-20 md:pt-28 pb-12 md:pb-20 -mt-16 md:-mt-24 overflow-hidden bg-transparent">
            {/* Top gradient overlay - seamless blend with hero */}
            <div className="absolute top-0 left-0 right-0 h-32 md:h-48 bg-gradient-to-b from-transparent via-white/50 to-white pointer-events-none z-0" />

            {/* Bottom gradient overlay - maroon/red glow */}
            <div className="absolute bottom-0 left-0 right-0 h-32 md:h-40 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none z-10" />

            {/* Left fade gradient */}
            <div className="absolute top-0 bottom-0 left-0 w-20 md:w-40 bg-gradient-to-r from-white/90 via-white/50 to-transparent pointer-events-none z-20" />

            {/* Right fade gradient */}
            <div className="absolute top-0 bottom-0 right-0 w-20 md:w-40 bg-gradient-to-l from-white/90 via-white/50 to-transparent pointer-events-none z-20" />

            <Container className="relative z-20">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-8 md:mb-12"
                >
                    <div className="flex items-center justify-center gap-3 md:gap-4 mb-4">
                        {/* Decorative swirl left */}
                        <svg className="w-6 h-6 md:w-8 md:h-8 text-primary" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.85 0 3.58-.5 5.07-1.38-.52-.31-.98-.73-1.32-1.24C14.5 20.45 13.28 21 12 21c-4.97 0-9-4.03-9-9s4.03-9 9-9c4.51 0 8.22 3.32 8.89 7.64.4-.09.82-.14 1.25-.14.18 0 .35.01.52.03C21.73 5.56 17.33 2 12 2z" />
                        </svg>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text">
                            Seva in Action
                        </h2>
                        {/* Decorative swirl right */}
                        <svg className="w-6 h-6 md:w-8 md:h-8 text-primary transform scale-x-[-1]" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.85 0 3.58-.5 5.07-1.38-.52-.31-.98-.73-1.32-1.24C14.5 20.45 13.28 21 12 21c-4.97 0-9-4.03-9-9s4.03-9 9-9c4.51 0 8.22 3.32 8.89 7.64.4-.09.82-.14 1.25-.14.18 0 .35.01.52.03C21.73 5.56 17.33 2 12 2z" />
                        </svg>
                    </div>
                    <p className="text-base md:text-lg text-text-light">
                        Every photo is a story of care, hope and smiles.
                    </p>
                </motion.div>
            </Container>

            {/* Endless Scroll Photo Marquee */}
            <div className="relative">
                {/* Row 1 - scrolls left */}
                <MarqueeRow photos={photosRow1} direction="left" duration={35} />

                {/* Row 2 - scrolls right (opposite direction) */}
                <MarqueeRow photos={photosRow2} direction="right" duration={40} />
            </div>
        </section>
    );
};

import { useState } from "react";
import { Button } from "./ui/button";
import {
    Heart,
    Lock,
    Camera,
    Calendar,
    Gift,
    Sparkles,
    ChevronRight,
    ChevronLeft
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";
import welcomeImage from "figma:asset/4c5bf5098351266ce6b79a83e40e23f3cd60a44d.png";
import planDatesImage from "figma:asset/1b7e77fdc3943e991b04e73127aeac4c9f98bbdc.png";
import matchmakingImage from "figma:asset/21d023f7934df18690ea36931cf77fc274b686af.png";
import giftsImage from "figma:asset/43d7a5fc094214662ef690f0120e754f4c55d1d1.png";
import secureImage from "figma:asset/483cda02d42e194ec3f59c30a506b973df017710.png";
import memoriesImage from "figma:asset/f2a36c36c49d4d57da23fa510aa1616d3bb6afc7.png";

const slides = [
    {
        id: 1,
        title: "Welcome to Soft Corner",
        subtitle: "Your Private Space for Love & Memories",
        description: "A dedicated, secure space to express feelings, store precious moments, and build meaningful relationships.",
        image: welcomeImage,
        objectFit: "contain",
        disableOverlay: true,
        customHeight: "h-[400px]",
        icon: Heart,
        color: "from-rose-200 to-pink-100",
        iconColor: "text-rose-400",
        animated: true,
        features: [
            "For singles, couples, or married partners",
            "Express feelings without regrets",
            "Build stronger emotional connections"
        ]
    },
    {
        id: 2,
        title: "100% Private & Secure",
        subtitle: "Your Memories Are Safe With Us",
        description: "Enjoy complete privacy with password protection, no screenshots, and dedicated secure access.",
        image: secureImage,
        objectFit: "contain",
        disableOverlay: true,
        customHeight: "h-[400px]",
        icon: Lock,
        color: "from-purple-200 to-indigo-100",
        iconColor: "text-purple-400",
        animated: true,
        features: [
            "Mandatory passcode protection",
            "Screenshot-proof environment",
            "No sharing or downloading",
            "Hidden access from main app"
        ]
    },
    {
        id: 3,
        title: "Smart Matchmaking",
        subtitle: "Connect When Both Are Ready",
        description: "Add someone special. When both add each other, matchmaking begins with smart time-based commitment rules.",
        image: matchmakingImage,
        objectFit: "contain",
        disableOverlay: true,
        customHeight: "h-[400px]",
        icon: Sparkles,
        color: "from-fuchsia-200 to-pink-100",
        iconColor: "text-fuchsia-400",
        animated: true,
        features: [
            "Partial Matchmaking: Both add each other",
            "Confirmed Matchmaking: After 24 hours",
            "Unlock all couple features",
            "Life Partner option available"
        ]
    },
    {
        id: 4,
        title: "Store Memories Forever",
        subtitle: "Cherish Every Special Moment",
        description: "Save photos, videos, notes, and special days that matter. Your memories remain safe and accessible for years.",
        image: memoriesImage,
        objectFit: "contain",
        disableOverlay: true,
        customHeight: "h-[400px]",
        icon: Camera,
        color: "from-pink-200 to-rose-100",
        iconColor: "text-pink-400",
        animated: true,
        features: [
            "Shared gallery for couples",
            "Daily notes & Shayari",
            "Family memories with children",
            "Special days calendar"
        ]
    },
    {
        id: 5,
        title: "Plan Dates Together",
        subtitle: "Make Every Moment Count",
        description: "Coordinate and plan romantic dates with your partner. Choose time, place, and activities together.",
        image: planDatesImage,
        objectFit: "contain",
        disableOverlay: true,
        customHeight: "h-[400px]",
        icon: Calendar,
        color: "from-orange-200 to-red-100",
        iconColor: "text-orange-400",
        animated: true,
        features: [
            "Mutual date planning",
            "Select time & location",
            "Category-based suggestions",
            "Shared reminders"
        ]
    },
    {
        id: 6,
        title: "Surprise with Gifts",
        subtitle: "Show Your Love in Special Ways",
        description: "Access curated gifting options to surprise your partner and make them feel special.",
        image: giftsImage,
        objectFit: "contain",
        disableOverlay: true,
        customHeight: "h-[400px]",
        icon: Gift,
        color: "from-violet-200 to-purple-100",
        iconColor: "text-violet-400",
        animated: true,
        features: [
            "Curated gift suggestions",
            "Surprise your partner",
            "Special occasion reminders",
            "Thoughtful gestures made easy"
        ],
        isLast: true
    }
];

export function OnboardingSlides({ onComplete }) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [stars, setStars] = useState([]);

    const nextSlide = () => {
        // Trigger star animation with better spread
        const newStars = Array.from({ length: 12 }, (_, i) => {
            const angle = (i / 12) * Math.PI * 2; // Distribute evenly in circle
            const distance = 80 + Math.random() * 40; // Random distance 80-120px
            return {
                id: Date.now() + i,
                x: Math.cos(angle) * distance,
                y: Math.sin(angle) * distance - 20, // Slight upward bias
                delay: i * 0.03, // Stagger the animations
            };
        });
        setStars(newStars);

        // Clear stars after animation
        setTimeout(() => setStars([]), 2000);

        if (currentSlide < slides.length - 1) {
            setCurrentSlide(currentSlide + 1);
        } else {
            onComplete();
        }
    };

    const prevSlide = () => {
        if (currentSlide > 0) {
            setCurrentSlide(currentSlide - 1);
        }
    };

    const slide = slides[currentSlide];
    const Icon = slide.icon;

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
            {/* Progress Bar */}
            <div className="w-full bg-white/80 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
                <div className="max-w-md mx-auto px-4 py-3">
                    <div className="flex gap-1.5">
                        {slides.map((s, index) => (
                            <div
                                key={`progress-${index}`}
                                className={`h-1 flex-1 rounded-full transition-all duration-500 ${index <= currentSlide
                                        ? `bg-gradient-to-r ${s.color}`
                                        : "bg-gray-200"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Slide Content */}
            <div className="flex-1 flex items-center justify-center px-4 py-6">
                <div className="max-w-md w-full">
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-rose-100/50">
                        {/* Image or Icon Section */}
                        {slide.image ? (
                            <div className={`relative ${slide.customHeight} overflow-visible flex items-center justify-center px-2`}>
                                <motion.img
                                    key={currentSlide}
                                    src={slide.image}
                                    alt={slide.title}
                                    className="w-full h-full"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                    style={{
                                        imageRendering: '-webkit-optimize-contrast',
                                        objectFit: 'contain',
                                        WebkitFontSmoothing: 'antialiased',
                                        MozOsxFontSmoothing: 'grayscale',
                                        backfaceVisibility: 'hidden',
                                        transform: 'translateZ(0) scale(1.001)',
                                        willChange: 'auto',
                                        filter: 'contrast(1.15) brightness(1.02) saturate(1.1) sharpen(1)',
                                    }}
                                    loading="eager"
                                    draggable={false}
                                />

                                {/* Floating hearts for Welcome slide */}
                                {slide.id === 1 && (
                                    <>
                                        {[...Array(10)].map((_, index) => (
                                            <motion.div
                                                key={`welcome-heart-${index}`}
                                                className="absolute"
                                                style={{
                                                    left: `${10 + (index * 8)}%`,
                                                    bottom: `${(index % 4) * 20}%`,
                                                    filter: 'drop-shadow(0 0 8px rgba(251, 191, 36, 0.6)) drop-shadow(0 0 12px rgba(251, 191, 36, 0.4))'
                                                }}
                                                animate={{
                                                    y: [0, -250],
                                                    x: [0, Math.sin(index) * 15],
                                                    opacity: [0, 0.7, 0.7, 0],
                                                    rotate: [0, index % 2 === 0 ? 360 : -360],
                                                    scale: [0.5, 1, 0.5]
                                                }}
                                                transition={{
                                                    duration: 3.5 + index * 0.3,
                                                    repeat: Infinity,
                                                    delay: index * 0.4,
                                                    ease: "easeInOut"
                                                }}
                                            >
                                                <Heart className="w-3 h-3 text-amber-200 fill-current" />
                                            </motion.div>
                                        ))}
                                    </>
                                )}

                                {/* Floating locks for Private & Secure slide */}
                                {slide.id === 2 && (
                                    <>
                                        {[...Array(8)].map((_, index) => (
                                            <motion.div
                                                key={`lock-${index}`}
                                                className="absolute"
                                                style={{
                                                    left: index % 2 === 0 ? `${8 + index * 6}%` : `${65 + (index % 3) * 10}%`,
                                                    bottom: `${(index % 4) * 22}%`,
                                                    filter: 'drop-shadow(0 0 8px rgba(165, 180, 252, 0.6)) drop-shadow(0 0 12px rgba(165, 180, 252, 0.4))'
                                                }}
                                                animate={{
                                                    y: [0, -280],
                                                    x: [0, Math.cos(index) * 12],
                                                    opacity: [0, 0.8, 0.8, 0],
                                                    rotate: [0, index % 2 === 0 ? 15 : -15, 0],
                                                    scale: [0.5, 1, 0.5]
                                                }}
                                                transition={{
                                                    duration: 4 + index * 0.35,
                                                    repeat: Infinity,
                                                    delay: index * 0.5,
                                                    ease: "easeInOut"
                                                }}
                                            >
                                                <Lock className="w-3 h-3 text-indigo-300 fill-current" />
                                            </motion.div>
                                        ))}
                                    </>
                                )}

                                {/* Floating hearts for Smart Matchmaking slide */}
                                {slide.id === 3 && (
                                    <>
                                        {[...Array(6)].map((_, index) => (
                                            <motion.div
                                                key={`matchmaking-heart-${index}`}
                                                className="absolute"
                                                style={{
                                                    left: index % 2 === 0 ? `${5 + index * 3}%` : `${70 + (index % 3) * 8}%`,
                                                    bottom: `${(index % 4) * 20}%`,
                                                    filter: 'drop-shadow(0 0 10px rgba(232, 121, 249, 0.7)) drop-shadow(0 0 15px rgba(232, 121, 249, 0.5))'
                                                }}
                                                animate={{
                                                    y: [0, -300],
                                                    x: [0, Math.sin(index) * 20],
                                                    opacity: [0, 1, 1, 0],
                                                    rotate: [0, index % 2 === 0 ? 360 : -360],
                                                    scale: [0.6, 1, 0.6]
                                                }}
                                                transition={{
                                                    duration: 4 + index * 0.3,
                                                    repeat: Infinity,
                                                    delay: index * 0.5,
                                                    ease: "easeInOut"
                                                }}
                                            >
                                                <Heart className={`w-4 h-4 ${slide.iconColor} fill-current`} />
                                            </motion.div>
                                        ))}
                                    </>
                                )}

                                {/* Floating cameras for Store Memories Forever slide */}
                                {slide.id === 4 && (
                                    <>
                                        {[...Array(8)].map((_, index) => (
                                            <motion.div
                                                key={`camera-${index}`}
                                                className="absolute"
                                                style={{
                                                    left: index % 2 === 0 ? `${10 + index * 7}%` : `${65 + (index % 3) * 9}%`,
                                                    bottom: `${(index % 4) * 18}%`,
                                                    filter: 'drop-shadow(0 0 8px rgba(251, 207, 232, 0.6)) drop-shadow(0 0 12px rgba(251, 207, 232, 0.4))'
                                                }}
                                                animate={{
                                                    y: [0, -270],
                                                    x: [0, Math.sin(index) * 12],
                                                    opacity: [0, 0.8, 0.8, 0],
                                                    rotate: [0, index % 2 === 0 ? 15 : -15, 0],
                                                    scale: [0.5, 1, 0.5]
                                                }}
                                                transition={{
                                                    duration: 4.2 + index * 0.35,
                                                    repeat: Infinity,
                                                    delay: index * 0.5,
                                                    ease: "easeInOut"
                                                }}
                                            >
                                                <Camera className="w-3 h-3 text-pink-300 fill-current" />
                                            </motion.div>
                                        ))}
                                    </>
                                )}

                                {/* Floating bubbles for Plan Dates Together slide */}
                                {slide.id === 5 && (
                                    <>
                                        {[...Array(8)].map((_, index) => (
                                            <motion.div
                                                key={`bubble-${index}`}
                                                className="absolute"
                                                style={{
                                                    left: index % 2 === 0 ? `${10 + index * 5}%` : `${60 + (index % 4) * 10}%`,
                                                    bottom: `${(index % 3) * 15}%`
                                                }}
                                                animate={{
                                                    y: [0, -350],
                                                    x: [0, Math.cos(index) * 15],
                                                    opacity: [0.3, 0.8, 0.8, 0],
                                                    scale: [0.5, 1.2, 0.5]
                                                }}
                                                transition={{
                                                    duration: 5 + index * 0.4,
                                                    repeat: Infinity,
                                                    delay: index * 0.6,
                                                    ease: "easeInOut"
                                                }}
                                            >
                                                <div className={`w-3 h-3 rounded-full bg-white/40 backdrop-blur-sm border border-white/60`} />
                                            </motion.div>
                                        ))}
                                    </>
                                )}

                                {/* Floating gifts for Surprise with Gifts slide */}
                                {slide.id === 6 && (
                                    <>
                                        {[...Array(8)].map((_, index) => (
                                            <motion.div
                                                key={`gift-${index}`}
                                                className="absolute"
                                                style={{
                                                    left: index % 2 === 0 ? `${12 + index * 7}%` : `${70 + (index % 3) * 8}%`,
                                                    bottom: `${(index % 4) * 20}%`,
                                                    filter: 'drop-shadow(0 0 8px rgba(251, 182, 206, 0.6)) drop-shadow(0 0 12px rgba(251, 182, 206, 0.4))'
                                                }}
                                                animate={{
                                                    y: [0, -260],
                                                    x: [0, Math.sin(index) * 10],
                                                    opacity: [0, 0.8, 0.8, 0],
                                                    rotate: [0, index % 2 === 0 ? 20 : -20, 0],
                                                    scale: [0.5, 1, 0.5]
                                                }}
                                                transition={{
                                                    duration: 3.8 + index * 0.3,
                                                    repeat: Infinity,
                                                    delay: index * 0.45,
                                                    ease: "easeInOut"
                                                }}
                                            >
                                                <Gift className="w-3 h-3 text-pink-300 fill-current" />
                                            </motion.div>
                                        ))}
                                    </>
                                )}


                                {/* Overlay */}
                                {!slide.disableOverlay && (
                                    <div className={`absolute inset-0 bg-gradient-to-t ${slide.color} opacity-30`} />
                                )}

                                {/* Floating Icon */}
                                <motion.div
                                    className="absolute top-4 left-4"
                                    initial={{ y: 0 }}
                                    animate={slide.animated ? { y: -5 } : { y: 0 }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        repeatType: "reverse",
                                        ease: "easeInOut"
                                    }}
                                >
                                    <div className={`w-12 h-12 rounded-xl bg-white/90 backdrop-blur-md flex items-center justify-center shadow-lg`}>
                                        <Icon className={`w-6 h-6 ${slide.iconColor}`} />
                                    </div>
                                </motion.div>
                            </div>
                        ) : (
                            <div className={`h-56 bg-gradient-to-br ${slide.color} flex items-center justify-center`}>
                                <Icon className="w-20 h-20 text-white opacity-90" />
                            </div>
                        )}

                        {/* Content */}
                        <div className="p-6">
                            <div className="mb-5">
                                <motion.h2
                                    key={slide.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="text-3xl font-bold text-gray-900 mb-2"
                                >
                                    {slide.title}
                                </motion.h2>
                                <p className="text-lg font-medium text-gray-600">
                                    {slide.subtitle}
                                </p>
                            </div>

                            <p className="text-base text-gray-600 mb-6 leading-relaxed">
                                {slide.description}
                            </p>

                            {/* Features List */}
                            <div className="space-y-3 mb-6">
                                {slide.features.map((feature, index) => (
                                    <motion.div
                                        key={`${slide.id}-${index}`}
                                        className="flex items-start gap-3"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                    >
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: index * 0.1 + 0.2, type: "spring", stiffness: 200 }}
                                            className={`mt-0.5 w-5 h-5 rounded-full bg-gradient-to-br ${slide.color} flex items-center justify-center flex-shrink-0`}
                                        >
                                            <Heart className="w-3 h-3 text-white fill-white" />
                                        </motion.div>
                                        <p className="text-base text-gray-700 leading-relaxed">{feature}</p>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Navigation */}
                            <div className="flex items-center justify-between pt-5 border-t border-gray-100">
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.6, duration: 0.4 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Button
                                        variant="ghost"
                                        onClick={prevSlide}
                                        disabled={currentSlide === 0}
                                        className="gap-1 text-gray-500 hover:text-gray-900 text-sm px-3 h-10"
                                    >
                                        <ChevronLeft className="w-4 h-4" />
                                        Prev
                                    </Button>
                                </motion.div>

                                <div className="flex gap-2">
                                    {slides.map((s, index) => (
                                        <motion.button
                                            key={`dot-${index}`}
                                            onClick={() => setCurrentSlide(index)}
                                            animate={{
                                                width: index === currentSlide ? 28 : 8,
                                                opacity: index === currentSlide ? 1 : 0.5
                                            }}
                                            className={`h-2 rounded-full ${index === currentSlide
                                                    ? `bg-gradient-to-r ${s.color}`
                                                    : "bg-gray-400"
                                                }`}
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    ))}
                                </div>

                                <motion.div
                                    whileTap={{ scale: 0.95 }}
                                    className="relative"
                                >
                                    <Button
                                        onClick={nextSlide}
                                        className={`gap-2 bg-gradient-to-r ${slide.color} hover:opacity-90 text-gray-900 shadow-md border-0 text-sm px-4 h-10`}
                                    >
                                        {currentSlide === slides.length - 1 ? "Start" : "Next"}
                                        <ChevronRight className="w-4 h-4" />
                                    </Button>

                                    {/* Floating Stars Animation */}
                                    {stars.map((star) => (
                                        <motion.div
                                            key={star.id}
                                            className="absolute top-1/2 left-1/2 pointer-events-none"
                                            initial={{
                                                x: 0,
                                                y: 0,
                                                opacity: 1,
                                                scale: 0
                                            }}
                                            animate={{
                                                x: star.x,
                                                y: star.y - 60,
                                                opacity: 0,
                                                scale: [0, 1, 0.8, 0],
                                                rotate: [0, 180, 360]
                                            }}
                                            transition={{
                                                duration: 1.2,
                                                ease: "easeOut",
                                                delay: star.delay
                                            }}
                                        >
                                            <Sparkles
                                                className={`w-4 h-4 ${slide.iconColor} fill-current`}
                                                style={{
                                                    filter: 'drop-shadow(0 0 4px rgba(255, 215, 0, 0.8))'
                                                }}
                                            />
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </div>
                        </div>
                    </div>

                    {/* Skip Button */}
                    {currentSlide < slides.length - 1 && (
                        <div className="text-center mt-5">
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.4 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button variant="ghost" onClick={onComplete} className="text-gray-400 hover:text-gray-600 text-sm">
                                    Skip Tutorial
                                </Button>
                            </motion.div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

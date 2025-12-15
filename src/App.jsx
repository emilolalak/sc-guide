import { useState } from "react";
import { OnboardingSlides } from "./components/OnboardingSlides";
import { FeatureCards } from "./components/FeatureCards";
import { HowToUseGuide } from "./components/HowToUseGuide";
import { MatchmakingTimeline } from "./components/MatchmakingTimeline";
import { Button } from "./components/ui/button";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "./components/ui/tabs";
import { Heart, Sparkles, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Floating background particles component
function FloatingParticles() {
    const particles = [
        {
            color: "bg-rose-200",
            size: "w-8 h-8 md:w-16 md:h-16",
            delay: 0,
            duration: 15,
        },
        {
            color: "bg-pink-200",
            size: "w-6 h-6 md:w-12 md:h-12",
            delay: 2,
            duration: 18,
        },
        {
            color: "bg-purple-200",
            size: "w-10 h-10 md:w-20 md:h-20",
            delay: 4,
            duration: 20,
        },
        {
            color: "bg-violet-200",
            size: "w-5 h-5 md:w-10 md:h-10",
            delay: 1,
            duration: 16,
        },
        {
            color: "bg-fuchsia-200",
            size: "w-7 h-7 md:w-14 md:h-14",
            delay: 3,
            duration: 17,
        },
        {
            color: "bg-rose-300",
            size: "w-4 h-4 md:w-8 md:h-8",
            delay: 5,
            duration: 19,
        },
    ];

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {particles.map((particle, index) => (
                <motion.div
                    key={`particle-${index}`}
                    className={`absolute rounded-full ${particle.color} ${particle.size} opacity-20 blur-xl`}
                    initial={{
                        x:
                            Math.random() *
                            (typeof window !== "undefined"
                                ? window.innerWidth
                                : 400),
                        y:
                            (typeof window !== "undefined"
                                ? window.innerHeight
                                : 800) + 100,
                    }}
                    animate={{
                        x: [
                            Math.random() *
                            (typeof window !== "undefined"
                                ? window.innerWidth
                                : 400),
                            Math.random() *
                            (typeof window !== "undefined"
                                ? window.innerWidth
                                : 400),
                            Math.random() *
                            (typeof window !== "undefined"
                                ? window.innerWidth
                                : 400),
                        ],
                        y: [
                            (typeof window !== "undefined"
                                ? window.innerHeight
                                : 800) + 100,
                            -100,
                            (typeof window !== "undefined"
                                ? window.innerHeight
                                : 800) + 100,
                        ],
                    }}
                    transition={{
                        duration: particle.duration,
                        delay: particle.delay,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
            ))}
        </div>
    );
}

// Floating hearts component
function FloatingHearts() {
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {[...Array(6)].map((_, index) => (
                <motion.div
                    key={`floating-heart-${index}`}
                    className="absolute"
                    style={{
                        filter:
                            "drop-shadow(0 0 10px rgba(251, 113, 133, 0.7)) drop-shadow(0 0 15px rgba(251, 113, 133, 0.5))",
                    }}
                    initial={{
                        x:
                            Math.random() *
                            (typeof window !== "undefined"
                                ? window.innerWidth
                                : 400),
                        y:
                            (typeof window !== "undefined"
                                ? window.innerHeight
                                : 800) + 50,
                        opacity: 0,
                    }}
                    animate={{
                        y: -100,
                        opacity: [0, 0.6, 0.6, 0],
                        x: [
                            Math.random() *
                            (typeof window !== "undefined"
                                ? window.innerWidth
                                : 400),
                            Math.random() *
                            (typeof window !== "undefined"
                                ? window.innerWidth
                                : 400) +
                            (Math.random() > 0.5 ? 50 : -50),
                        ],
                        rotate: [0, 360],
                        scale: [0.5, 1, 0.5],
                    }}
                    transition={{
                        duration: 8 + index * 0.5,
                        delay: index * 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Heart className="w-3 h-3 md:w-5 md:h-5 text-rose-400 fill-rose-400" />
                </motion.div>
            ))}
        </div>
    );
}

export default function App() {
    const [showOnboarding, setShowOnboarding] = useState(true);
    const [activeTab, setActiveTab] = useState("features");

    if (showOnboarding) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
                <OnboardingSlides
                    onComplete={() => setShowOnboarding(false)}
                />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 relative">
            {/* Floating Background Particles */}
            <FloatingParticles />
            <FloatingHearts />

            {/* Header */}
            <div className="bg-white/80 backdrop-blur-sm border-b border-rose-100 sticky top-0 z-10 relative">
                <div className="max-w-6xl mx-auto px-3 md:px-4 py-3 md:py-4">
                    <div className="flex items-center justify-between">
                        <motion.div
                            className="flex items-center gap-2 md:gap-3"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    rotate: [0, 10, -10, 0],
                                }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 3,
                                    ease: "easeInOut",
                                }}
                                className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-rose-400 to-purple-500 flex items-center justify-center shadow-lg"
                            >
                                <Heart className="w-4 h-4 md:w-5 md:h-5 text-white fill-white" />
                            </motion.div>
                            <div>
                                <h1 className="text-rose-600 text-lg md:text-2xl">
                                    Soft Corner
                                </h1>
                                <motion.p
                                    className="text-gray-500 text-xs md:text-sm hidden sm:block"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    Your Private Space for Special Moments
                                </motion.p>
                            </div>
                        </motion.div>

                        {/* Decorative sparkles */}
                        <motion.div
                            animate={{
                                rotate: [0, 360],
                                scale: [1, 1.2, 1],
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-purple-400" />
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="max-w-6xl mx-auto px-3 md:px-4 py-4 md:py-8 relative z-10"
            >
                {/* Welcome Message */}
                <motion.div
                    initial={{ opacity: 0, y: -20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                        duration: 0.6,
                        type: "spring",
                        stiffness: 100,
                    }}
                    className="text-center mb-6 md:mb-8"
                >
                    <motion.div
                        animate={{
                            y: [0, -10, 0],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <h2 className="text-gray-800 mb-2 text-xl md:text-3xl">
                            Welcome to Your Special Space
                        </h2>
                    </motion.div>
                    <p className="text-gray-600 text-sm md:text-base px-4">
                        Explore features, learn how to use, and understand
                        matchmaking
                    </p>
                </motion.div>

                <Tabs
                    value={activeTab}
                    onValueChange={setActiveTab}
                    className="w-full"
                >
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <TabsList className="grid w-full grid-cols-3 mb-4 md:mb-8 bg-white/80 backdrop-blur-sm shadow-md text-xs md:text-sm">
                            <TabsTrigger
                                value="features"
                                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-rose-100 data-[state=active]:to-pink-100 data-[state=active]:text-rose-700 px-2 md:px-4"
                            >
                                Features
                            </TabsTrigger>
                            <TabsTrigger
                                value="howto"
                                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-100 data-[state=active]:to-violet-100 data-[state=active]:text-purple-700 px-2 md:px-4"
                            >
                                How to Use
                            </TabsTrigger>
                            <TabsTrigger
                                value="timeline"
                                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-fuchsia-100 data-[state=active]:to-pink-100 data-[state=active]:text-fuchsia-700 px-2 md:px-4"
                            >
                                Matchmaking
                            </TabsTrigger>
                        </TabsList>
                    </motion.div>

                    <TabsContent value="features" className="space-y-6">
                        <motion.div
                            key="features-content"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <FeatureCards />
                        </motion.div>
                    </TabsContent>

                    <TabsContent value="howto" className="space-y-6">
                        <motion.div
                            key="howto-content"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <HowToUseGuide />
                        </motion.div>
                    </TabsContent>

                    <TabsContent value="timeline" className="space-y-6">
                        <motion.div
                            key="timeline-content"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <MatchmakingTimeline />
                        </motion.div>
                    </TabsContent>
                </Tabs>

                {/* Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 md:mt-12 text-center"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        style={{ display: "inline-block" }}
                    >
                        <Button
                            onClick={() => setShowOnboarding(true)}
                            variant="outline"
                            className="gap-2 bg-white/80 backdrop-blur-sm border-2 border-rose-200 hover:bg-rose-50 hover:border-rose-300 shadow-md text-xs md:text-sm px-3 md:px-4 py-2"
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.3, 1],
                                    rotate: [0, 10, -10, 0],
                                }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 2,
                                    ease: "easeInOut",
                                }}
                            >
                                <Heart className="w-3 h-3 md:w-4 md:h-4 text-rose-500" />
                            </motion.div>
                            <span className="hidden sm:inline">
                                View Onboarding Again
                            </span>
                            <span className="sm:hidden">Onboarding</span>
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Decorative corner elements - hidden on mobile */}
                <motion.div
                    className="fixed bottom-8 right-8 pointer-events-none z-0 hidden md:block"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 0.3, scale: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                >
                    <motion.div
                        animate={{
                            rotate: 360,
                            scale: [1, 1.1, 1],
                        }}
                        transition={{
                            rotate: {
                                duration: 20,
                                repeat: Infinity,
                                ease: "linear",
                            },
                            scale: {
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            },
                        }}
                        className="w-32 h-32 rounded-full bg-gradient-to-br from-rose-200 to-purple-200 blur-2xl"
                    />
                </motion.div>

                <motion.div
                    className="fixed top-32 left-8 pointer-events-none z-0 hidden md:block"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 0.3, scale: 1 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                >
                    <motion.div
                        animate={{
                            rotate: -360,
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            rotate: {
                                duration: 25,
                                repeat: Infinity,
                                ease: "linear",
                            },
                            scale: {
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            },
                        }}
                        className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-200 to-violet-200 blur-2xl"
                    />
                </motion.div>
            </motion.div>
        </div>
    );
}

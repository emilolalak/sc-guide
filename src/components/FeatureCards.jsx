import {
    Heart,
    Lock,
    Camera,
    Calendar,
    Gift,
    MessageCircle,
    Users,
    Eye,
    EyeOff,
    Shield,
    Trash2,
    Sparkles
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { motion } from "motion/react";

const features = [
    {
        title: "Express Without Regrets",
        description: "Never let your feelings go unsaid. Express emotions privately without pressure or embarrassment.",
        icon: Heart,
        color: "text-rose-500",
        bgColor: "bg-rose-50",
        benefits: ["Private expression", "No fear of rejection", "Safe emotional space"]
    },
    {
        title: "Maximum Privacy",
        description: "Your space is completely secure with multiple layers of protection.",
        icon: Lock,
        color: "text-purple-500",
        bgColor: "bg-purple-50",
        benefits: [
            "Mandatory passcode every time",
            "Screenshot-proof",
            "No sharing or downloading",
            "Hidden from main app"
        ]
    },
    {
        title: "Store Memories Forever",
        description: "Save and cherish special moments that last a lifetime.",
        icon: Camera,
        color: "text-pink-500",
        bgColor: "bg-pink-50",
        benefits: [
            "Photos & videos",
            "Daily notes & Shayari",
            "Special days calendar",
            "Family memories"
        ]
    },
    {
        title: "Private Chat",
        description: "Dedicated private messaging exclusively for you and your partner.",
        icon: MessageCircle,
        color: "text-blue-500",
        bgColor: "bg-blue-50",
        benefits: ["End-to-end privacy", "No screenshots", "Only for matched couples"]
    },
    {
        title: "Plan Dates Together",
        description: "Coordinate romantic dates with mutual planning features.",
        icon: Calendar,
        color: "text-orange-500",
        bgColor: "bg-orange-50",
        benefits: [
            "Select time & place",
            "Activity suggestions",
            "Shared reminders",
            "Mutual confirmation"
        ]
    },
    {
        title: "Gifting Options",
        description: "Surprise your partner with curated gift suggestions.",
        icon: Gift,
        color: "text-violet-500",
        bgColor: "bg-violet-50",
        benefits: ["Curated options", "Special occasions", "Easy surprises"]
    },
    {
        title: "Smart Matchmaking",
        description: "Connect when both are ready with intelligent commitment-based rules.",
        icon: Sparkles,
        color: "text-fuchsia-500",
        bgColor: "bg-fuchsia-50",
        benefits: [
            "Partial: Both add each other",
            "Confirmed: After 24 hours",
            "Unlock couple features",
            "Life Partner option"
        ]
    },
    {
        title: "Privacy Controls",
        description: "Complete control over your identity and visibility.",
        icon: Shield,
        color: "text-emerald-500",
        bgColor: "bg-emerald-50",
        benefits: [
            "Set nicknames",
            "Change profile picture",
            "Use avatars",
            "Block suggestions from specific people"
        ]
    },
    {
        title: "Life Partner Feature",
        description: "Take your relationship to the next level when you're ready.",
        icon: Users,
        color: "text-red-500",
        bgColor: "bg-red-50",
        benefits: [
            "Optional commitment feature",
            "Available after confirmed matchmaking",
            "Mutual agreement required"
        ]
    }
];

export function FeatureCards() {
    return (
        <div>
            <div className="text-center mb-5 px-3">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-gray-900 mb-2 text-2xl font-bold"
                >
                    Why Choose Soft Corner?
                </motion.h2>
                <p className="text-gray-600 text-base">
                    A complete suite of features designed to help you express feelings, store memories, and build meaningful relationships in a safe, private environment.
                </p>
            </div>

            <motion.div
                className="grid grid-cols-1 gap-3"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                    hidden: {},
                    show: {
                        transition: {
                            staggerChildren: 0.08
                        }
                    }
                }}
            >
                {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                        <motion.div
                            key={`feature-${index}`}
                            variants={{
                                hidden: { opacity: 0, y: 30, scale: 0.95 },
                                show: { opacity: 1, y: 0, scale: 1 }
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 100,
                                damping: 15
                            }}
                        >
                            <motion.div
                                whileTap={{ scale: 0.98 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                                <Card className="border-2 hover:shadow-lg transition-shadow duration-300 h-full bg-white/80 backdrop-blur-sm">
                                    <CardHeader className="p-3">
                                        <motion.div
                                            whileTap={{ scale: 1.1, rotate: 10 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                            className={`w-11 h-11 rounded-xl ${feature.bgColor} flex items-center justify-center mb-2 shadow-md`}
                                        >
                                            <Icon className={`w-5 h-5 ${feature.color}`} />
                                        </motion.div>
                                        <CardTitle className="text-gray-900 text-lg">{feature.title}</CardTitle>
                                        <CardDescription className="text-gray-600 text-base">
                                            {feature.description}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="p-3 pt-0">
                                        <motion.div
                                            className="space-y-1.5"
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{ once: true }}
                                            variants={{
                                                hidden: {},
                                                visible: {
                                                    transition: {
                                                        staggerChildren: 0.05
                                                    }
                                                }
                                            }}
                                        >
                                            {feature.benefits.map((benefit, idx) => (
                                                <motion.div
                                                    key={`benefit-${index}-${idx}`}
                                                    className="flex items-center gap-2"
                                                    variants={{
                                                        hidden: { opacity: 0, x: -10 },
                                                        visible: { opacity: 1, x: 0 }
                                                    }}
                                                >
                                                    <motion.div
                                                        className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-rose-400 to-purple-500"
                                                        animate={{
                                                            scale: [1, 1.3, 1],
                                                        }}
                                                        transition={{
                                                            duration: 2,
                                                            delay: idx * 0.2,
                                                            repeat: Infinity,
                                                            ease: "easeInOut"
                                                        }}
                                                    />
                                                    <span className="text-sm text-gray-600">{benefit}</span>
                                                </motion.div>
                                            ))}
                                        </motion.div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </motion.div>
                    );
                })}
            </motion.div>

            {/* Security Highlights */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-6 bg-gradient-to-r from-rose-50 to-purple-50 rounded-xl p-4 border-2 border-rose-100 relative overflow-hidden"
            >
                {/* Decorative background elements */}
                <motion.div
                    className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-rose-200 to-transparent rounded-full blur-3xl opacity-50"
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-purple-200 to-transparent rounded-full blur-3xl opacity-50"
                    animate={{
                        scale: [1, 1.3, 1],
                        rotate: [0, -90, 0],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />

                <div className="text-center mb-4 relative z-10">
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        whileTap={{ scale: 1.1, rotate: 360 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-500 to-purple-500 flex items-center justify-center mx-auto mb-2 shadow-lg"
                    >
                        <Shield className="w-6 h-6 text-white" />
                    </motion.div>
                    <h3 className="text-gray-900 mb-1 text-xl font-bold">Your Privacy is Our Priority</h3>
                    <p className="text-gray-600 text-base px-2">
                        Multiple layers of security ensure your memories and feelings stay private
                    </p>
                </div>

                <motion.div
                    className="grid grid-cols-2 gap-2 relative z-10"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={{
                        hidden: {},
                        show: {
                            transition: {
                                staggerChildren: 0.1
                            }
                        }
                    }}
                >
                    {[
                        { icon: Lock, color: "text-purple-500", label: "Passcode Protected" },
                        { icon: EyeOff, color: "text-rose-500", label: "No Screenshots" },
                        { icon: Shield, color: "text-indigo-500", label: "Hidden Access" },
                        { icon: Trash2, color: "text-orange-500", label: "Secure Deletion" }
                    ].map((item, index) => {
                        const IconComponent = item.icon;
                        return (
                            <motion.div
                                key={`security-${index}`}
                                variants={{
                                    hidden: { opacity: 0, y: 20, scale: 0.8 },
                                    show: { opacity: 1, y: 0, scale: 1 }
                                }}
                                whileTap={{
                                    scale: 0.95
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className="bg-white rounded-lg p-3 text-center shadow-sm"
                            >
                                <motion.div
                                    animate={{
                                        scale: [1, 1.1, 1],
                                    }}
                                    transition={{
                                        duration: 2,
                                        delay: index * 0.3,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                >
                                    <IconComponent className={`w-5 h-5 ${item.color} mx-auto mb-1`} />
                                </motion.div>
                                <motion.p
                                    className="text-sm text-gray-700"
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.1 + 0.2,
                                        ease: "easeOut"
                                    }}
                                >
                                    {item.label}
                                </motion.p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </motion.div>
        </div>
    );
}

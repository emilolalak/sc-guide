import {
    UserPlus,
    Heart,
    Camera,
    Calendar,
    Lock,
    MessageCircle,
    Gift,
    CheckCircle2,
    AlertCircle,
    Clock,
    Eye
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";

const steps = [
    {
        step: 1,
        title: "Set Up Your Passcode",
        description: "Create a secure passcode to protect your Soft Corner. You'll need this every time you access it.",
        icon: Lock,
        color: "text-purple-500",
        bgColor: "bg-purple-50",
        tips: [
            "Choose a memorable but secure code",
            "Don't share your passcode",
            "Required every time you open SC"
        ]
    },
    {
        step: 2,
        title: "Add Someone Special",
        description: "Search for the person you want to connect with using their name or username.",
        icon: UserPlus,
        color: "text-rose-500",
        bgColor: "bg-rose-50",
        tips: [
            "If registered: Add directly",
            "If not registered: They get a notification",
            "Can only add one person at a time"
        ]
    },
    {
        step: 3,
        title: "Wait for Matchmaking",
        description: "When both users add each other, Partial Matchmaking is created instantly.",
        icon: Heart,
        color: "text-pink-500",
        bgColor: "bg-pink-50",
        tips: [
            "Partial: Both add each other",
            "Confirmed: After 24 hours",
            "Unlocks all couple features"
        ]
    },
    {
        step: 4,
        title: "Store Your Memories",
        description: "Start saving photos, videos, notes, and special moments together.",
        icon: Camera,
        color: "text-blue-500",
        bgColor: "bg-blue-50",
        tips: [
            "Upload photos & videos",
            "Write daily notes or Shayari",
            "Mark special days",
            "Create a shared gallery"
        ]
    },
    {
        step: 5,
        title: "Connect & Plan Together",
        description: "Use private chat, plan dates, and explore gifting options.",
        icon: MessageCircle,
        color: "text-emerald-500",
        bgColor: "bg-emerald-50",
        tips: [
            "Private screenshot-proof chat",
            "Plan dates together",
            "Surprise with gifts",
            "Share daily moments"
        ]
    }
];

const timeRules = [
    {
        action: "Add someone (1st Input)",
        rule: "Can change within 24 hours",
        icon: Clock,
        color: "text-blue-500"
    },
    {
        action: "2nd Input (Edit 1)",
        rule: "Next edit allowed after 72 hours",
        icon: Clock,
        color: "text-orange-500"
    },
    {
        action: "3rd Input (Edit 2)",
        rule: "Opens after 96 hours from 1st input",
        icon: Clock,
        color: "text-purple-500"
    },
    {
        action: "4th Input (Edit 3)",
        rule: "Allowed after 7 days of last edit",
        icon: Clock,
        color: "text-rose-500"
    }
];

const beforeMatchmaking = [
    "Save personal notes",
    "Write daily feelings/Shayari",
    "Save precious private memories",
    "Add special days"
];

const afterMatchmaking = [
    "Shared memories (photos, videos, notes)",
    "Private chat",
    "Life Partner feature",
    "Gifting options",
    "Date planner",
    "Shared gallery & special days"
];

export function HowToUseGuide() {
    return (
        <div className="space-y-6">
            {/* Getting Started Steps */}
            <div>
                <div className="text-center mb-5 px-3">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-gray-900 mb-2 text-2xl font-bold"
                    >
                        Getting Started with Soft Corner
                    </motion.h2>
                    <p className="text-gray-600 text-base">
                        Follow these simple steps to start your journey with Soft Corner
                    </p>
                </div>

                <div className="space-y-3">
                    {steps.map((step) => {
                        const Icon = step.icon;
                        return (
                            <div key={step.step} className="flex gap-2">
                                <motion.div
                                    className="flex-shrink-0"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
                                        whileTap={{ scale: 1.05 }}
                                        animate={{
                                            boxShadow: [
                                                "0 0 0 0 rgba(0, 0, 0, 0)",
                                                "0 0 0 4px rgba(0, 0, 0, 0.03)",
                                                "0 0 0 0 rgba(0, 0, 0, 0)"
                                            ]
                                        }}
                                        transition={{
                                            boxShadow: {
                                                duration: 2.5,
                                                repeat: Infinity,
                                                delay: step.step * 0.4
                                            }
                                        }}
                                        className={`w-10 h-10 rounded-full ${step.bgColor} flex items-center justify-center shadow-md`}
                                    >
                                        <span className={`${step.color} text-sm font-bold`}>{step.step}</span>
                                    </motion.div>
                                </motion.div>
                                <motion.div
                                    className="flex-1"
                                    whileTap={{ x: 3 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                >
                                    <Card className="flex-1 bg-white/80 backdrop-blur-sm">
                                        <CardHeader className="p-3">
                                            <div className="flex items-start gap-2">
                                                <motion.div
                                                    whileTap={{ scale: 1.15, rotate: 10 }}
                                                    animate={{
                                                        y: [0, -4, 0]
                                                    }}
                                                    transition={{
                                                        y: {
                                                            duration: 2,
                                                            delay: step.step * 0.3,
                                                            repeat: Infinity,
                                                            ease: "easeInOut"
                                                        }
                                                    }}
                                                    className={`w-10 h-10 rounded-xl ${step.bgColor} flex items-center justify-center shadow-md`}
                                                >
                                                    <Icon className={`w-5 h-5 ${step.color}`} />
                                                </motion.div>
                                                <div className="flex-1">
                                                    <CardTitle className="text-gray-900 text-lg">{step.title}</CardTitle>
                                                    <CardDescription className="text-gray-600 mt-0.5 text-sm">
                                                        {step.description}
                                                    </CardDescription>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="p-3 pt-0">
                                            <div className="space-y-1.5">
                                                {step.tips.map((tip, idx) => (
                                                    <div key={`tip-${step.step}-${idx}`} className="flex items-start gap-2">
                                                        <CheckCircle2 className={`w-4 h-4 ${step.color} mt-0.5 flex-shrink-0`} />
                                                        <span className="text-sm text-gray-600">{tip}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Before and After Matchmaking */}
            <motion.div
                className="grid grid-cols-1 gap-3"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                    hidden: {},
                    visible: {
                        transition: {
                            staggerChildren: 0.2
                        }
                    }
                }}
            >
                <motion.div
                    variants={{
                        hidden: { opacity: 0, x: -30 },
                        visible: { opacity: 1, x: 0 }
                    }}
                    whileTap={{
                        scale: 0.98
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                >
                    <Card className="border-2 border-orange-200 bg-orange-50/50 bg-white/60 backdrop-blur-sm">
                        <CardHeader className="p-3">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                                className="flex items-center gap-2 mb-1.5"
                            >
                                <Eye className="w-4 h-4 text-orange-500" />
                                <Badge variant="outline" className="border-orange-300 text-orange-700 text-xs">
                                    Before Matchmaking
                                </Badge>
                            </motion.div>
                            <CardTitle className="text-gray-900 text-lg">What You Can Do Solo</CardTitle>
                            <CardDescription className="text-gray-600 text-sm">
                                Even without matchmaking, you can use SC for personal journaling
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-3 pt-0">
                            <div className="space-y-2">
                                {beforeMatchmaking.map((feature, idx) => (
                                    <motion.div
                                        key={`before-${idx}`}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.3, delay: 0.1 + (idx * 0.1) }}
                                        className="flex items-start gap-2"
                                    >
                                        <CheckCircle2 className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                                        <span className="text-sm text-gray-700">{feature}</span>
                                    </motion.div>
                                ))}
                            </div>
                            <Alert className="mt-3 border-orange-300 bg-orange-50">
                                <AlertCircle className="h-4 w-4 text-orange-600" />
                                <AlertDescription className="text-sm text-orange-700">
                                    You cannot see or share with the other person until matchmaking is confirmed
                                </AlertDescription>
                            </Alert>
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div
                    variants={{
                        hidden: { opacity: 0, x: 30 },
                        visible: { opacity: 1, x: 0 }
                    }}
                    whileTap={{
                        scale: 0.98
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                >
                    <Card className="border-2 border-emerald-200 bg-emerald-50/50 bg-white/60 backdrop-blur-sm">
                        <CardHeader className="p-3">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="flex items-center gap-2 mb-1.5"
                            >
                                <Heart className="w-4 h-4 text-emerald-500 fill-emerald-500" />
                                <Badge variant="outline" className="border-emerald-300 text-emerald-700 text-xs">
                                    After Matchmaking
                                </Badge>
                            </motion.div>
                            <CardTitle className="text-gray-900 text-lg">Unlocked Features</CardTitle>
                            <CardDescription className="text-gray-600 text-sm">
                                All couple features unlock after confirmed matchmaking
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-3 pt-0">
                            <div className="space-y-2">
                                {afterMatchmaking.map((feature, idx) => (
                                    <motion.div
                                        key={`after-${idx}`}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.3, delay: 0.2 + (idx * 0.1) }}
                                        className="flex items-start gap-2"
                                    >
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                                        <span className="text-sm text-gray-700">{feature}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </motion.div>

            {/* Time Rules */}
            <div>
                <div className="text-center mb-4 px-3">
                    <h3 className="text-gray-900 mb-1 text-xl font-bold">Important Time Rules</h3>
                    <p className="text-gray-600 text-base">
                        These rules ensure commitment and protect emotions
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                    whileTap={{
                        scale: 0.98
                    }}
                >
                    <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 bg-white/60 backdrop-blur-sm">
                        <CardHeader className="p-3">
                            <CardTitle className="text-gray-900 text-lg">Editing Rules for Added Person</CardTitle>
                            <CardDescription className="text-gray-600 text-sm">
                                You cannot change the person you added randomly. Time-based rules apply.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-3 pt-0">
                            <div className="space-y-2">
                                {timeRules.map((rule, idx) => {
                                    const Icon = rule.icon;
                                    return (
                                        <motion.div
                                            key={`rule-${idx}`}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                                            className="flex items-start gap-2 p-2 bg-white rounded-lg"
                                        >
                                            <Icon className={`w-5 h-5 ${rule.color} mt-0.5 flex-shrink-0`} />
                                            <div className="flex-1">
                                                <p className="text-gray-900 text-base">{rule.action}</p>
                                                <p className="text-sm text-gray-600 mt-0.5">{rule.rule}</p>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            <Alert className="mt-3 border-purple-300 bg-purple-50">
                                <AlertCircle className="h-4 w-4 text-purple-600" />
                                <AlertTitle className="text-purple-900 text-base">Why These Rules?</AlertTitle>
                                <AlertDescription className="text-sm text-purple-700">
                                    To reduce random changes, protect emotions, and maintain commitment and seriousness in relationships.
                                </AlertDescription>
                            </Alert>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            {/* Removal Process */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                whileTap={{
                    scale: 0.98
                }}
            >
                <Card className="border-2 border-red-200 bg-red-50/50 bg-white/60 backdrop-blur-sm">
                    <CardHeader className="p-3">
                        <CardTitle className="text-gray-900 text-lg">What Happens When You Remove Someone?</CardTitle>
                        <CardDescription className="text-gray-600 text-sm">
                            Important information about the removal process
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-3 pt-0">
                        <motion.div
                            className="space-y-2"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={{
                                visible: { transition: { staggerChildren: 0.15 } }
                            }}
                        >
                            <motion.div
                                className="flex items-start gap-2"
                                variants={{
                                    hidden: { opacity: 0, x: -20 },
                                    visible: { opacity: 1, x: 0 }
                                }}
                            >
                                <motion.div
                                    className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0"
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                                >
                                    <span className="text-red-600 text-sm">1</span>
                                </motion.div>
                                <div>
                                    <p className="text-gray-900 text-base">24-Hour Grace Period Starts</p>
                                    <p className="text-sm text-gray-600 mt-0.5">Data is hidden for both users during this time</p>
                                </div>
                            </motion.div>

                            <motion.div
                                className="flex items-start gap-2"
                                variants={{
                                    hidden: { opacity: 0, x: -20 },
                                    visible: { opacity: 1, x: 0 }
                                }}
                            >
                                <div className="w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                                    <span className="text-orange-600 text-sm">2</span>
                                </div>
                                <div>
                                    <p className="text-gray-900 text-base">You Can Cancel Removal</p>
                                    <p className="text-sm text-gray-600 mt-0.5">Within 24 hours, all data becomes visible again if you cancel</p>
                                </div>
                            </motion.div>

                            <motion.div
                                className="flex items-start gap-2"
                                variants={{
                                    hidden: { opacity: 0, x: -20 },
                                    visible: { opacity: 1, x: 0 }
                                }}
                            >
                                <div className="w-7 h-7 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0">
                                    <span className="text-rose-600 text-sm">3</span>
                                </div>
                                <div>
                                    <p className="text-gray-900 text-base">After 24 Hours - Permanent Deletion</p>
                                    <p className="text-sm text-gray-600 mt-0.5">Matchmaking ends, all posts/notes/photos/videos are permanently deleted</p>
                                </div>
                            </motion.div>

                            <motion.div
                                variants={{
                                    hidden: { opacity: 0, y: 10 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                            >
                                <Alert className="border-red-300 bg-red-50">
                                    <AlertCircle className="h-4 w-4 text-red-600" />
                                    <AlertDescription className="text-sm text-red-700">
                                        <strong>Warning:</strong> Deleted data cannot be recovered. Both users will receive notifications for every action.
                                    </AlertDescription>
                                </Alert>
                            </motion.div>
                        </motion.div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}

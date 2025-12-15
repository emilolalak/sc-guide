import {
    UserPlus,
    Heart,
    Clock,
    CheckCircle2,
    Users,
    Sparkles,
    Lock,
    Unlock,
    Gift,
    Calendar,
    MessageCircle,
    Camera
} from "lucide-react";
import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";

const timelineSteps = [
    {
        stage: "Step 1",
        title: "You Add Someone",
        description: "Search and add the person you want to connect with",
        icon: UserPlus,
        color: "text-blue-500",
        bgColor: "bg-blue-50",
        borderColor: "border-blue-200",
        status: "initial",
        details: [
            "Search by name or username",
            "If registered: Add directly",
            "If not: They get a notification to join",
            "You can change within 24 hours"
        ]
    },
    {
        stage: "Step 2",
        title: "They Add You Back",
        description: "The other person also adds you to their Soft Corner",
        icon: Heart,
        color: "text-rose-500",
        bgColor: "bg-rose-50",
        borderColor: "border-rose-200",
        status: "waiting",
        details: [
            "Both must add each other",
            "Can happen anytime",
            "No time limit for this step"
        ]
    },
    {
        stage: "Step 3",
        title: "Partial Matchmaking Created",
        description: "Instant creation when both add each other",
        icon: Sparkles,
        color: "text-purple-500",
        bgColor: "bg-purple-50",
        borderColor: "border-purple-200",
        status: "partial",
        details: [
            "Created instantly",
            "24-hour waiting period begins",
            "Limited features unlock",
            "Can still cancel or remove"
        ]
    },
    {
        stage: "Step 4",
        title: "Confirmed Matchmaking",
        description: "After 24 hours, full features unlock",
        icon: CheckCircle2,
        color: "text-emerald-500",
        bgColor: "bg-emerald-50",
        borderColor: "border-emerald-200",
        status: "confirmed",
        details: [
            "Happens after 24 hours",
            "If neither removes the other",
            "All couple features unlock",
            "Can proceed to Life Partner"
        ]
    },
    {
        stage: "Optional",
        title: "Life Partner",
        description: "Take your relationship to the next level",
        icon: Users,
        color: "text-fuchsia-500",
        bgColor: "bg-fuchsia-50",
        borderColor: "border-fuchsia-200",
        status: "optional",
        details: [
            "Available after confirmed matchmaking",
            "Mutual agreement required",
            "Signifies serious commitment",
            "Optional feature - not mandatory"
        ]
    }
];

const unlockedFeatures = [
    {
        category: "Before Confirmed Matchmaking",
        locked: true,
        features: [
            { name: "Personal notes", icon: Camera, available: true },
            { name: "Daily feelings/Shayari", icon: Camera, available: true },
            { name: "Private memories", icon: Camera, available: true },
            { name: "Special days (personal)", icon: Calendar, available: true },
            { name: "Shared memories", icon: Camera, available: false },
            { name: "Private chat", icon: MessageCircle, available: false },
            { name: "Date planner", icon: Calendar, available: false },
            { name: "Gifting", icon: Gift, available: false }
        ]
    },
    {
        category: "After Confirmed Matchmaking",
        locked: false,
        features: [
            { name: "Shared gallery", icon: Camera, available: true },
            { name: "Private chat", icon: MessageCircle, available: true },
            { name: "Date planner", icon: Calendar, available: true },
            { name: "Gifting options", icon: Gift, available: true },
            { name: "Life Partner feature", icon: Users, available: true },
            { name: "Shared special days", icon: Calendar, available: true }
        ]
    }
];

export function MatchmakingTimeline() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center px-3">
                <motion.h2
                    className="text-gray-900 mb-2 text-2xl font-bold"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Understanding Matchmaking
                </motion.h2>
                <p className="text-base text-gray-600">
                    Learn how the matchmaking process works and what features unlock at each stage
                </p>
            </div>

            {/* Timeline */}
            <div className="relative">
                <div className="space-y-3">
                    {timelineSteps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={`timeline-${index}`}
                                className="relative"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div>
                                    <motion.div
                                        whileTap={{
                                            scale: 0.98
                                        }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    >
                                        <Card className={`border-2 ${step.borderColor} bg-white/80 backdrop-blur-sm`}>
                                            <CardHeader className="p-3">
                                                <div className="flex items-start gap-2">
                                                    <motion.div
                                                        className={`w-11 h-11 rounded-lg ${step.bgColor} flex items-center justify-center flex-shrink-0`}
                                                        initial={{ scale: 0, rotate: -180 }}
                                                        whileInView={{ scale: 1, rotate: 0 }}
                                                        viewport={{ once: true }}
                                                        transition={{
                                                            type: "spring",
                                                            stiffness: 260,
                                                            damping: 20,
                                                            delay: index * 0.1 + 0.1
                                                        }}
                                                        whileTap={{ scale: 1.05, rotate: 10 }}
                                                    >
                                                        <Icon className={`w-5 h-5 ${step.color}`} />
                                                    </motion.div>
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <motion.div
                                                                initial={{ opacity: 0, y: 10 }}
                                                                whileInView={{ opacity: 1, y: 0 }}
                                                                viewport={{ once: true }}
                                                                transition={{ delay: 0.2, duration: 0.4 }}
                                                            >
                                                                <Badge variant="outline" className={`${step.borderColor} text-xs`}>
                                                                    {step.stage}
                                                                </Badge>
                                                            </motion.div>
                                                            {step.status === 'optional' && (
                                                                <Badge variant="secondary" className="bg-gray-100 text-xs">Optional</Badge>
                                                            )}
                                                        </div>
                                                        <CardTitle className="text-gray-900 text-lg">{step.title}</CardTitle>
                                                        <CardDescription className="text-gray-600 mt-0.5 text-sm">
                                                            {step.description}
                                                        </CardDescription>
                                                    </div>
                                                </div>
                                            </CardHeader>
                                            <CardContent className="p-3 pt-0">
                                                <div className="space-y-1.5">
                                                    {step.details.map((detail, idx) => (
                                                        <div key={idx} className="flex items-start gap-2">
                                                            <div className={`w-1.5 h-1.5 rounded-full ${step.bgColor} mt-1.5 flex-shrink-0`} />
                                                            <span className="text-sm text-gray-600">{detail}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Matchmaking Types Comparison */}
            <motion.div
                className="grid grid-cols-1 gap-3"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={{
                    hidden: {},
                    show: {
                        transition: {
                            staggerChildren: 0.2
                        }
                    }
                }}
            >
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
                    <Card className="border-2 border-purple-200 bg-purple-50/50">
                        <CardHeader className="p-3">
                            <div className="flex items-center gap-2 mb-1">
                                <motion.div
                                    className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center"
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 }}
                                    whileTap={{ scale: 1.05, rotate: 20 }}
                                >
                                    <Clock className="w-4 h-4 text-purple-600" />
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 }}
                                >
                                    <CardTitle className="text-gray-900 text-lg">Partial Matchmaking</CardTitle>
                                    <CardDescription className="text-gray-600 text-sm">Initial 24-hour period</CardDescription>
                                </motion.div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-3 pt-0">
                            <motion.div
                                className="space-y-2"
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true }}
                                variants={{
                                    hidden: {},
                                    show: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } }
                                }}
                            >
                                <motion.div variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }} className="flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-gray-700">Created instantly when both add each other</span>
                                </motion.div>
                                <motion.div variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }} className="flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-gray-700">24-hour waiting period</span>
                                </motion.div>
                                <motion.div variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }} className="flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-gray-700">Either can remove during this time</span>
                                </motion.div>
                                <motion.div variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }} className="flex items-start gap-2">
                                    <Lock className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-gray-700">Limited features available</span>
                                </motion.div>
                            </motion.div>
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
                    <Card className="border-2 border-emerald-200 bg-emerald-50/50">
                        <CardHeader className="p-3">
                            <div className="flex items-center gap-2 mb-1">
                                <motion.div
                                    className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center"
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 }}
                                    whileTap={{ scale: 1.05, rotate: 20 }}
                                >
                                    <Unlock className="w-4 h-4 text-emerald-600" />
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 }}
                                >
                                    <CardTitle className="text-gray-900 text-lg">Confirmed Matchmaking</CardTitle>
                                    <CardDescription className="text-gray-600 text-sm">After 24 hours</CardDescription>
                                </motion.div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-3 pt-0">
                            <motion.div
                                className="space-y-2"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                transition={{ delay: 0.5, staggerChildren: 0.1 }}
                            >
                                <motion.div
                                    variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}
                                    className="flex items-start gap-2"
                                >
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-gray-700">If neither user removes the other</span>
                                </motion.div>
                                <motion.div
                                    variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}
                                    className="flex items-start gap-2"
                                >
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-gray-700">All couple features unlock</span>
                                </motion.div>
                                <motion.div
                                    variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}
                                    className="flex items-start gap-2"
                                >
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-gray-700">Can proceed to Life Partner</span>
                                </motion.div>
                                <motion.div
                                    variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}
                                    className="flex items-start gap-2"
                                >
                                    <Unlock className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-gray-700">Full access to all features</span>
                                </motion.div>
                            </motion.div>
                        </CardContent>
                    </Card>
                </motion.div>
            </motion.div>

            {/* Feature Unlock Comparison */}
            <div>
                <h3 className="text-gray-900 mb-3 text-center text-xl font-bold">Feature Availability</h3>
                <div className="grid grid-cols-1 gap-3">
                    {unlockedFeatures.map((category, idx) => (
                        <Card key={idx} className={`border-2 ${category.locked ? 'border-orange-200 bg-orange-50/30' : 'border-emerald-200 bg-emerald-50/30'}`}>
                            <CardHeader className="p-3">
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <CardTitle className="text-gray-900 flex items-center gap-2 text-lg">
                                        {category.locked ? (
                                            <Lock className="w-5 h-5 text-orange-500" />
                                        ) : (
                                            <Unlock className="w-5 h-5 text-emerald-500" />
                                        )}
                                        {category.category}
                                    </CardTitle>
                                </motion.div>
                            </CardHeader>
                            <CardContent className="p-3 pt-0">
                                <div className="space-y-2">
                                    {category.features.map((feature, featureIdx) => {
                                        const FeatureIcon = feature.icon;
                                        return (
                                            <div
                                                key={featureIdx}
                                                className={`flex items-center justify-between p-2 rounded-lg ${feature.available
                                                        ? 'bg-white border border-emerald-100'
                                                        : 'bg-gray-50 border border-gray-200'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-2">
                                                    <FeatureIcon className={`w-4 h-4 ${feature.available ? 'text-emerald-500' : 'text-gray-400'}`} />
                                                    <span className={`text-sm ${feature.available ? 'text-gray-700' : 'text-gray-500'}`}>
                                                        {feature.name}
                                                    </span>
                                                </div>
                                                {feature.available ? (
                                                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                                                ) : (
                                                    <Lock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Important Notes */}
            <motion.div
                className="space-y-3"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ staggerChildren: 0.15 }}
            >
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                    <Alert className="border-blue-200 bg-blue-50">
                        <Sparkles className="h-4 w-4 text-blue-600" />
                        <AlertTitle className="text-blue-900 text-base">About Partial Matchmaking</AlertTitle>
                        <AlertDescription className="text-sm text-blue-700">
                            Partial matchmaking is created instantly when both users add each other. It's the first step towards building your connection.
                        </AlertDescription>
                    </Alert>
                </motion.div>

                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                    <Alert className="border-emerald-200 bg-emerald-50">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <AlertTitle className="text-emerald-900 text-base">About Confirmed Matchmaking</AlertTitle>
                        <AlertDescription className="text-sm text-emerald-700">
                            After 24 hours of partial matchmaking, if neither user changes or removes the other, it becomes confirmed matchmaking. All couple features then unlock automatically.
                        </AlertDescription>
                    </Alert>
                </motion.div>

                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                    <Alert className="border-fuchsia-200 bg-fuchsia-50">
                        <Users className="h-4 w-4 text-fuchsia-600" />
                        <AlertTitle className="text-fuchsia-900 text-base">About Life Partner Feature</AlertTitle>
                        <AlertDescription className="text-sm text-fuchsia-700">
                            The Life Partner feature is optional and becomes available only after confirmed matchmaking. It allows couples to signify their commitment to marriage or a long-term future together.
                        </AlertDescription>
                    </Alert>
                </motion.div>
            </motion.div>
        </div>
    );
}

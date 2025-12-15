import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export function InteractiveBackground() {
    const shapes = [
        { type: "circle", size: 40, color: "bg-rose-200/30", x: "10%", y: "20%" },
        { type: "circle", size: 60, color: "bg-pink-200/30", x: "80%", y: "15%" },
        { type: "circle", size: 50, color: "bg-purple-200/30", x: "15%", y: "70%" },
        { type: "circle", size: 45, color: "bg-violet-200/30", x: "85%", y: "75%" },
        { type: "circle", size: 35, color: "bg-fuchsia-200/30", x: "50%", y: "40%" },
    ];

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {/* Floating geometric shapes */}
            {shapes.map((shape, index) => (
                <motion.div
                    key={`shape-${index}`}
                    className={`absolute ${shape.color} rounded-full blur-2xl`}
                    style={{
                        width: shape.size,
                        height: shape.size,
                        left: shape.x,
                        top: shape.y,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        x: [0, index % 2 === 0 ? 20 : -20, 0],
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8 + index * 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.5,
                    }}
                />
            ))}

            {/* Sparkle effects */}
            {[...Array(5)].map((_, index) => (
                <motion.div
                    key={`sparkle-${index}`}
                    className="absolute"
                    style={{
                        left: `${15 + index * 20}%`,
                        top: `${10 + index * 15}%`,
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 3,
                        delay: index * 0.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Sparkles className="w-4 h-4 text-purple-300" />
                </motion.div>
            ))}

            {/* Gentle wave effect at bottom */}
            <motion.div
                className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-rose-100/20 to-transparent"
                animate={{
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </div>
    );
}

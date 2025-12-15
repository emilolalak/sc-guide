import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function ConfettiEffect({ trigger, duration = 3000 }) {
    const [show, setShow] = useState(false);

    useEffect(() => {
        if (trigger) {
            setShow(true);
            const timer = setTimeout(() => setShow(false), duration);
            return () => clearTimeout(timer);
        }
    }, [trigger, duration]);

    if (!show) return null;

    const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        color: [
            "bg-rose-400",
            "bg-pink-400",
            "bg-purple-400",
            "bg-violet-400",
            "bg-fuchsia-400",
            "bg-red-400",
        ][i % 6],
        x: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 2 + Math.random() * 2,
    }));

    return (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {confettiPieces.map((piece) => (
                <motion.div
                    key={piece.id}
                    className={`absolute w-2 h-2 ${piece.color} rounded-sm`}
                    initial={{
                        x: `${piece.x}vw`,
                        y: -20,
                        rotate: 0,
                        opacity: 1,
                    }}
                    animate={{
                        y: "100vh",
                        rotate: 720,
                        opacity: 0,
                    }}
                    transition={{
                        duration: piece.duration,
                        delay: piece.delay,
                        ease: "easeIn",
                    }}
                />
            ))}
        </div>
    );
}

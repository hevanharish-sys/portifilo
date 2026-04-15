import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TypingTextProps {
    text: string;
    speed?: number;
    delay?: number;
    className?: string;
    onComplete?: () => void;
    cursor?: boolean;
}

const TypingText: React.FC<TypingTextProps> = ({
    text,
    speed = 100,
    delay = 0,
    className = "",
    onComplete,
    cursor = true
}) => {
    const [displayedText, setDisplayedText] = useState("");
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        let timeoutId: number;
        let currentIndex = 0;

        const startTyping = () => {
            if (currentIndex < text.length) {
                setDisplayedText(text.slice(0, currentIndex + 1));
                currentIndex++;
                timeoutId = window.setTimeout(startTyping, speed);
            } else {
                setIsComplete(true);
                if (onComplete) onComplete();
            }
        };

        const initialDelay = window.setTimeout(startTyping, delay);

        return () => {
            clearTimeout(initialDelay);
            clearTimeout(timeoutId);
        };
    }, [text, speed, delay, onComplete]);

    return (
        <span className={className}>
            {displayedText}
            {cursor && !isComplete && (
                <motion.span
                    animate={{ opacity: [1, 1, 0, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "linear", times: [0, 0.5, 0.5, 1] }}
                    className="inline-block w-[0.1em] h-[1em] bg-current ml-1 align-middle"
                />
            )}
        </span>
    );
};

export default TypingText;

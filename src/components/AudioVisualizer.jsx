import React from 'react';
import { motion } from 'framer-motion';

const AudioVisualizer = ({ isPlaying }) => {
    const bars = 20;

    return (
        <div className="flex items-end justify-center gap-1 h-32 w-full bg-black/20 rounded-xl p-4 border border-white/5 backdrop-blur-sm">
            {Array.from({ length: bars }).map((_, i) => (
                <motion.div
                    key={i}
                    className="w-2 bg-gradient-to-t from-neon-blue to-neon-purple rounded-t-full"
                    animate={
                        isPlaying
                            ? {
                                height: [
                                    `${Math.random() * 20 + 10}%`,
                                    `${Math.random() * 80 + 20}%`,
                                    `${Math.random() * 20 + 10}%`,
                                ],
                            }
                            : { height: '10%' }
                    }
                    transition={{
                        duration: 0.5,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        ease: 'linear',
                        delay: i * 0.05,
                    }}
                />
            ))}
        </div>
    );
};

export default AudioVisualizer;

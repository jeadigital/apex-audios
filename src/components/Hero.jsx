import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Play } from 'lucide-react';

const Hero = () => {
    return (
        <div className="relative overflow-hidden min-h-[calc(100vh-64px)] flex items-center justify-center">
            {/* Background gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-neon-purple/20 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 right-0 w-[600px] h-[500px] bg-neon-blue/10 rounded-full blur-[100px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                        Create Music with
                        <span className="block mt-2 bg-gradient-to-r from-neon-blue via-purple-500 to-neon-purple bg-clip-text text-transparent">
                            Artificial Intelligence
                        </span>
                    </h1>

                    <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Unleash your creativity with Apex Audios. Generate studio-quality tracks,
                        remix stems, and explore new sonic landscapes in seconds.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            to="/create"
                            className="group px-8 py-4 bg-white text-brand-black rounded-full font-bold text-lg hover:bg-gray-100 transition-all flex items-center gap-2"
                        >
                            Start Creating
                            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <button className="px-8 py-4 rounded-full font-bold text-lg border border-white/20 hover:bg-white/5 transition-all flex items-center gap-2">
                            <Play size={18} fill="currentColor" />
                            Listen Demo
                        </button>
                    </div>
                </motion.div>

                {/* Floating elements animation mock */}
                <motion.div
                    className="mt-20 relative w-full max-w-4xl mx-auto h-40 hidden md:block"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                >
                    <div className="absolute left-10 top-5 p-3 bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-neon-blue/20 flex items-center justify-center text-neon-blue">🎵</div>
                        <div>
                            <div className="text-sm font-bold">Synth Wave</div>
                            <div className="text-xs text-gray-400">Generated 2m ago</div>
                        </div>
                    </div>

                    <div className="absolute right-10 bottom-5 p-3 bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-neon-purple/20 flex items-center justify-center text-neon-purple">🎹</div>
                        <div>
                            <div className="text-sm font-bold">Lofi Beats</div>
                            <div className="text-xs text-gray-400">Generated 5m ago</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;

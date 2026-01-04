import React, { useState } from 'react';
import { Play, Pause, Square, Sliders, Mic, Music, Layers, Settings, Share2, Download } from 'lucide-react';
import AudioVisualizer from './AudioVisualizer';
import clsx from 'clsx';

const CreationInterface = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [activeInstrument, setActiveInstrument] = useState('synth');

    const instruments = [
        { id: 'synth', name: 'Synthesizer', icon: Music },
        { id: 'drums', name: 'Drum Machine', icon: Layers },
        { id: 'vocals', name: 'AI Vocals', icon: Mic },
    ];

    return (
        <div className="flex h-[calc(100vh-64px)]">
            {/* Sidebar Instruments */}
            <div className="w-64 bg-brand-black border-r border-white/10 p-4 flex flex-col gap-2">
                <h2 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4">Instruments</h2>
                {instruments.map((inst) => (
                    <button
                        key={inst.id}
                        onClick={() => setActiveInstrument(inst.id)}
                        className={clsx(
                            'flex items-center gap-3 p-3 rounded-xl transition-all',
                            activeInstrument === inst.id
                                ? 'bg-neon-blue/10 text-neon-blue border border-neon-blue/20'
                                : 'hover:bg-white/5 text-gray-300'
                        )}
                    >
                        <inst.icon size={20} />
                        <span className="font-medium">{inst.name}</span>
                    </button>
                ))}

                <div className="mt-auto">
                    <div className="p-4 bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-xl border border-white/5">
                        <h3 className="text-sm font-bold mb-1">Pro Features</h3>
                        <p className="text-xs text-gray-400 mb-3">Unlock advanced AI models</p>
                        <button className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold">Upgrade</button>
                    </div>
                </div>
            </div>

            {/* Main Workspace */}
            <div className="flex-1 flex flex-col bg-brand-black/50">
                {/* Toolbar */}
                <div className="h-16 border-b border-white/10 flex items-center justify-between px-6">
                    <div className="flex items-center gap-4">
                        <h2 className="text-lg font-bold">Untitled Project</h2>
                        <span className="text-xs px-2 py-1 bg-white/5 rounded text-gray-400">120 BPM</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-white/5 rounded-full text-gray-400 hover:text-white"><Settings size={20} /></button>
                        <button className="p-2 hover:bg-white/5 rounded-full text-gray-400 hover:text-white"><Share2 size={20} /></button>
                        <button className="px-4 py-2 bg-neon-purple/20 text-neon-purple hover:bg-neon-purple/30 rounded-lg text-sm font-bold flex items-center gap-2">
                            <Download size={16} /> Export
                        </button>
                    </div>
                </div>

                {/* Visualizer Area */}
                <div className="flex-1 p-8 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-brand-black/90 to-brand-black -z-10" />

                    <div className="w-full max-w-3xl">
                        <AudioVisualizer isPlaying={isPlaying} />

                        {/* Timeline Mockup */}
                        <div className="mt-8 space-y-2">
                            {[1, 2, 3].map((track) => (
                                <div key={track} className="h-12 bg-white/5 rounded-lg flex items-center overflow-hidden border border-white/5">
                                    <div className="w-20 h-full border-r border-white/5 flex items-center justify-center text-xs text-gray-500">Track {track}</div>
                                    <div className="flex-1 relative">
                                        <div className="absolute top-2 left-10 w-40 h-8 bg-neon-blue/20 rounded border border-neon-blue/30"></div>
                                        <div className="absolute top-2 left-60 w-60 h-8 bg-neon-purple/20 rounded border border-neon-purple/30"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Playback Controls */}
                <div className="h-24 bg-brand-black border-t border-white/10 flex items-center justify-center gap-6">
                    <button className="p-3 hover:bg-white/5 rounded-full text-gray-400 hover:text-white"><Sliders size={20} /></button>

                    <div className="flex items-center gap-4">
                        <button onClick={() => setIsPlaying(false)} className="p-3 hover:bg-white/10 rounded-full"><Square fill="currentColor" size={16} /></button>
                        <button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="p-4 bg-white text-black rounded-full hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                        >
                            {isPlaying ? <Pause fill="currentColor" size={24} /> : <Play pl={1} fill="currentColor" size={24} />}
                        </button>
                        <button className="p-3 hover:bg-white/10 rounded-full"><Play size={20} fill="currentColor" className="opacity-50" /></button>
                    </div>

                    <div className="w-32">
                        {/* Volume slider mock */}
                        <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                            <div className="h-full w-2/3 bg-white"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreationInterface;

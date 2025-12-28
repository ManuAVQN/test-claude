import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { Bot, MessageSquare, Sparkles } from 'lucide-react';

const AI = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
       <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-6">Artificial Intelligence</h1>
            <p className="text-slate-400">
                Deploy autonomous agents that learn, adapt, and execute complex tasks.
            </p>
       </div>

       <GlassCard className="p-8">
           <div className="flex items-start gap-6">
               <div className="bg-gradient-to-br from-primary to-secondary p-4 rounded-full shadow-lg">
                   <Bot className="w-8 h-8 text-white" />
               </div>
               <div className="space-y-4 flex-1">
                   <h2 className="text-2xl font-bold text-white">Neural Engine V2</h2>
                   <p className="text-slate-400">
                       Our proprietary model optimized for automation logic. It understands context, handles exceptions, and improves over time.
                   </p>

                   <div className="space-y-4 mt-6">
                        {/* Chat Interface Mock */}
                        <div className="bg-black/30 rounded-lg p-4 space-y-4 border border-white/5">
                            <div className="flex gap-3">
                                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs">U</div>
                                <div className="bg-slate-800 rounded-r-lg rounded-bl-lg p-3 text-sm text-slate-300">
                                    Optimize the supply chain workflow for maximum efficiency.
                                </div>
                            </div>
                            <div className="flex gap-3 flex-row-reverse">
                                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                                    <Sparkles className="w-4 h-4 text-white" />
                                </div>
                                <div className="bg-primary/10 border border-primary/20 rounded-l-lg rounded-br-lg p-3 text-sm text-white">
                                    <p className="mb-2">Analyzing current bottlenecks...</p>
                                    <ul className="list-disc list-inside space-y-1 text-slate-300">
                                        <li>Detected latency in Inventory API</li>
                                        <li>Suggested parallel processing for Order Events</li>
                                        <li>Implemented caching layer (Redis)</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                   </div>
               </div>
           </div>
       </GlassCard>

       <div className="grid md:grid-cols-2 gap-6">
           <GlassCard>
               <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                   <MessageSquare className="w-5 h-5 text-accent" /> NLP Processing
               </h3>
               <p className="text-slate-400 text-sm">
                   Advanced sentiment analysis and entity extraction to route customer support tickets automatically.
               </p>
           </GlassCard>
           <GlassCard>
               <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                   <Sparkles className="w-5 h-5 text-secondary" /> Generative Content
               </h3>
               <p className="text-slate-400 text-sm">
                   Dynamic generation of reports, emails, and code snippets tailored to your specific business rules.
               </p>
           </GlassCard>
       </div>
    </div>
  );
};

export default AI;

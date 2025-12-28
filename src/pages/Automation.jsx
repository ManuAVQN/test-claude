import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { Workflow, GitBranch, Terminal, Cpu } from 'lucide-react';

const Automation = () => {
  return (
    <div className="space-y-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-bold text-white mb-6">Workflow Architecture</h1>
        <p className="text-slate-400 text-lg">
          Visualize, build, and deploy automated pipelines. Our n8n integration allows for complex logic with zero overhead.
        </p>
      </div>

      <div className="relative">
        {/* Mock Workflow Visualizer */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 blur-3xl -z-10" />

        <GlassCard className="min-h-[600px] relative overflow-hidden border-primary/20">
            {/* Grid Background */}
            <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)',
                backgroundSize: '24px 24px'
            }} />

            {/* Connecting Lines (SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <path d="M 250 100 C 250 200, 500 200, 500 300" stroke="#6366f1" strokeWidth="2" fill="none" className="opacity-50" />
                <path d="M 500 380 C 500 480, 250 480, 250 550" stroke="#a855f7" strokeWidth="2" fill="none" className="opacity-50" />
                <path d="M 500 380 C 500 480, 750 480, 750 550" stroke="#06b6d4" strokeWidth="2" fill="none" className="opacity-50" />
            </svg>

            {/* Nodes */}
            <div className="relative z-10 flex flex-col items-center justify-between h-[500px] mt-10">

                {/* Trigger Node */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex items-center gap-4 bg-surface border border-primary/50 p-4 rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.3)]"
                >
                    <div className="bg-primary/20 p-2 rounded-lg text-primary">
                        <Workflow className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-white font-semibold">Webhook Trigger</div>
                        <div className="text-xs text-slate-500">POST /api/v1/ingest</div>
                    </div>
                </motion.div>

                {/* Processing Node */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="flex items-center gap-4 bg-surface border border-secondary/50 p-4 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                >
                    <div className="bg-secondary/20 p-2 rounded-lg text-secondary">
                        <Cpu className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-white font-semibold">AI Processor</div>
                        <div className="text-xs text-slate-500">GPT-4 Turbo Analysis</div>
                    </div>
                </motion.div>

                {/* Output Nodes */}
                <div className="flex gap-20">
                     <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center gap-4 bg-surface border border-accent/50 p-4 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                    >
                        <div className="bg-accent/20 p-2 rounded-lg text-accent">
                            <Database className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-white font-semibold">Postgres DB</div>
                            <div className="text-xs text-slate-500">Insert Record</div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex items-center gap-4 bg-surface border border-green-500/50 p-4 rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.3)]"
                    >
                        <div className="bg-green-500/20 p-2 rounded-lg text-green-500">
                            <Terminal className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-white font-semibold">Slack Notify</div>
                            <div className="text-xs text-slate-500">#alerts channel</div>
                        </div>
                    </motion.div>
                </div>

            </div>
        </GlassCard>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
          {['Webhook', 'Cron', 'Email', 'Kafka', 'Redis', 'AWS S3'].map((item, i) => (
              <div key={i} className="p-4 rounded border border-white/5 bg-white/5 text-center text-slate-400 text-sm">
                  {item} Integration
              </div>
          ))}
      </div>
    </div>
  );
};

// Helper icon
const Database = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
)

export default Automation;

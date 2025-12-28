import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Database, Globe } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Home = () => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-accent text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Next Gen Automation
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
            Automate <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Everything</span>
            <br />
            Scale Infinitely
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Harness the power of AI and n8n to streamline your workflows.
            Build complex systems with zero friction and maximum efficiency.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <NavLink
            to="/dashboard"
            className="px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-lg font-bold text-lg transition-all shadow-[0_0_20px_rgba(99,102,241,0.5)] hover:shadow-[0_0_30px_rgba(99,102,241,0.7)]"
          >
            Explore Dashboard
          </NavLink>
          <NavLink
            to="/automation"
            className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-lg font-bold text-lg transition-all flex items-center gap-2"
          >
            View Workflows <ArrowRight className="w-5 h-5" />
          </NavLink>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-3 gap-8">
        {[
            {
                icon: <Zap className="w-8 h-8 text-yellow-400" />,
                title: "Instant Automation",
                desc: "Connect 200+ apps with n8n nodes. Triggers, webhooks, and complex logic handled in milliseconds."
            },
            {
                icon: <Database className="w-8 h-8 text-accent" />,
                title: "Data Intelligence",
                desc: "Visualize your data streams in real-time. Our dashboard provides deep insights into your operations."
            },
            {
                icon: <Globe className="w-8 h-8 text-secondary" />,
                title: "Global Scale",
                desc: "Deploy workers across the globe. Low latency, high availability, and enterprise-grade security."
            }
        ].map((feature, idx) => (
            <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="glass-panel p-8 rounded-2xl border-t border-white/10 hover:-translate-y-2 transition-transform duration-300"
            >
                <div className="bg-white/5 p-4 rounded-xl inline-block mb-4 border border-white/5">
                    {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                    {feature.desc}
                </p>
            </motion.div>
        ))}
      </section>
    </div>
  );
};

export default Home;

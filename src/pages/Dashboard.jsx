import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { GlassCard } from '../components/GlassCard';

const data = [
  { name: 'Mon', tasks: 4000, ai: 2400, amt: 2400 },
  { name: 'Tue', tasks: 3000, ai: 1398, amt: 2210 },
  { name: 'Wed', tasks: 2000, ai: 9800, amt: 2290 },
  { name: 'Thu', tasks: 2780, ai: 3908, amt: 2000 },
  { name: 'Fri', tasks: 1890, ai: 4800, amt: 2181 },
  { name: 'Sat', tasks: 2390, ai: 3800, amt: 2500 },
  { name: 'Sun', tasks: 3490, ai: 4300, amt: 2100 },
];

const pieData = [
  { name: 'Image Gen', value: 400 },
  { name: 'Text Processing', value: 300 },
  { name: 'Data Entry', value: 300 },
  { name: 'Scraping', value: 200 },
];

const COLORS = ['#6366f1', '#a855f7', '#06b6d4', '#ec4899'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel p-3 border border-white/10 rounded-lg shadow-lg">
        <p className="text-white font-bold mb-1">{label}</p>
        <p className="text-primary text-sm">Tasks: {payload[0].value}</p>
        {payload[1] && <p className="text-secondary text-sm">AI Calls: {payload[1].value}</p>}
      </div>
    );
  }
  return null;
};

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end mb-6">
        <div>
            <h1 className="text-3xl font-bold text-white mb-2">System Analytics</h1>
            <p className="text-slate-400">Real-time monitoring of your automation infrastructure.</p>
        </div>
        <div className="flex gap-2">
            <span className="px-3 py-1 rounded bg-green-500/20 text-green-400 text-sm border border-green-500/30">System Healthy</span>
        </div>
      </div>

      {/* Main Area Chart */}
      <GlassCard className="h-[400px]" delay={0.1}>
        <h3 className="text-lg font-semibold text-white mb-6">Weekly Execution Volume</h3>
        <ResponsiveContainer width="100%" height="85%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorAi" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} vertical={false} />
            <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
            <YAxis stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="tasks" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorTasks)" />
            <Area type="monotone" dataKey="ai" stroke="#a855f7" strokeWidth={3} fillOpacity={1} fill="url(#colorAi)" />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Pie Chart */}
        <GlassCard className="h-[350px]" delay={0.2}>
          <h3 className="text-lg font-semibold text-white mb-6">Resource Distribution</h3>
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Bar Chart */}
        <GlassCard className="h-[350px]" delay={0.3}>
          <h3 className="text-lg font-semibold text-white mb-6">Error Rate by Type</h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{backgroundColor: '#1e293b', borderColor: '#334155'}} itemStyle={{color: '#fff'}} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
              <Bar dataKey="tasks" fill="#06b6d4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

       {/* Stats Cards */}
       <div className="grid md:grid-cols-4 gap-4">
          {[
              { label: "Total Runs", value: "2.4M", color: "text-primary" },
              { label: "Success Rate", value: "99.9%", color: "text-green-400" },
              { label: "Cost Saved", value: "$45k", color: "text-accent" },
              { label: "Active Nodes", value: "142", color: "text-secondary" },
          ].map((stat, i) => (
              <GlassCard key={i} delay={0.4 + (i * 0.1)} className="text-center py-8">
                  <div className={`text-4xl font-bold mb-2 ${stat.color}`}>{stat.value}</div>
                  <div className="text-slate-400 text-sm uppercase tracking-wider">{stat.label}</div>
              </GlassCard>
          ))}
       </div>
    </div>
  );
};

export default Dashboard;

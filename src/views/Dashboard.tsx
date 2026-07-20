import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Users, UserMinus, Target, TrendingUp, ChevronDown, AlertTriangle, Activity, Briefcase, ExternalLink, Filter } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Link } from 'react-router-dom';

const mockAttritionData = [
  { month: 'Jan', rate: 4.2 },
  { month: 'Feb', rate: 4.5 },
  { month: 'Mar', rate: 4.8 },
  { month: 'Apr', rate: 5.1 },
  { month: 'May', rate: 5.3 },
  { month: 'Jun', rate: 5.8 },
];

const mockDeptData = [
  { name: 'Engineering', count: 145, target: 150 },
  { name: 'Sales', count: 89, target: 100 },
  { name: 'Marketing', count: 45, target: 45 },
  { name: 'HR', count: 12, target: 15 },
  { name: 'Product', count: 34, target: 40 },
];

const mockGenderData = [
  { name: 'Female', value: 48 },
  { name: 'Male', value: 45 },
  { name: 'Non-binary', value: 5 },
  { name: 'Not Disclosed', value: 2 },
];
const GENDER_COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#94a3b8'];

const mockDrillDownEmployees = [
  { id: 1, name: 'Sarah Jenkins', role: 'UX Designer', score: 85 },
  { id: 2, name: 'David Chen', role: 'Backend Engineer', score: 78 },
  { id: 3, name: 'Elena Rodriguez', role: 'Sales Lead', score: 62 },
  { id: 4, name: 'Michael Chang', role: 'Product Manager', score: 55 },
  { id: 5, name: 'Anita Patel', role: 'QA Engineer', score: 41 },
];

export const Dashboard: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All Departments');
  const [drillDownInfo, setDrillDownInfo] = useState<{ isOpen: boolean; title: string; type: string } | null>(null);

  const handleChartClick = (data: any, type: string) => {
    if (!data) return;
    const name = data.activePayload?.[0]?.payload?.name || data.name || data.month;
    if (name) {
      setDrillDownInfo({ isOpen: true, title: `${name} ${type}`, type });
    }
  };

  return (
    <div className="flex flex-col gap-6 relative">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold mb-2 text-primary tracking-tight">Organization Analytics</h1>
          <p className="text-secondary text-sm font-medium">Real-time aggregate views and intelligent anomaly detection.</p>
        </div>
        
        {/* Global Filters */}
        <div className="flex gap-3 bg-white p-2 rounded-2xl shadow-sm border border-[var(--border-subtle)]">
          <div className="flex items-center gap-2 px-3 border-r border-[var(--border-subtle)]">
            <Filter size={16} className="text-secondary" />
            <select className="text-sm font-bold text-primary bg-transparent outline-none cursor-pointer appearance-none pr-4">
              <option>Last 6 Months</option>
              <option>Year to Date</option>
              <option>Last 12 Months</option>
            </select>
          </div>
          <div className="flex items-center gap-2 px-3 border-r border-[var(--border-subtle)]">
            <select 
              className="text-sm font-bold text-primary bg-transparent outline-none cursor-pointer appearance-none pr-4"
              value={activeFilter}
              onChange={(e) => setActiveFilter(e.target.value)}
            >
              <option>All Departments</option>
              <option>Engineering</option>
              <option>Sales</option>
              <option>Marketing</option>
            </select>
          </div>
          <div className="flex items-center gap-2 px-3">
            <select className="text-sm font-bold text-primary bg-transparent outline-none cursor-pointer appearance-none pr-4">
              <option>All Genders</option>
              <option>Female</option>
              <option>Male</option>
            </select>
            <ChevronDown size={14} className="text-secondary ml-1" />
          </div>
        </div>
      </div>

      {/* Intelligent Alerts (Anomaly Flagging) */}
      <div className="bg-warning-light/40 border border-warning/30 p-4 rounded-2xl flex items-start gap-4 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-warning/10 rounded-full blur-3xl opacity-50"></div>
        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-warning shadow-sm border border-warning/20 shrink-0 z-10">
          <AlertTriangle size={24} />
        </div>
        <div className="flex-1 z-10">
          <h3 className="font-bold text-warning-dark mb-1 flex items-center gap-2">
            Intelligent Alert: Attrition Anomaly
            <span className="text-[10px] bg-warning text-white px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">New</span>
          </h3>
          <p className="text-sm text-secondary leading-relaxed">
            The <span className="font-bold text-primary">Sales Department</span> attrition rate has spiked by <span className="font-bold text-danger">2.1%</span> this week, deviating significantly from the 6-month historical average. Root cause analysis points to recent quota changes.
          </p>
        </div>
        <Button variant="ghost" className="z-10 bg-white border border-warning/30 text-warning-dark hover:bg-warning-light text-sm font-bold shadow-sm" onClick={() => setDrillDownInfo({ isOpen: true, title: 'Sales Department Anomalies', type: 'Alert' })}>
          Investigate
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="flex flex-col gap-5 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/10 transition-colors"></div>
          <div className="flex justify-between items-start z-10">
            <div>
              <p className="text-xs text-secondary font-bold uppercase tracking-wider mb-1">Total Headcount</p>
              <h3 className="text-4xl font-black text-primary">1,248</h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-primary-light flex items-center justify-center text-primary shadow-sm border border-primary/20">
              <Users size={24} />
            </div>
          </div>
          <div className="text-xs text-success flex items-center gap-1.5 font-bold bg-success-light/30 w-fit px-2.5 py-1 rounded-md z-10">
            <TrendingUp size={14} /> +2.4% vs last quarter
          </div>
        </Card>
        
        <Card className="flex flex-col gap-5 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-danger/5 rounded-full blur-xl group-hover:bg-danger/10 transition-colors"></div>
          <div className="flex justify-between items-start z-10">
            <div>
              <p className="text-xs text-secondary font-bold uppercase tracking-wider mb-1">Attrition Risk</p>
              <h3 className="text-4xl font-black text-danger">5.8%</h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-danger-light flex items-center justify-center text-danger shadow-sm border border-danger/20">
              <UserMinus size={24} />
            </div>
          </div>
          <div className="text-xs text-danger flex items-center gap-1.5 font-bold bg-danger-light/30 w-fit px-2.5 py-1 rounded-md z-10">
            <TrendingUp size={14} /> +0.5% trending up
          </div>
        </Card>

        <Card className="flex flex-col gap-5 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-success/5 rounded-full blur-xl group-hover:bg-success/10 transition-colors"></div>
          <div className="flex justify-between items-start z-10">
            <div>
              <p className="text-xs text-secondary font-bold uppercase tracking-wider mb-1">Avg Performance</p>
              <h3 className="text-4xl font-black text-success">4.2<span className="text-xl text-secondary">/5</span></h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-success-light flex items-center justify-center text-success shadow-sm border border-success/20">
              <Target size={24} />
            </div>
          </div>
          <div className="text-xs text-secondary flex items-center gap-1.5 font-bold bg-[var(--bg-main)] border border-[var(--border-subtle)] w-fit px-2.5 py-1 rounded-md z-10">
            <Activity size={14} /> Stable this month
          </div>
        </Card>

        <Card className="flex flex-col gap-5 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-warning/5 rounded-full blur-xl group-hover:bg-warning/10 transition-colors"></div>
          <div className="flex justify-between items-start z-10">
            <div>
              <p className="text-xs text-secondary font-bold uppercase tracking-wider mb-1">Open Reqs</p>
              <h3 className="text-4xl font-black text-warning-dark">42</h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-warning-light flex items-center justify-center text-warning-dark shadow-sm border border-warning/30">
              <Briefcase size={24} />
            </div>
          </div>
          <div className="text-xs text-warning-dark flex items-center gap-1.5 font-bold bg-warning-light/30 w-fit px-2.5 py-1 rounded-md z-10">
            12 critical roles
          </div>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-2 gap-6">
        <Card className="flex flex-col h-[350px] p-6 hover:shadow-lg transition-shadow">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-extrabold text-primary flex items-center gap-2"><Activity size={20}/> Attrition Trend</h3>
            <span className="text-xs font-bold text-secondary bg-[var(--bg-main)] px-3 py-1 rounded-full">Click to drill down</span>
          </div>
          <div className="flex-1 w-full cursor-pointer">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockAttritionData} onClick={(e) => handleChartClick(e, 'Attrition')} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-danger)" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="var(--color-danger)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)', fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)', fontWeight: 600 }} dx={-10} />
                <Tooltip 
                  cursor={{ stroke: 'var(--border-subtle)', strokeWidth: 2, strokeDasharray: '4 4' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow-lg)', fontWeight: 700 }}
                  itemStyle={{ color: 'var(--color-danger)' }}
                />
                <Area type="monotone" dataKey="rate" stroke="var(--color-danger)" strokeWidth={4} fillOpacity={1} fill="url(#colorRate)" activeDot={{ r: 8, strokeWidth: 2, stroke: '#fff' }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="flex flex-col h-[350px] p-6 hover:shadow-lg transition-shadow">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-extrabold text-primary flex items-center gap-2"><Users size={20}/> Headcount vs Target</h3>
            <span className="text-xs font-bold text-secondary bg-[var(--bg-main)] px-3 py-1 rounded-full">Click to drill down</span>
          </div>
          <div className="flex-1 w-full cursor-pointer">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockDeptData} onClick={(e) => handleChartClick(e, 'Headcount')} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)', fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)', fontWeight: 600 }} dx={-10} />
                <Tooltip 
                  cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow-lg)', fontWeight: 700 }}
                />
                <Bar dataKey="count" fill="var(--color-primary)" radius={[6, 6, 0, 0]} name="Current Headcount" maxBarSize={50} />
                <Bar dataKey="target" fill="var(--color-secondary)" radius={[6, 6, 0, 0]} name="Target Goal" opacity={0.3} maxBarSize={50} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-3 gap-6">
        <Card className="col-span-1 flex flex-col h-[350px] p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-lg font-extrabold text-primary mb-2">Gender Distribution</h3>
          <p className="text-xs text-secondary font-medium mb-4">Workforce breakdown across selected scope.</p>
          <div className="flex-1 w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockGenderData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {mockGenderData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={GENDER_COLORS[index % GENDER_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow-md)', fontWeight: 700 }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-black text-primary">48%</span>
              <span className="text-xs font-bold text-secondary uppercase">Female</span>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-2">
            {mockGenderData.map((g, i) => (
              <div key={g.name} className="flex items-center gap-2">
                <span className="block shrink-0 shadow-sm" style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: GENDER_COLORS[i] }}></span>
                <span className="text-xs font-bold text-secondary">{g.name}</span>
              </div>
            ))}
          </div>
        </Card>
        
        <Card className="col-span-2 flex flex-col h-[350px] p-6 hover:shadow-lg transition-shadow bg-gradient-to-r from-primary to-info text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-black/10 rounded-full blur-2xl"></div>
          
          <div className="z-10 flex flex-col h-full justify-between">
            <div>
              <h3 className="text-2xl font-black mb-2 text-white">Unlock Deep Workforce Insights</h3>
              <p className="text-white/80 font-medium max-w-md leading-relaxed">
                Aggregated views highlight where intervention is needed most. Drill down into specific departments to leverage predictive modeling at the individual level.
              </p>
            </div>
            
            <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-md border border-white/20 mt-6 max-w-lg">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-white shrink-0">
                  <Activity size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">System Health Status</h4>
                  <p className="text-sm text-white/70">All predictive pipelines ran successfully at 03:00 AM.</p>
                </div>
              </div>
              <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden">
                <div className="h-full bg-success w-full rounded-full relative">
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Drill-down Modal */}
      <Modal 
        isOpen={!!drillDownInfo?.isOpen} 
        onClose={() => setDrillDownInfo(null)} 
        title={`Drill-down: ${drillDownInfo?.title}`}
      >
        <div className="flex flex-col gap-5">
          <p className="text-sm text-secondary bg-primary-light p-3 rounded-xl border border-primary/20">
            Viewing individual employees comprising the <span className="font-bold text-primary">{drillDownInfo?.title}</span> aggregation.
          </p>

          <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto pr-2" style={{ scrollbarWidth: 'thin' }}>
            {mockDrillDownEmployees.map((emp) => (
              <div key={emp.id} className="flex items-center justify-between p-3 rounded-xl border border-[var(--border-subtle)] hover:border-primary/50 hover:bg-primary/5 transition-colors group bg-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-primary font-bold shadow-sm">
                    {emp.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-primary">{emp.name}</h4>
                    <p className="text-xs text-secondary">{emp.role}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-[10px] uppercase font-bold text-tertiary mb-0.5">Burnout Risk</p>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[var(--bg-main)] rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${emp.score > 70 ? 'bg-danger' : emp.score > 50 ? 'bg-warning' : 'bg-success'}`} style={{ width: `${emp.score}%` }}></div>
                      </div>
                      <span className="text-xs font-bold">{emp.score}</span>
                    </div>
                  </div>
                  
                  <Link to="/employee-twin" className="p-2 bg-[var(--bg-main)] rounded-lg text-secondary hover:text-primary hover:bg-primary-light transition-colors border border-[var(--border-subtle)] shadow-sm">
                    <ExternalLink size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-end pt-4 border-t border-[var(--border-subtle)]">
            <Button variant="ghost" onClick={() => setDrillDownInfo(null)} className="rounded-xl">Close View</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

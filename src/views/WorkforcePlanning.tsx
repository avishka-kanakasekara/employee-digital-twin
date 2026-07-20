import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Users, BarChart3, UserMinus, UserPlus, AlertCircle, ArrowRight, Activity, Calendar, CheckCircle2 } from 'lucide-react';

const mockRankedGaps = [
  { id: 1, role: 'Cloud Engineer', skill: 'AWS / Kubernetes', gap: 9, urgency: 'High', department: 'Engineering' },
  { id: 2, role: 'Account Executive', skill: 'Enterprise Sales', gap: 4, urgency: 'Medium', department: 'Sales' },
  { id: 3, role: 'Data Scientist', skill: 'Machine Learning', gap: 2, urgency: 'High', department: 'Data & Analytics' },
  { id: 4, role: 'Product Manager', skill: 'Agile Leadership', gap: 2, urgency: 'Low', department: 'Product' },
];

export const WorkforcePlanning: React.FC = () => {
  const [department, setDepartment] = useState('Engineering');
  const [horizon, setHorizon] = useState('Next 2 Quarters');
  const [isSimulating, setIsSimulating] = useState(false);
  const [selectedReq, setSelectedReq] = useState<typeof mockRankedGaps[0] | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSimulate = () => {
    setIsSimulating(true);
    setTimeout(() => setIsSimulating(false), 800);
  };

  return (
    <div className="flex flex-col gap-6 h-full pb-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold mb-2">Workforce Planning & Skill Gaps</h1>
          <p className="text-secondary text-sm">Forecast headcount and skill shortages based on attrition, retirement, and growth targets.</p>
        </div>

        {/* UC-4.1 Select Scope & Horizon */}
        <div className="flex items-center gap-3 bg-white p-2 rounded-xl shadow-sm border border-[var(--border-subtle)]">
          <div className="flex items-center gap-2 px-3 border-r border-[var(--border-subtle)]">
            <span className="text-xs font-semibold text-secondary">Scope:</span>
            <select
              value={department}
              onChange={(e) => { setDepartment(e.target.value); handleSimulate(); }}
              className="text-sm font-bold text-primary bg-transparent outline-none cursor-pointer"
            >
              <option>Engineering</option>
              <option>Sales</option>
              <option>Data & Analytics</option>
              <option>All Organization</option>
            </select>
          </div>
          <div className="flex items-center gap-2 px-3">
            <span className="text-xs font-semibold text-secondary">Horizon:</span>
            <select
              value={horizon}
              onChange={(e) => { setHorizon(e.target.value); handleSimulate(); }}
              className="text-sm font-bold text-primary bg-transparent outline-none cursor-pointer"
            >
              <option>Next 2 Quarters</option>
              <option>Next 1 Year</option>
              <option>Next 3 Years</option>
            </select>
          </div>
        </div>
      </div>

      <div className={`transition-opacity duration-300 ${isSimulating ? 'opacity-50' : 'opacity-100'}`}>
        {/* UC-4.2 Generate Shortage Forecast - The Breakdown Pipeline */}
        <div className="mb-10">
          <h3 className="text-sm font-bold text-tertiary mb-4 uppercase tracking-widest flex items-center gap-2">
            <BarChart3 size={16}/> Headcount Loss Projection
          </h3>
          
          <div className="bg-white rounded-3xl p-4 shadow-md border border-[var(--border-subtle)] flex items-center gap-4">
            <div className="flex-1 flex flex-col items-center justify-center py-4 px-2 text-center shadow-sm hover:border-primary transition-colors bg-white rounded-2xl border border-[var(--border-subtle)] hover:shadow-md relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary-light rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <div className="w-10 h-10 rounded-2xl bg-white text-primary flex items-center justify-center mb-2 shadow-sm border border-[var(--border-subtle)] z-10">
                <Users size={20} />
              </div>
              <span className="text-3xl font-extrabold text-primary mb-1 z-10">40</span>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-wide z-10">Current Headcount</span>
            </div>
            
            <div className="w-8 h-8 shrink-0 rounded-full bg-warning-light/30 flex items-center justify-center text-warning-dark font-extrabold text-lg shadow-inner">-</div>
            
            <div className="flex-1 flex flex-col items-center justify-center py-4 px-2 text-center rounded-2xl border hover:shadow-md transition-shadow relative overflow-hidden group" style={{ backgroundColor: '#fffbeb', borderColor: '#fde68a' }}>
              <div className="absolute top-0 right-0 w-24 h-24 bg-warning/20 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center mb-2 shadow-sm border border-warning/30 z-10" style={{ color: '#d97706' }}>
                <UserMinus size={20} />
              </div>
              <span className="text-3xl font-extrabold mb-1 z-10" style={{ color: '#d97706' }}>5</span>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-wide z-10">Expected Attrition</span>
            </div>

            <div className="w-8 h-8 shrink-0 rounded-full bg-warning-light/30 flex items-center justify-center text-warning-dark font-extrabold text-lg shadow-inner">-</div>

            <div className="flex-1 flex flex-col items-center justify-center py-4 px-2 text-center rounded-2xl border hover:shadow-md transition-shadow relative overflow-hidden group" style={{ backgroundColor: '#fffbeb', borderColor: '#fde68a' }}>
              <div className="absolute top-0 right-0 w-24 h-24 bg-warning/20 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center mb-2 shadow-sm border border-warning/30 z-10" style={{ color: '#d97706' }}>
                <Calendar size={20} />
              </div>
              <span className="text-3xl font-extrabold mb-1 z-10" style={{ color: '#d97706' }}>3</span>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-wide z-10">Upcoming Retirements</span>
            </div>

            <div className="w-8 h-8 shrink-0 rounded-full bg-success-light/40 flex items-center justify-center text-success font-extrabold text-lg shadow-inner">+</div>

            <div className="flex-1 flex flex-col items-center justify-center py-4 px-2 text-center rounded-2xl border hover:shadow-md transition-shadow relative overflow-hidden group" style={{ backgroundColor: '#ecfdf5', borderColor: '#a7f3d0' }}>
              <div className="absolute top-0 right-0 w-24 h-24 bg-success/20 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <div className="w-10 h-10 rounded-2xl bg-white text-success flex items-center justify-center mb-2 shadow-sm border border-success/30 z-10">
                <UserPlus size={20} />
              </div>
              <span className="text-3xl font-extrabold text-success mb-1 z-10">15</span>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-wide z-10">Planned Growth</span>
            </div>

            <div className="w-8 h-8 shrink-0 rounded-full bg-danger-light/50 flex items-center justify-center text-danger font-black text-lg shadow-inner border border-danger/20">=</div>

            <div className="flex-1 flex flex-col items-center justify-center py-4 px-2 text-center rounded-2xl border shadow-lg transform hover:scale-105 transition-transform relative overflow-hidden" style={{ backgroundColor: '#fef2f2', borderColor: '#fca5a5' }}>
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom right, rgba(255,255,255,0.6), transparent)' }}></div>
              <div className="w-10 h-10 rounded-2xl bg-danger text-white flex items-center justify-center mb-2 shadow-md z-10">
                <AlertCircle size={20} strokeWidth={2.5}/>
              </div>
              <span className="text-3xl font-black text-danger mb-1 z-10 tracking-tighter">-9</span>
              <span className="text-[10px] font-bold text-danger uppercase tracking-wide z-10">Net Shortage</span>
            </div>
          </div>
        </div>

        {/* UC-4.3 Review Ranked Gaps */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-primary flex items-center gap-2"><BarChart3 size={20} /> Ranked Skill Shortages</h3>
          <Button variant="ghost" size="sm" className="text-primary font-semibold text-xs border border-[var(--border-subtle)] bg-white shadow-sm rounded-lg">Export Report</Button>
        </div>

        <div className="flex flex-col gap-4">
          {mockRankedGaps.map((gap, idx) => {
            const urgencyColor = gap.urgency === 'High' ? 'var(--color-danger)' : gap.urgency === 'Medium' ? 'var(--color-warning)' : 'var(--color-secondary)';
            const urgencyBg = gap.urgency === 'High' ? 'rgba(239, 68, 68, 0.08)' : gap.urgency === 'Medium' ? 'rgba(249, 115, 22, 0.08)' : 'var(--bg-main)';
            const tagBg = gap.urgency === 'High' ? 'var(--color-danger-light)' : gap.urgency === 'Medium' ? 'var(--color-warning-light)' : 'var(--bg-main)';

            return (
              <Card key={gap.id} className="flex items-center justify-between p-5 hover:-translate-y-1 transition-all duration-300 hover:shadow-lg border-l-4" style={{ backgroundColor: urgencyBg, borderLeftColor: urgencyColor }}>
                <div className="flex items-center gap-6">
                  <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl font-bold" style={{ backgroundColor: tagBg, color: urgencyColor }}>
                    #{idx + 1}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-lg text-primary mb-1">{gap.role}</h4>
                    <div className="flex items-center gap-3 text-xs font-semibold text-secondary">
                      <span className="flex items-center gap-1 bg-white px-2 py-1 rounded-md border border-[var(--border-subtle)] shadow-sm"><Activity size={12} className="text-primary" /> Skill: {gap.skill}</span>
                      <span>Dept: {gap.department}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6 bg-white/60 p-3 rounded-2xl border border-[var(--border-subtle)] backdrop-blur-sm shrink-0">
                  <div className="flex flex-col items-center justify-center px-4 border-r border-[var(--border-subtle)] w-32">
                    <span className="text-[10px] font-bold text-tertiary uppercase tracking-widest mb-1.5">Urgency</span>
                    <span className="text-xs font-black px-4 py-1.5 rounded-full shadow-sm text-white uppercase tracking-wider text-center min-w-[80px]" style={{ backgroundColor: urgencyColor }}>
                      {gap.urgency}
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center w-24 pr-4">
                    <span className="text-[10px] font-bold text-tertiary uppercase tracking-widest mb-1">Gap</span>
                    <span className="text-4xl font-black tracking-tighter text-center" style={{ color: urgencyColor }}>-{gap.gap}</span>
                  </div>
                  <button 
                    onClick={() => { setSelectedReq(gap); setIsSubmitted(false); }}
                    className="flex items-center justify-center gap-2 rounded-xl shadow-md font-bold text-sm px-6 py-3 text-white transition-transform hover:scale-105 w-40" 
                    style={{ backgroundColor: urgencyColor }}
                  >
                    Open Reqs <ArrowRight size={16}/>
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <Modal isOpen={!!selectedReq} onClose={() => setSelectedReq(null)} title="Create Job Requisition">
        {isSubmitted ? (
          <div className="flex flex-col items-center justify-center py-10">
            <div className="w-20 h-20 bg-success-light rounded-full flex items-center justify-center text-success mb-4 animate-bounce shadow-inner border border-success/30">
              <CheckCircle2 size={40} />
            </div>
            <h3 className="text-xl font-extrabold text-primary mb-2">Requisitions Created!</h3>
            <p className="text-sm text-secondary text-center max-w-sm">
              Successfully drafted <strong>{selectedReq?.gap}</strong> requisitions for <strong>{selectedReq?.role}</strong> and synced with the ATS.
            </p>
            <Button onClick={() => setSelectedReq(null)} className="mt-8 px-8 rounded-xl shadow-md font-bold bg-primary hover:bg-primary-hover">Done</Button>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="bg-[var(--bg-main)] p-4 rounded-xl border border-[var(--border-subtle)]">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-tertiary uppercase tracking-wider mb-1 block">Role</label>
                  <p className="font-semibold text-primary">{selectedReq?.role}</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-tertiary uppercase tracking-wider mb-1 block">Department</label>
                  <p className="font-semibold text-primary">{selectedReq?.department}</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-tertiary uppercase tracking-wider mb-1 block">Required Skill</label>
                  <p className="font-semibold text-primary">{selectedReq?.skill}</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-tertiary uppercase tracking-wider mb-1 block">Target Headcount (Gap)</label>
                  <p className="font-black text-danger text-lg">{selectedReq?.gap} Positions</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-primary">Job Description Template</label>
              <textarea 
                className="w-full h-32 p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] text-sm text-secondary outline-none focus:border-primary resize-none"
                defaultValue={`We are looking for a ${selectedReq?.role} to join our ${selectedReq?.department} team. The ideal candidate will have deep expertise in ${selectedReq?.skill}.`}
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-[var(--border-subtle)] mt-2">
              <Button variant="ghost" onClick={() => setSelectedReq(null)} className="rounded-xl">Cancel</Button>
              <Button onClick={() => setIsSubmitted(true)} className="rounded-xl shadow-md font-bold bg-primary hover:bg-primary-hover px-6">
                Submit to ATS
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

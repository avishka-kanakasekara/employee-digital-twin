import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { AlertTriangle, MessageCircle, Calendar, Send, Clock, TrendingDown, TrendingUp, BarChart2, Activity, ArrowRight, ShieldAlert, History, CheckCircle2, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Modal } from '../components/Modal';

// Mock Data
const mockAtRiskEmployees = [
  { 
    id: 1, name: 'Sarah Jenkins', role: 'UX Designer', dept: 'Design',
    risk: 'High', score: 85, attritionProb: 78, 
    perfTrend: { from: 4.2, to: 3.1, dir: 'down' }, 
    impact: 90, roleCriticality: 'Critical (Key Project)', // New fields
    shapValues: [{ factor: 'Overtime (>50h/wk)', impact: 45 }, { factor: 'No Leave (6 mos)', impact: 35 }, { factor: 'Survey Sentiment', impact: -10 }],
    history: [
      { date: '2026-06-15', action: 'Manager 1:1', outcome: 'Risk unchanged', effectiveness: 'neutral' }
    ]
  },
  { 
    id: 2, name: 'David Chen', role: 'Backend Engineer', dept: 'Engineering',
    risk: 'High', score: 78, attritionProb: 65, 
    perfTrend: { from: 3.8, to: 2.9, dir: 'down' }, 
    impact: 95, roleCriticality: 'Critical (Architecture)',
    shapValues: [{ factor: 'Manager Change', impact: 40 }, { factor: 'KPI Drop', impact: 30 }],
    history: []
  },
  { 
    id: 3, name: 'Elena Rodriguez', role: 'Sales Lead', dept: 'Sales',
    risk: 'Medium', score: 62, attritionProb: 45, 
    perfTrend: { from: 4.5, to: 4.0, dir: 'down' }, 
    impact: 60, roleCriticality: 'Moderate',
    shapValues: [{ factor: 'Survey Sentiment', impact: 50 }, { factor: 'Quota Miss', impact: 20 }],
    history: [
      { date: '2026-05-10', action: 'Quota Adjusted', outcome: 'Risk -15%', effectiveness: 'positive' }
    ]
  },
  { 
    id: 4, name: 'Michael Chang', role: 'Product Manager', dept: 'Product',
    risk: 'Medium', score: 55, attritionProb: 30, 
    perfTrend: { from: 3.5, to: 3.6, dir: 'up' }, 
    impact: 75, roleCriticality: 'High',
    shapValues: [{ factor: 'High Workload', impact: 60 }],
    history: []
  },
].map(emp => ({ ...emp, urgencyScore: Math.round((emp.score * emp.impact) / 100) }))
 .sort((a, b) => b.urgencyScore - a.urgencyScore);

type ModalType = 'none' | 'schedule' | 'reachOut' | 'analysis';

export const AtRiskRadar: React.FC = () => {
  const [activeModal, setActiveModal] = useState<ModalType>('none');
  const [selectedEmp, setSelectedEmp] = useState<typeof mockAtRiskEmployees[0] | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const openModal = (type: ModalType, emp: typeof mockAtRiskEmployees[0]) => {
    setSelectedEmp(emp);
    setActiveModal(type);
  };

  const closeModal = () => {
    setActiveModal('none');
    setTimeout(() => setSelectedEmp(null), 300);
  };

  const handleActionSubmit = (actionName: string) => {
    // Simulate recording the intervention to the DB (UC-9.3)
    setActiveModal('none');
    setSuccessToast(`Intervention logged: ${actionName} for ${selectedEmp?.name}`);
    setTimeout(() => {
      setSelectedEmp(null);
      setSuccessToast(null);
    }, 4000);
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold mb-2 text-primary tracking-tight">At-Risk Radar & Interventions</h1>
          <p className="text-secondary text-sm font-medium">Prioritized burnout and attrition risks powered by Uplift Modeling.</p>
        </div>
      </div>

      {/* Success Toast */}
      {successToast && (
        <div className="bg-success-light/90 border border-success/30 p-4 rounded-xl flex items-center justify-between shadow-lg animate-in fade-in slide-in-from-top-4 z-50">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-success" size={20} />
            <span className="font-bold text-success-dark">{successToast}</span>
          </div>
          <span className="text-xs text-success bg-white/50 px-2 py-1 rounded-md">Feedback loop updated</span>
        </div>
      )}

      {/* Intervention Effectiveness (Uplift Modeling) - UC-9.3 */}
      <Card className="flex flex-col gap-4 border border-[var(--border-subtle)] shadow-sm bg-gradient-to-r from-primary/5 to-info/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/40 rounded-full blur-3xl"></div>
        <div className="flex items-center gap-2 mb-2 z-10">
          <Zap size={20} className="text-warning" />
          <h2 className="font-extrabold text-lg text-primary">Intervention Effectiveness (Uplift ML Insights)</h2>
        </div>
        <div className="grid grid-cols-4 gap-4 z-10">
          <div className="bg-white p-4 rounded-xl border border-[var(--border-subtle)] shadow-sm">
            <p className="text-[10px] uppercase font-bold text-secondary tracking-wider mb-1">Engineering Roles</p>
            <h4 className="font-bold text-sm text-primary mb-2">1:1 Check-ins</h4>
            <div className="flex items-center gap-2 text-success font-black text-xl">
              <TrendingDown size={20} /> -18% Risk
            </div>
            <p className="text-xs text-tertiary mt-2">Highest historical ROI</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[var(--border-subtle)] shadow-sm">
            <p className="text-[10px] uppercase font-bold text-secondary tracking-wider mb-1">Sales Roles</p>
            <h4 className="font-bold text-sm text-primary mb-2">Quota Adjustment</h4>
            <div className="flex items-center gap-2 text-success font-black text-xl">
              <TrendingDown size={20} /> -22% Risk
            </div>
            <p className="text-xs text-tertiary mt-2">Effective if done early</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[var(--border-subtle)] shadow-sm">
            <p className="text-[10px] uppercase font-bold text-secondary tracking-wider mb-1">Design Roles</p>
            <h4 className="font-bold text-sm text-primary mb-2">Role/Project Shift</h4>
            <div className="flex items-center gap-2 text-success font-black text-xl">
              <TrendingDown size={20} /> -15% Risk
            </div>
            <p className="text-xs text-tertiary mt-2">Counteracts burnout</p>
          </div>
          <div className="bg-primary p-4 rounded-xl shadow-md text-white flex flex-col justify-center">
            <h4 className="font-bold text-sm mb-2">System Learning</h4>
            <p className="text-xs leading-relaxed opacity-90">Every action you log on this page feeds back into the causal ML model, making future recommendations more accurate.</p>
          </div>
        </div>
      </Card>

      {/* At-Risk List (UC-9.1) */}
      <div className="flex items-center gap-2 mt-2">
        <ShieldAlert size={18} className="text-danger" />
        <h3 className="font-bold text-lg">Urgent Interventions Queue</h3>
        <span className="text-xs font-bold text-secondary bg-white px-2 py-1 rounded-md border border-[var(--border-subtle)] ml-2">Sorted by Urgency (Risk × Impact)</span>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {mockAtRiskEmployees.map(emp => (
          <Card key={emp.id} className="flex flex-col p-0 overflow-hidden border border-[var(--border-subtle)] shadow-sm bg-white hover:border-primary/30 transition-colors">
            
            {/* Top Row: Info & Actions */}
            <div className="flex items-center justify-between p-5 border-b border-[var(--border-subtle)] bg-[var(--bg-main)]/50">
              <div className="flex items-center gap-5">
                <div className="flex items-center justify-center w-14 h-14 rounded-full font-black text-xl shadow-inner text-white border-4 border-white" style={{ background: emp.risk === 'High' ? 'var(--color-danger)' : 'var(--color-warning)' }}>
                  {emp.urgencyScore}
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <Link to="/employee-twin" className="font-bold text-lg hover:text-primary transition-colors">{emp.name}</Link>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider ${emp.roleCriticality.includes('Critical') ? 'bg-danger-light text-danger' : 'bg-warning-light text-warning-dark'}`}>
                      {emp.roleCriticality}
                    </span>
                  </div>
                  <p className="text-sm text-secondary font-medium">{emp.role} • {emp.dept}</p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button size="sm" variant="ghost" onClick={(e) => { e.preventDefault(); openModal('schedule', emp); }} className="rounded-xl border border-[var(--border-subtle)] hover:border-primary text-xs font-bold px-4 bg-white shadow-sm"><Calendar size={14} className="mr-2"/> Schedule 1:1</Button>
                <Button size="sm" variant="primary" onClick={(e) => { e.preventDefault(); openModal('reachOut', emp); }} className="rounded-xl shadow-md text-xs font-bold px-4"><MessageCircle size={14} className="mr-2"/> Reach Out</Button>
              </div>
            </div>
            
            {/* Bottom Row: Metrics */}
            <div className="grid grid-cols-4 gap-4 p-5 bg-white">
              <div className="col-span-1 flex flex-col gap-2">
                <span className="text-xs font-bold text-secondary uppercase tracking-wider flex items-center gap-1.5"><Activity size={14}/> Burnout Score</span>
                <div className="flex items-center gap-3">
                  <span className={`text-2xl font-black ${emp.risk === 'High' ? 'text-danger' : 'text-warning'}`}>{emp.score}</span>
                  <div className="flex-1 bg-[var(--bg-main)] rounded-full h-2 shadow-inner overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${emp.score}%`, background: emp.risk === 'High' ? 'var(--color-danger)' : 'var(--color-warning)' }}></div>
                  </div>
                </div>
              </div>

              <div className="col-span-1 flex flex-col gap-2 pl-6 border-l border-[var(--border-subtle)]">
                <span className="text-xs font-bold text-secondary uppercase tracking-wider flex items-center gap-1.5"><AlertTriangle size={14}/> 90-Day Attrition</span>
                <span className={`text-2xl font-black ${emp.attritionProb > 50 ? 'text-danger' : 'text-warning'}`}>{emp.attritionProb}%</span>
              </div>

              <div className="col-span-1 flex flex-col gap-2 pl-6 border-l border-[var(--border-subtle)]">
                <span className="text-xs font-bold text-secondary uppercase tracking-wider flex items-center gap-1.5"><BarChart2 size={14}/> Performance</span>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-black text-primary">{emp.perfTrend.from} <ArrowRight size={14} className="inline text-tertiary mx-0.5"/> {emp.perfTrend.to}</span>
                  {emp.perfTrend.dir === 'down' ? <TrendingDown size={18} className="text-danger"/> : <TrendingUp size={18} className="text-success"/>}
                </div>
              </div>

              <div className="col-span-1 flex items-center justify-end pl-6 border-l border-[var(--border-subtle)]">
                <Button variant="ghost" size="sm" onClick={(e) => { e.preventDefault(); openModal('analysis', emp); }} className="text-primary hover:bg-primary-light rounded-xl w-full font-bold text-sm h-12 shadow-sm border border-primary/20 bg-primary/5">
                  <BarChart2 size={16} className="mr-2"/> View AI Analysis
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Schedule 1:1 Modal */}
      <Modal isOpen={activeModal === 'schedule'} onClose={closeModal} title={`Schedule 1:1 with ${selectedEmp?.name}`}>
        <div className="flex flex-col gap-5">
          <div className="bg-primary-light/50 p-4 rounded-xl border border-primary/20 flex items-start gap-3">
            <Activity size={18} className="text-primary mt-0.5 shrink-0" />
            <p className="text-xs text-secondary leading-relaxed">
              Based on uplift modeling, a 1:1 manager check-in has a <span className="font-bold text-primary">68% probability</span> of reducing burnout risk for this role.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-secondary uppercase tracking-wider">Date</label>
            <input type="date" className="h-12 px-4 rounded-xl border border-[var(--border-subtle)] w-full text-sm font-semibold outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-secondary uppercase tracking-wider">Time Options</label>
            <div className="grid grid-cols-3 gap-3">
              <Button variant="ghost" className="border border-[var(--border-subtle)] text-[var(--text-secondary)] text-sm font-bold rounded-xl h-10 hover:border-primary hover:text-primary transition-all bg-white">10:00 AM</Button>
              <Button variant="primary" className="text-sm font-bold shadow-md rounded-xl h-10 ring-2 ring-primary/20">1:30 PM</Button>
              <Button variant="ghost" className="border border-[var(--border-subtle)] text-[var(--text-secondary)] text-sm font-bold rounded-xl h-10 hover:border-primary hover:text-primary transition-all bg-white">3:00 PM</Button>
            </div>
          </div>
          <div className="flex flex-col gap-2 mt-2">
            <label className="text-xs font-bold text-secondary uppercase tracking-wider">Meeting Context (Optional)</label>
            <textarea className="p-4 rounded-xl border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary resize-none h-24 bg-[var(--bg-main)] focus:bg-white transition-colors" placeholder="e.g. Check-in on recent overtime..."></textarea>
          </div>
          <div className="flex justify-end gap-3 mt-4 pt-5 border-t border-[var(--border-subtle)]">
            <Button variant="ghost" onClick={closeModal} className="rounded-xl">Cancel</Button>
            <Button variant="primary" onClick={() => handleActionSubmit('Scheduled 1:1')} className="rounded-xl shadow-md px-6 font-bold">Send Invite & Log Action</Button>
          </div>
        </div>
      </Modal>

      {/* Reach Out Modal */}
      <Modal isOpen={activeModal === 'reachOut'} onClose={closeModal} title={`Reach out to ${selectedEmp?.name}`}>
        <div className="flex flex-col gap-5">
          <div className="bg-warning-light/50 p-4 rounded-xl flex items-start gap-3 border border-warning/20">
            <AlertTriangle size={20} className="text-warning mt-0.5" />
            <div>
              <p className="text-sm font-bold text-warning-dark mb-1">Recommended Approach</p>
              <p className="text-xs text-secondary leading-relaxed">Acknowledge their recent hard work and ask how you can support their current workload.</p>
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-secondary uppercase tracking-wider">Message</label>
            <textarea 
              className="p-4 rounded-xl border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary resize-none h-32 bg-[var(--bg-main)] focus:bg-white transition-colors shadow-inner" 
              defaultValue={`Hi ${selectedEmp?.name.split(' ')[0]},\n\nI noticed you've been putting in a lot of effort recently. I wanted to check in and see how you're managing the workload and if there's anything I can do to support you.\n\nLet's chat soon.`}
            />
          </div>

          <div className="flex justify-between items-center mt-2 pt-4 border-t border-[var(--border-subtle)]">
            <div className="flex gap-3">
              <button className="w-10 h-10 rounded-full bg-[var(--bg-main)] flex items-center justify-center text-secondary hover:text-primary hover:bg-primary-light transition-all duration-300 hover:-translate-y-1"><MessageCircle size={18}/></button>
              <button className="w-10 h-10 rounded-full bg-[var(--bg-main)] flex items-center justify-center text-secondary hover:text-primary hover:bg-primary-light transition-all duration-300 hover:-translate-y-1"><Clock size={18}/></button>
            </div>
            <div className="flex gap-3">
              <Button variant="ghost" onClick={closeModal} className="rounded-xl">Cancel</Button>
              <Button variant="primary" onClick={() => handleActionSubmit('Sent Direct Message')} className="rounded-xl shadow-md font-bold"><Send size={16} className="mr-2"/> Send & Log Action</Button>
            </div>
          </div>
        </div>
      </Modal>

      {/* AI Analysis Modal */}
      <Modal isOpen={activeModal === 'analysis'} onClose={closeModal} title={`AI Risk Analysis: ${selectedEmp?.name}`}>
        <div className="flex flex-col gap-8">
          
          {/* Top: SHAP Values */}
          <div>
            <p className="text-sm text-secondary mb-4">
              Root-cause explanation for the predicted <span className="font-bold text-primary">{selectedEmp?.attritionProb}% Attrition</span> and <span className="font-bold text-primary">{selectedEmp?.score} Burnout Risk</span>.
            </p>
            
            <div className="flex flex-col gap-4">
              <h4 className="text-[10px] font-bold text-tertiary uppercase tracking-wider border-b border-[var(--border-subtle)] pb-2">Top Contributing Factors</h4>
              {selectedEmp?.shapValues.map((shap, i) => (
                <div key={i} className="flex items-center w-full bg-[var(--bg-main)]/50 p-2 rounded-lg">
                  <span className="text-sm font-semibold text-primary flex-1 pl-2">{shap.factor}</span>
                  <div className="w-48 flex items-center gap-3">
                    <div className="flex-1 bg-white rounded-full h-2 flex items-center shadow-inner border border-[var(--border-subtle)]">
                      <div 
                        className={`h-full rounded-full ${shap.impact > 0 ? 'bg-danger' : 'bg-success'}`}
                        style={{ 
                          width: `${Math.abs(shap.impact)}%`,
                          marginLeft: shap.impact < 0 ? 'auto' : '0',
                          marginRight: shap.impact > 0 ? 'auto' : '0'
                        }}
                      ></div>
                    </div>
                    <span className={`text-xs font-bold w-12 text-right ${shap.impact > 0 ? 'text-danger' : 'text-success'}`}>
                      {shap.impact > 0 ? '+' : ''}{shap.impact}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom: Intervention History */}
          <div>
            <h4 className="text-[10px] font-bold text-tertiary uppercase tracking-wider border-b border-[var(--border-subtle)] pb-2 mb-4 flex items-center gap-2"><History size={14}/> Intervention History</h4>
            {selectedEmp?.history && selectedEmp.history.length > 0 ? (
              <div className="flex flex-col gap-3">
                {selectedEmp.history.map((hist, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${hist.effectiveness === 'positive' ? 'bg-success-light text-success' : 'bg-[var(--bg-main)] text-secondary'}`}>
                      <CheckCircle2 size={16} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-secondary">{hist.date}</span>
                        <span className="text-sm font-bold text-primary">{hist.action}</span>
                      </div>
                      <p className={`text-xs font-semibold ${hist.effectiveness === 'positive' ? 'text-success' : 'text-tertiary'}`}>
                        Outcome: {hist.outcome}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center p-6 bg-[var(--bg-main)] rounded-xl border border-dashed border-[var(--border-subtle)]">
                <p className="text-sm text-secondary font-medium">No previous interventions recorded.</p>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 mt-2 pt-5 border-t border-[var(--border-subtle)]">
            <Button variant="ghost" onClick={closeModal} className="rounded-xl font-bold px-6">Close</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

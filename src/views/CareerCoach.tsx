import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Crosshair, BookOpen, ArrowRight, TrendingUp, Edit3, PlayCircle, ExternalLink, Activity } from 'lucide-react';
import { Modal } from '../components/Modal';

export const CareerCoach: React.FC = () => {
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Career Coach</h1>
        <p className="text-secondary text-sm">AI-driven learning paths mapped to market trends and internal skill gaps.</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 flex flex-col gap-6">
          <Card className="border border-[var(--border-subtle)] shadow-md bg-white">
            <div className="flex justify-between items-start mb-8 border-b border-[var(--border-subtle)] pb-6">
              <div>
                <h3 className="font-extrabold text-2xl text-primary flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-primary shadow-inner" style={{ backgroundColor: 'var(--color-primary-light)' }}>
                    <Crosshair size={20} />
                  </div>
                  Target Role: Cloud Architect
                </h3>
                <p className="text-secondary text-sm mt-2 ml-14">Timeline: 12-18 Months <span className="mx-1 text-tertiary">•</span> Industry: Tech/Cloud</p>
              </div>
              <div className="flex flex-col items-end gap-3">
                <span className="text-xs font-bold px-3 py-1.5 text-success rounded-full flex items-center gap-1 border border-success/20 shadow-sm" style={{ backgroundColor: 'var(--color-success-light)' }}>
                  <Activity size={14}/> 65% Match
                </span>
                <Button variant="ghost" size="sm" onClick={() => setIsGoalModalOpen(true)} className="text-primary rounded-lg text-xs font-semibold px-3 py-1">
                  <Edit3 size={14} className="mr-1"/> Edit Goal
                </Button>
              </div>
            </div>
            
            <div className="mb-8">
              <h4 className="text-base font-bold text-primary mb-4 flex items-center gap-2">Skill Gap Analysis</h4>
              <div className="flex flex-col gap-5 w-full">
                <div className="w-full">
                  <div className="flex items-center w-full text-xs mb-2">
                    <span className="font-semibold text-secondary text-sm flex-1">AWS EKS</span>
                    <span className="text-warning-dark font-bold bg-warning-light px-3 py-1 rounded-md text-right whitespace-nowrap shrink-0">Gap: Need Advanced</span>
                  </div>
                  <div className="w-full bg-[var(--bg-main)] rounded-full h-2.5 shadow-inner overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: '40%', background: 'linear-gradient(to right, var(--color-warning), #f97316)' }}></div>
                  </div>
                </div>
                <div className="w-full">
                  <div className="flex items-center w-full text-xs mb-2">
                    <span className="font-semibold text-secondary text-sm flex-1">System Design</span>
                    <span className="text-danger font-bold bg-danger-light px-3 py-1 rounded-md text-right whitespace-nowrap shrink-0">Gap: Need Expert</span>
                  </div>
                  <div className="w-full bg-[var(--bg-main)] rounded-full h-2.5 shadow-inner overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: '60%', background: 'linear-gradient(to right, var(--color-danger), #ef4444)' }}></div>
                  </div>
                </div>
                <div className="w-full">
                  <div className="flex items-center w-full text-xs mb-2">
                    <span className="font-semibold text-secondary text-sm flex-1">Terraform</span>
                    <span className="text-success font-bold bg-success-light px-3 py-1 rounded-md text-right whitespace-nowrap shrink-0">Met (Advanced)</span>
                  </div>
                  <div className="w-full bg-[var(--bg-main)] rounded-full h-2.5 shadow-inner overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: '100%', background: 'linear-gradient(to right, var(--color-success), #10b981)' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <h4 className="text-base font-bold text-primary mb-4 flex items-center gap-2">Recommended Learning Path</h4>
            <div className="grid grid-cols-2 gap-5">
              <div className="relative border border-[var(--border-subtle)] rounded-2xl p-5 flex flex-col gap-3 hover:border-primary hover:shadow-lg transition-all duration-300 cursor-pointer bg-white group overflow-hidden">
                <div className="absolute top-0 right-0 bg-warning text-white text-[10px] font-bold px-3 py-1 shadow-sm" style={{ borderBottomLeftRadius: '0.75rem' }}>Top Match</div>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform" style={{ backgroundColor: 'var(--color-primary-light)' }}>
                  <BookOpen size={18}/>
                </div>
                <div>
                  <h5 className="font-extrabold text-sm text-primary group-hover:text-primary-hover mb-1">Advanced EKS Architecture</h5>
                  <p className="text-xs font-semibold text-secondary">Coursera • 12 hours</p>
                </div>
                <p className="text-xs text-tertiary leading-relaxed mb-2 mt-1">Closes your AWS EKS gap. 85% of Cloud Architects completed this.</p>
                <div className="mt-auto flex items-center text-xs font-bold text-primary group-hover:translate-x-1 transition-transform">
                  <PlayCircle size={14} className="mr-1"/> Start Course
                </div>
              </div>

              <div className="border border-[var(--border-subtle)] rounded-2xl p-5 flex flex-col gap-3 hover:border-primary hover:shadow-lg transition-all duration-300 cursor-pointer bg-white group overflow-hidden">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-secondary group-hover:scale-110 transition-transform" style={{ backgroundColor: 'var(--color-secondary-light)' }}>
                  <BookOpen size={18}/>
                </div>
                <div>
                  <h5 className="font-extrabold text-sm text-primary group-hover:text-primary-hover mb-1">Enterprise System Design</h5>
                  <p className="text-xs font-semibold text-secondary">Internal Academy • 8 hours</p>
                </div>
                <p className="text-xs text-tertiary leading-relaxed mb-2 mt-1">Required for Senior/Architect transitions internally.</p>
                <div className="mt-auto flex items-center text-xs font-bold text-secondary group-hover:translate-x-1 transition-transform">
                  <PlayCircle size={14} className="mr-1"/> View Details
                </div>
              </div>
            </div>
          </Card>
        </div>

        <Card className="col-span-1 flex flex-col border-none shadow-md overflow-hidden relative" style={{ background: 'linear-gradient(to bottom, var(--bg-main), #ffffff)' }}>
          <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'linear-gradient(to right, var(--color-success), var(--color-primary), var(--color-info))' }}></div>
          <h3 className="font-extrabold mb-2 text-primary flex items-center gap-2"><TrendingUp size={20} className="text-success"/> Market Trends Digest</h3>
          <p className="text-xs text-secondary mb-6 font-medium">Real-time skills demand trajectory in your industry (Tech).</p>
          
          <div className="space-y-5 flex-1 relative" style={{ zIndex: 10 }}>
            <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-[var(--border-subtle)] shadow-sm hover:border-success/30 transition-colors">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-primary">Kubernetes</span>
                <span className="text-[10px] font-semibold text-tertiary uppercase tracking-wider">Platform Eng.</span>
              </div>
              <span className="text-xs font-extrabold text-success bg-success-light px-2.5 py-1 rounded-md flex items-center"><TrendingUp size={12} className="mr-1"/> +14%</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-[var(--border-subtle)] shadow-sm hover:border-success/30 transition-colors">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-primary">GenAI Implementation</span>
                <span className="text-[10px] font-semibold text-tertiary uppercase tracking-wider">Data Eng.</span>
              </div>
              <span className="text-xs font-extrabold text-success bg-success-light px-2.5 py-1 rounded-md flex items-center"><TrendingUp size={12} className="mr-1"/> +45%</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-[var(--border-subtle)] shadow-sm hover:border-secondary/30 transition-colors">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-primary">React</span>
                <span className="text-[10px] font-semibold text-tertiary uppercase tracking-wider">Frontend</span>
              </div>
              <span className="text-xs font-extrabold text-secondary bg-secondary-light px-2.5 py-1 rounded-md flex items-center"><ArrowRight size={12} className="mr-1"/> Stable</span>
            </div>
          </div>
          <Button variant="primary" className="w-full mt-6 text-xs font-bold rounded-xl shadow-md py-3 flex items-center justify-center gap-2">
            View Full Market Report <ExternalLink size={14}/>
          </Button>
        </Card>
      </div>

      <Modal isOpen={isGoalModalOpen} onClose={() => setIsGoalModalOpen(false)} title="Set Career Goal">
        <div className="flex flex-col gap-4">
          <p className="text-sm text-secondary mb-2">Define your next career milestone so the AI can map your learning path.</p>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-secondary">Target Role</label>
            <select className="h-10 px-3 rounded-lg border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors">
              <option>Cloud Architect</option>
              <option>Engineering Manager</option>
              <option>Principal Engineer</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-secondary">Timeline</label>
              <select className="h-10 px-3 rounded-lg border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors">
                <option>12-18 Months</option>
                <option>6-12 Months</option>
                <option>2+ Years</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-secondary">Target Industry</label>
              <select className="h-10 px-3 rounded-lg border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors">
                <option>Tech / Cloud</option>
                <option>FinTech</option>
                <option>HealthTech</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-secondary">Focus Areas (Optional)</label>
            <input type="text" className="h-10 px-3 rounded-lg border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors" placeholder="e.g. Serverless, Team Leadership" />
          </div>
          <div className="flex justify-end gap-3 mt-4 pt-5 border-t border-[var(--border-subtle)]">
            <Button variant="ghost" onClick={() => setIsGoalModalOpen(false)} className="rounded-xl">Cancel</Button>
            <Button variant="primary" onClick={() => setIsGoalModalOpen(false)} className="rounded-xl shadow-md px-6">Update Goal</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

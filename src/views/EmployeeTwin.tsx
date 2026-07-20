import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { MessageSquare, Download, Trophy, Send, ShieldAlert, UploadCloud, TrendingUp, Award, Briefcase, Plus, FileText, CheckCircle2, Clock, Calculator } from 'lucide-react';
import { Modal } from '../components/Modal';

export const EmployeeTwin: React.FC = () => {
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hello! I am the AI representation of Alex Carter. You can ask me about Alex\'s project history, skills, or experience.' }
  ]);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isKnowledgeOpen, setIsKnowledgeOpen] = useState(false);
  const [isRecognitionOpen, setIsRecognitionOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  
  type ActiveProject = {
    id: string;
    name: string;
    progress: number;
    hours: number;
  };

  const [activeProjects, setActiveProjects] = useState<ActiveProject[]>([
    { id: '1', name: 'Cloud Migration Phase 2', progress: 75, hours: 25 },
    { id: '2', name: 'Internal Dashboard', progress: 40, hours: 15 }
  ]);
  const [newProjectName, setNewProjectName] = useState('');

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      alert('Resume downloaded successfully!');
    }, 1500);
  };

  const handleAddProject = () => {
    if (!newProjectName.trim()) return;
    setActiveProjects([...activeProjects, { id: Date.now().toString(), name: newProjectName, progress: 0, hours: 0 }]);
    setNewProjectName('');
  };

  const updateProject = (id: string, field: keyof ActiveProject, value: number) => {
    setActiveProjects(activeProjects.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const removeProject = (id: string) => {
    setActiveProjects(activeProjects.filter(p => p.id !== id));
  };

  const totalWeeklyHours = activeProjects.reduce((sum, p) => sum + (p.hours || 0), 0);
  const averageProgress = activeProjects.length > 0 
    ? activeProjects.reduce((sum, p) => sum + (p.progress || 0), 0) / activeProjects.length 
    : 0;

  const performanceScore = Math.min(5.0, Math.max(1.0, 
    2.5 + (averageProgress / 100) * 1.5 + (totalWeeklyHours >= 40 ? 1.0 : (totalWeeklyHours / 40))
  )).toFixed(1);

  const handleSend = () => {
    if (!chatInput.trim()) return;
    setMessages([...messages, { role: 'user', text: chatInput }]);
    setChatInput('');
    
    // Mock response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: 'Based on the CV and project logs, Alex successfully delivered the "Cloud Migration Phase 2" project last quarter using AWS and Terraform. Performance rating for that cycle was 4.5/5.' 
      }]);
    }, 1000);
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      <div>
        <h1 className="text-2xl font-bold mb-2">Employee Twin Profile</h1>
        <p className="text-secondary text-sm">Personalized AI replica, skills inventory, and historical performance.</p>
      </div>

      <div className="grid grid-cols-3 gap-6 flex-1 overflow-hidden pb-4">
        {/* Left Column: Profile & Stats */}
        <div className="col-span-1 flex flex-col gap-6 overflow-y-auto pr-2" style={{ scrollbarWidth: 'none' }}>
          <Card className="flex flex-col items-center text-center p-8 bg-gradient-to-b from-white to-[var(--bg-main)]">
            <div className="relative w-24 h-24 mb-6">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary)] animate-pulse blur-md opacity-60"></div>
              <div className="relative w-full h-full rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center text-white text-3xl font-bold shadow-xl border-4 border-white">
                AC
              </div>
            </div>
            <h2 className="text-2xl font-extrabold text-primary mb-1">Alex Carter</h2>
            <p className="text-secondary text-sm mb-4 font-medium">Senior Cloud Engineer</p>
            <div className="flex gap-3 w-full">
              <Button className="flex-1 shadow-md" size="sm" variant="secondary" onClick={handleDownload} disabled={isDownloading}>
                <Download size={16} className="mr-2" /> {isDownloading ? 'Downloading...' : 'Resume'}
              </Button>
              <Button className="flex-1 border border-[var(--border-subtle)] bg-white hover:bg-[var(--bg-main)] shadow-sm" size="sm" variant="ghost" onClick={() => setIsEditOpen(true)}>Edit Profile</Button>
            </div>
          </Card>

          <Card>
            <h3 className="font-bold mb-4 flex items-center gap-2"><Trophy size={18} className="text-primary"/> Top Skills</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1.5 bg-primary-light text-primary rounded-full text-xs font-bold">AWS (Expert)</span>
              <span className="px-3 py-1.5 bg-primary-light text-primary rounded-full text-xs font-bold">Terraform (Advanced)</span>
              <span className="px-3 py-1.5 bg-primary-light text-primary rounded-full text-xs font-bold">Python (Advanced)</span>
              <span className="px-3 py-1.5 bg-gray-50 text-secondary rounded-full text-xs font-semibold border border-[var(--border-subtle)]">Kubernetes</span>
            </div>
          </Card>

          <Card>
            <h3 className="font-bold mb-4 flex items-center gap-2"><ShieldAlert size={18} className="text-warning"/> Wellbeing Prediction</h3>
            <div className="flex flex-col gap-3">
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="font-semibold text-secondary">Burnout Risk</span>
                  <span className="text-warning font-bold bg-warning-light px-2 py-0.5 rounded-full">Medium (45%)</span>
                </div>
                <div className="w-full bg-[var(--border-subtle)] rounded-full h-2.5 shadow-inner overflow-hidden">
                  <div className="bg-gradient-to-r from-warning to-[#f97316] h-full rounded-full transition-all duration-1000 ease-out" style={{ width: '45%' }}></div>
                </div>
              </div>
              <div className="mt-2 p-3 bg-white rounded-lg border border-[var(--border-subtle)] shadow-sm">
                <p className="text-xs text-secondary leading-relaxed"><strong className="text-primary">Driven by:</strong> High overtime hours over the last 3 weeks.</p>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-bold mb-4 flex items-center gap-2"><Clock size={18} className="text-primary"/> Active Projects & Time Tracker</h3>
            <div className="flex flex-col gap-4">
              {activeProjects.map(project => (
                <div key={project.id} className="p-3 bg-white rounded-lg border border-[var(--border-subtle)] shadow-sm flex flex-col gap-2 relative group">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-primary">{project.name}</span>
                    <button onClick={() => removeProject(project.id)} className="text-danger opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md hover:bg-danger-light">
                      <Plus size={12} className="rotate-45"/>
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex-1 flex flex-col gap-1">
                      <label className="text-[10px] font-semibold text-secondary flex justify-between">
                        Progress <span>{project.progress}%</span>
                      </label>
                      <input 
                        type="range" min="0" max="100" step="5"
                        value={project.progress}
                        onChange={e => updateProject(project.id, 'progress', parseInt(e.target.value))}
                        className="w-full accent-success"
                      />
                    </div>
                    <div className="flex flex-col gap-1 w-20">
                      <label className="text-[10px] font-semibold text-secondary">Hours</label>
                      <input 
                        type="number" min="0"
                        className="h-6 px-2 rounded-md border border-[var(--border-subtle)] text-xs outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors" 
                        value={project.hours}
                        onChange={e => updateProject(project.id, 'hours', parseInt(e.target.value) || 0)}
                      />
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex items-center gap-2 mt-1">
                <input 
                  type="text" 
                  placeholder="New project name..." 
                  className="flex-1 h-8 px-3 rounded-md border border-[var(--border-subtle)] text-xs outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors"
                  value={newProjectName}
                  onChange={e => setNewProjectName(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAddProject()}
                />
                <Button size="sm" variant="secondary" onClick={handleAddProject} className="h-8 px-3">
                  <Plus size={14}/> Add
                </Button>
              </div>

              <div className="mt-2 p-3 bg-primary-light rounded-xl border border-primary/20 flex justify-between items-center shadow-inner">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">Weekly Hours</span>
                  <span className={`text-xl font-extrabold ${totalWeeklyHours > 50 ? 'text-danger' : 'text-primary'}`}>
                    {totalWeeklyHours}h
                  </span>
                </div>
                <div className="h-10 w-px bg-primary/20"></div>
                <div className="flex flex-col text-right">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">Performance Index</span>
                  <span className="text-xl font-extrabold text-success">{performanceScore} <span className="text-xs">/ 5.0</span></span>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-bold mb-4 flex items-center gap-2"><TrendingUp size={18} className="text-primary"/> Performance Prediction</h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-end gap-2">
                <span className="text-3xl font-extrabold text-primary">4.5</span>
                <span className="text-sm font-semibold text-success mb-1 flex items-center"><TrendingUp size={14} className="mr-1"/> +0.3</span>
              </div>
              <p className="text-xs text-secondary">Predicted score for upcoming review cycle.</p>
              
              <div className="h-24 w-full bg-[var(--bg-main)] rounded-xl relative overflow-hidden p-2 mt-2 flex items-end">
                <div className="absolute inset-0 opacity-10 bg-gradient-to-t from-primary to-transparent"></div>
                <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="w-full h-full overflow-visible">
                  <polyline fill="none" stroke="var(--color-primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" points="0,30 20,25 40,35 60,15 80,20 100,5" />
                  <circle cx="100" cy="5" r="3" fill="var(--color-primary)" className="animate-pulse" />
                </svg>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-[10px] px-2 py-1 bg-white border border-[var(--border-subtle)] rounded-lg shadow-sm font-semibold text-secondary">Consistent KPIs</span>
                <span className="text-[10px] px-2 py-1 bg-white border border-[var(--border-subtle)] rounded-lg shadow-sm font-semibold text-secondary">Perfect Attendance</span>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold flex items-center gap-2"><Award size={18} className="text-primary"/> Recognitions</h3>
              <button onClick={() => setIsRecognitionOpen(true)} className="p-1 rounded-md bg-[var(--bg-main)] hover:bg-primary-light text-primary transition-colors"><Plus size={16}/></button>
            </div>
            <div className="flex flex-col gap-3">
              <div className="p-4 bg-gradient-to-br from-[#fffbeb] to-white border border-warning/30 rounded-xl flex items-start gap-3 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-8 h-8 rounded-full bg-warning/20 flex items-center justify-center text-warning-dark shrink-0">
                  <Trophy size={14}/>
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-primary mb-1">Star Performer Q2</h4>
                  <p className="text-[10px] text-secondary leading-relaxed">Awarded by Sarah Jenkins for leading the cloud migration phase smoothly and delivering ahead of schedule.</p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-bold mb-4 flex items-center gap-2"><Briefcase size={18} className="text-primary"/> Experience & Projects</h3>
            <div className="flex flex-col gap-4 relative before:absolute before:inset-y-0 before:left-[11px] before:w-[2px] before:bg-[var(--border-subtle)]">
              <div className="flex gap-4 relative">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white shrink-0 border-4 border-white shadow-sm relative z-10"><CheckCircle2 size={12}/></div>
                <div>
                  <h4 className="text-sm font-bold text-primary">Cloud Migration Phase 2</h4>
                  <p className="text-[10px] font-semibold text-secondary mb-1">Internal Project • Jan - Mar 2026</p>
                  <p className="text-xs text-secondary leading-relaxed">Led the infrastructure setup using Terraform on AWS. Reduced latency by 15%.</p>
                </div>
              </div>
              <div className="flex gap-4 relative">
                <div className="w-6 h-6 rounded-full bg-[var(--bg-main)] flex items-center justify-center text-secondary shrink-0 border-4 border-white shadow-sm relative z-10"><Briefcase size={10}/></div>
                <div>
                  <h4 className="text-sm font-bold text-primary">Cloud Engineer</h4>
                  <p className="text-[10px] font-semibold text-secondary mb-1">TechCorp Inc. • 2022 - 2024</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: AI Chatbot Memory */}
        <Card className="col-span-2 flex flex-col h-full p-0 overflow-hidden border border-[var(--border-color)]">
          <div className="p-4 border-b border-[var(--border-subtle)] flex items-center gap-3 bg-[var(--bg-surface)]">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-info)] flex items-center justify-center text-white">
              <MessageSquare size={18} />
            </div>
            <div>
              <h3 className="font-bold text-sm">Alex's Twin Assistant</h3>
              <p className="text-xs text-secondary">Ask questions grounded in Alex's CV and internal records.</p>
            </div>
            <div className="ml-auto">
              <Button size="sm" variant="ghost" onClick={() => setIsKnowledgeOpen(true)} className="bg-white border border-[var(--border-subtle)] shadow-sm hover:border-primary text-primary text-xs flex items-center gap-2 rounded-xl px-4">
                <UploadCloud size={14}/> Feed AI Knowledge
              </Button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 bg-[var(--bg-main)]/50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl p-4 text-sm shadow-md leading-relaxed ${msg.role === 'user' ? 'bg-gradient-to-br from-primary to-primary-hover text-white rounded-br-sm' : 'bg-white text-primary rounded-bl-sm border border-[var(--border-subtle)]'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-5 border-t border-[var(--border-subtle)] bg-white">
            <div className="flex items-center gap-2 relative">
              <input 
                type="text" 
                placeholder="Ask about project history or skills..." 
                className="w-full h-12 rounded-full border border-[var(--border-subtle)] pl-6 pr-14 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-[var(--color-primary-light)] bg-[var(--bg-main)] focus:bg-white shadow-inner transition-all"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
              />
              <button onClick={handleSend} className="absolute right-2 w-9 h-9 rounded-full bg-gradient-to-br from-primary to-primary-hover text-white flex items-center justify-center hover:shadow-lg transition-transform hover:scale-105">
                <Send size={16} className="-ml-0.5" />
              </button>
            </div>
          </div>
        </Card>
      </div>

      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title="Edit Employee Profile">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-secondary">Full Name</label>
            <input type="text" className="h-10 px-3 rounded-lg border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors" defaultValue="Alex Carter" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-secondary">Job Role</label>
              <input type="text" className="h-10 px-3 rounded-lg border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors" defaultValue="Senior Cloud Engineer" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-secondary">Department</label>
              <select className="h-10 px-3 rounded-lg border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors">
                <option>Engineering</option>
                <option>Product</option>
                <option>Design</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-secondary">Email Address</label>
              <input type="email" className="h-10 px-3 rounded-lg border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors" defaultValue="alex.carter@company.com" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-secondary">Phone Number</label>
              <input type="text" className="h-10 px-3 rounded-lg border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors" defaultValue="+1 (555) 123-4567" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-secondary">Education</label>
            <input type="text" className="h-10 px-3 rounded-lg border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors" defaultValue="BSc Computer Science, MIT" />
          </div>
          <div className="flex justify-end gap-3 mt-4 pt-5 border-t border-[var(--border-subtle)]">
            <Button variant="ghost" onClick={() => setIsEditOpen(false)} className="rounded-xl">Cancel</Button>
            <Button variant="primary" onClick={() => setIsEditOpen(false)} className="rounded-xl shadow-md px-6">Save Changes</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={isKnowledgeOpen} onClose={() => setIsKnowledgeOpen(false)} title="Feed AI Knowledge">
        <div className="flex flex-col gap-6">
          <p className="text-sm text-secondary">Upload documents or log projects to grow the Twin Assistant's memory.</p>
          
          <div className="border-2 border-dashed border-[var(--border-subtle)] rounded-2xl p-8 flex flex-col items-center justify-center text-center bg-[var(--bg-main)]/50 hover:bg-[var(--bg-main)] transition-colors cursor-pointer group">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
              <FileText size={24} className="text-primary"/>
            </div>
            <h4 className="font-bold text-sm text-primary mb-1">Upload CV / Resume</h4>
            <p className="text-xs text-secondary">PDF, DOCX up to 10MB. The AI will automatically extract skills and experience.</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-[var(--border-subtle)]"></div>
            <span className="text-xs font-bold text-tertiary uppercase tracking-wider">OR</span>
            <div className="flex-1 h-px bg-[var(--border-subtle)]"></div>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-sm">Log Internal Project</h4>
            <input type="text" placeholder="Project Name" className="h-10 px-4 rounded-lg border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors" />
            <textarea placeholder="Describe role, technologies used, and outcomes..." className="p-4 rounded-lg border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors resize-none h-24" />
          </div>

          <div className="flex justify-end gap-3 mt-2 pt-5 border-t border-[var(--border-subtle)]">
            <Button variant="ghost" onClick={() => setIsKnowledgeOpen(false)} className="rounded-xl">Cancel</Button>
            <Button variant="primary" onClick={() => setIsKnowledgeOpen(false)} className="rounded-xl shadow-md px-6">Process Knowledge</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={isRecognitionOpen} onClose={() => setIsRecognitionOpen(false)} title="Log Recognition">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-secondary">Award / Recognition Title</label>
            <input type="text" className="h-10 px-3 rounded-lg border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors" placeholder="e.g. Employee of the Month" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-secondary">Reason</label>
            <textarea className="p-4 rounded-lg border border-[var(--border-subtle)] w-full text-sm outline-none focus:border-primary bg-[var(--bg-main)] focus:bg-white transition-colors resize-none h-24" placeholder="Detail their exceptional contribution..." />
          </div>
          <div className="flex justify-end gap-3 mt-4 pt-5 border-t border-[var(--border-subtle)]">
            <Button variant="ghost" onClick={() => setIsRecognitionOpen(false)} className="rounded-xl">Cancel</Button>
            <Button variant="primary" onClick={() => setIsRecognitionOpen(false)} className="rounded-xl shadow-md px-6">Submit Award</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

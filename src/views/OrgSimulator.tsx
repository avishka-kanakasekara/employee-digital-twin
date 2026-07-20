import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Sliders, RefreshCw } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export const OrgSimulator: React.FC = () => {
  const [headcountChange, setHeadcountChange] = useState(0);
  const [salaryChange, setSalaryChange] = useState(0);
  const [remoteDays, setRemoteDays] = useState(2);
  const [trainingBudget, setTrainingBudget] = useState(0);
  const [simulationData, setSimulationData] = useState<any[] | null>(null);
  
  // Base data + modifier logic for visual effect
  const generateData = () => {
    const baseProductivity = 85;
    const baseAttrition = 4.0;
    const baseBurnout = 35;
    
    return Array.from({length: 6}, (_, i) => {
      const monthMultiplier = (i + 1) * 0.2; // 0.2, 0.4, 0.6, 0.8, 1.0, 1.2
      
      const prodEffect = headcountChange*0.8 + (remoteDays-2)*2 + trainingBudget*1.5;
      const attEffect = -salaryChange*0.8 - (remoteDays-2)*1 - trainingBudget*0.5 + headcountChange*0.2;
      const burnEffect = headcountChange*1.5 - (remoteDays-2)*3 - trainingBudget*0.5;

      return {
        month: `M${i+1}`,
        productivity: Math.max(0, baseProductivity + prodEffect * monthMultiplier),
        attrition: Math.max(0, baseAttrition + attEffect * monthMultiplier),
        burnout: Math.max(0, baseBurnout + burnEffect * monthMultiplier)
      }
    });
  };

  const handleRunSimulation = () => {
    setSimulationData(generateData());
  };

  const handleReset = () => {
    setHeadcountChange(0);
    setSalaryChange(0);
    setRemoteDays(2);
    setTrainingBudget(0);
    setSimulationData(null);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Organizational Future Simulator</h1>
        <p className="text-secondary text-sm">Run 'what-if' scenarios to predict the impact of major decisions before making them.</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Controls */}
        <Card className="col-span-1 flex flex-col gap-6">
          <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] pb-4">
            <Sliders size={20} className="text-primary"/>
            <h3 className="font-bold">Scenario Parameters</h3>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold flex justify-between">
              <span>Headcount Change (%)</span>
              <span className="text-primary">{headcountChange > 0 ? '+' : ''}{headcountChange}%</span>
            </label>
            <input 
              type="range" 
              min="-20" max="20" step="1"
              value={headcountChange}
              onChange={(e) => setHeadcountChange(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <p className="text-xs text-secondary mt-1">Simulate layoffs or aggressive hiring.</p>
          </div>

          <div className="flex flex-col gap-2 mt-4">
            <label className="text-sm font-semibold flex justify-between">
              <span>Salary Adjustment (%)</span>
              <span className="text-success">{salaryChange > 0 ? '+' : ''}{salaryChange}%</span>
            </label>
            <input 
              type="range" 
              min="-10" max="20" step="1"
              value={salaryChange}
              onChange={(e) => setSalaryChange(Number(e.target.value))}
              className="w-full accent-success"
            />
            <p className="text-xs text-secondary mt-1">Impacts attrition probability and stress.</p>
          </div>

          <div className="flex flex-col gap-2 mt-4">
            <label className="text-sm font-semibold flex justify-between">
              <span>Remote Work Days/Week</span>
              <span className="text-info">{remoteDays}</span>
            </label>
            <input 
              type="range" 
              min="0" max="5" step="1"
              value={remoteDays}
              onChange={(e) => setRemoteDays(Number(e.target.value))}
              className="w-full accent-[var(--color-info)]"
            />
            <p className="text-xs text-secondary mt-1">Adjust hybrid work policy.</p>
          </div>

          <div className="flex flex-col gap-2 mt-4">
            <label className="text-sm font-semibold flex justify-between">
              <span>Training Budget Boost (%)</span>
              <span className="text-primary">{trainingBudget > 0 ? '+' : ''}{trainingBudget}%</span>
            </label>
            <input 
              type="range" 
              min="0" max="50" step="5"
              value={trainingBudget}
              onChange={(e) => setTrainingBudget(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <p className="text-xs text-secondary mt-1">Impacts upskilling and long-term productivity.</p>
          </div>

          <div className="mt-auto pt-4 border-t border-[var(--border-subtle)] flex gap-2">
            <Button className="flex-1" onClick={handleRunSimulation}>Run Simulation</Button>
            <Button variant="ghost" onClick={handleReset}><RefreshCw size={18}/></Button>
          </div>
        </Card>

        {/* Results Charts */}
        <div className="col-span-2 flex flex-col gap-6 overflow-y-auto pr-2" style={{ maxHeight: 'calc(100vh - 150px)', scrollbarWidth: 'none' }}>
          {!simulationData ? (
            <Card className="flex flex-col items-center justify-center h-[300px] text-center bg-gray-50 border-dashed">
              <Sliders size={48} className="text-secondary/50 mb-4" />
              <h3 className="font-bold text-lg text-primary mb-2">Ready for Simulation</h3>
              <p className="text-sm text-secondary max-w-sm">Configure your scenario parameters on the left and click "Run Simulation" to generate future projections.</p>
            </Card>
          ) : (
            <>
              <Card className="shrink-0 flex flex-col gap-2 w-full overflow-hidden">
                <h3 className="font-bold text-sm">Projected Productivity Impact</h3>
                <div className="flex justify-center w-full">
                  <LineChart width={550} height={200} data={simulationData} margin={{ top: 5, right: 20, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)"/>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} domain={['dataMin - 5', 'dataMax + 5']}/>
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}/>
                    <Legend />
                    <Line type="monotone" dataKey="productivity" name="Productivity Index" stroke="var(--color-primary)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </div>
              </Card>

              <Card className="shrink-0 flex flex-col gap-2 w-full overflow-hidden">
                <h3 className="font-bold text-sm">Projected Attrition Risk</h3>
                <div className="flex justify-center w-full">
                  <LineChart width={550} height={200} data={simulationData} margin={{ top: 5, right: 20, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)"/>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}/>
                    <Legend />
                    <Line type="monotone" dataKey="attrition" name="Attrition Rate (%)" stroke="var(--color-danger)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </div>
              </Card>

              <Card className="shrink-0 flex flex-col gap-2 w-full overflow-hidden">
                <h3 className="font-bold text-sm">Projected Burnout Risk</h3>
                <div className="flex justify-center w-full">
                  <LineChart width={550} height={200} data={simulationData} margin={{ top: 5, right: 20, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)"/>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}/>
                    <Legend />
                    <Line type="monotone" dataKey="burnout" name="Burnout Score" stroke="var(--color-warning)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </div>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

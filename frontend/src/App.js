import React, { useState, useEffect } from 'react';
import { Calculator, FileText, Save, Download, TrendingUp } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import ROICalculator from './components/ROICalculator';
import ResultsDisplay from './components/ResultsDisplay';
import ScenarioManager from './components/ScenarioManager';
import ReportGenerator from './components/ReportGenerator';

function App() {
  const [currentResults, setCurrentResults] = useState(null);
  const [currentInputs, setCurrentInputs] = useState(null);
  const [activeTab, setActiveTab] = useState('calculator');
  const [isLoading, setIsLoading] = useState(false);

  // Handle calculation results
  const handleCalculationComplete = (results, inputs) => {
    setCurrentResults(results);
    setCurrentInputs(inputs);
    toast.success('ROI calculation completed!');
  };

  // Handle scenario load
  const handleScenarioLoad = (scenario) => {
    setCurrentInputs({
      scenario_name: scenario.scenario_name,
      monthly_invoice_volume: scenario.monthly_invoice_volume,
      num_ap_staff: scenario.num_ap_staff,
      avg_hours_per_invoice: scenario.avg_hours_per_invoice,
      hourly_wage: scenario.hourly_wage,
      error_rate_manual: scenario.error_rate_manual,
      error_cost: scenario.error_cost,
      time_horizon_months: scenario.time_horizon_months,
      one_time_implementation_cost: scenario.one_time_implementation_cost
    });

    setCurrentResults({
      monthly_savings: scenario.monthly_savings,
      cumulative_savings: scenario.cumulative_savings,
      net_savings: scenario.net_savings,
      payback_months: scenario.payback_months,
      roi_percentage: scenario.roi_percentage
    });

    setActiveTab('calculator');
    toast.success(`Loaded scenario: ${scenario.scenario_name}`);
  };

  const tabs = [
    { id: 'calculator', label: 'ROI Calculator', icon: Calculator },
    { id: 'scenarios', label: 'Saved Scenarios', icon: Save },
    { id: 'reports', label: 'Generate Report', icon: FileText }
  ];

  return (
    <div className="min-h-screen">
      <Toaster position="top-right" />
      
      {/* Header */}
      <div className="header">
        <div className="container">
          <h1>
            <TrendingUp className="inline-block mr-4" size={48} />
            Invoicing ROI Simulator
          </h1>
          <p>
            Discover how much you can save by automating your invoice processing. 
            Get instant ROI calculations, save scenarios, and generate professional reports.
          </p>
        </div>
      </div>

      <div className="container">
        {/* Navigation Tabs */}
        <div className="card">
          <div style={{ 
            display: 'flex', 
            gap: '8px', 
            borderBottom: '1px solid #e5e7eb',
            marginBottom: '24px'
          }}>
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`btn ${
                    activeTab === tab.id ? 'btn-primary' : 'btn-secondary'
                  }`}
                  style={{
                    borderRadius: '8px 8px 0 0',
                    border: 'none',
                    borderBottom: activeTab === tab.id ? '2px solid #667eea' : '2px solid transparent'
                  }}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          {activeTab === 'calculator' && (
            <div>
              <div className="grid grid-2" style={{ alignItems: 'flex-start' }}>
                <div>
                  <h2 className="section-title">Calculate Your ROI</h2>
                  <ROICalculator
                    onCalculationComplete={handleCalculationComplete}
                    initialInputs={currentInputs}
                    isLoading={isLoading}
                    setIsLoading={setIsLoading}
                  />
                </div>
                
                <div>
                  {currentResults && (
                    <>
                      <h2 className="section-title">Your Results</h2>
                      <ResultsDisplay 
                        results={currentResults}
                        inputs={currentInputs}
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'scenarios' && (
            <div>
              <h2 className="section-title">Scenario Management</h2>
              <ScenarioManager 
                onScenarioLoad={handleScenarioLoad}
                currentInputs={currentInputs}
                currentResults={currentResults}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
              />
            </div>
          )}

          {activeTab === 'reports' && (
            <div>
              <h2 className="section-title">Generate Professional Report</h2>
              <ReportGenerator 
                currentInputs={currentInputs}
                currentResults={currentResults}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
              />
            </div>
          )}
        </div>

        {/* Quick Stats Footer */}
        {currentResults && (
          <div className="highlight">
            <h3>🎉 Congratulations! Your automation investment is highly profitable</h3>
            <p>
              With <strong>${currentResults.monthly_savings?.toLocaleString()}</strong> in monthly savings 
              and a <strong>{currentResults.roi_percentage}%</strong> ROI, 
              you'll see payback in just <strong>{currentResults.payback_months} months</strong>!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
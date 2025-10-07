import React, { useState, useEffect } from 'react';
import { Save, Trash2, Eye, RefreshCw } from 'lucide-react';
import { scenarioAPI } from '../services/api';
import toast from 'react-hot-toast';

const ScenarioManager = ({ onScenarioLoad, currentInputs, currentResults, isLoading, setIsLoading }) => {
  const [scenarios, setScenarios] = useState([]);
  const [showSaveModal, setShowSaveModal] = useState(false);

  useEffect(() => {
    loadScenarios();
  }, []);

  const loadScenarios = async () => {
    try {
      setIsLoading(true);
      const response = await scenarioAPI.getAll();
      setScenarios(response.scenarios || []);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveScenario = async () => {
    if (!currentInputs || !currentResults) {
      toast.error('Please calculate ROI first before saving');
      return;
    }

    if (!currentInputs.scenario_name?.trim()) {
      toast.error('Please enter a scenario name');
      return;
    }

    try {
      setIsLoading(true);
      const scenarioData = { ...currentInputs, ...currentResults };
      await scenarioAPI.save(scenarioData);
      toast.success('Scenario saved successfully!');
      setShowSaveModal(false);
      loadScenarios();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteScenario = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) {
      return;
    }

    try {
      setIsLoading(true);
      await scenarioAPI.delete(id);
      toast.success('Scenario deleted successfully');
      loadScenarios();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadScenario = async (id) => {
    try {
      setIsLoading(true);
      const response = await scenarioAPI.getById(id);
      onScenarioLoad(response.scenario);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  if (isLoading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() => setShowSaveModal(true)}
          disabled={!currentInputs || !currentResults}
          className="btn btn-primary"
        >
          <Save size={16} />
          Save Current Scenario
        </button>

        <button
          onClick={loadScenarios}
          className="btn btn-secondary"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Scenarios List */}
      <div>
        {scenarios.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ color: '#6b7280', marginBottom: '16px' }}>No saved scenarios yet</p>
            <p style={{ color: '#9ca3af', fontSize: '14px' }}>
              Calculate ROI and save your first scenario to get started
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {scenarios.map((scenario) => (
              <div key={scenario.id} className="scenario-item">
                <div className="scenario-info">
                  <h4>{scenario.scenario_name}</h4>
                  <p>
                    {scenario.monthly_invoice_volume?.toLocaleString()} invoices/month • 
                    {formatCurrency(scenario.monthly_savings)} monthly savings • 
                    {scenario.roi_percentage}% ROI
                  </p>
                  <small style={{ color: '#9ca3af' }}>
                    Created: {new Date(scenario.created_at).toLocaleDateString()}
                  </small>
                </div>

                <div className="scenario-actions">
                  <button
                    onClick={() => handleLoadScenario(scenario.id)}
                    className="btn btn-secondary"
                    style={{ padding: '8px 12px' }}
                  >
                    <Eye size={14} />
                    Load
                  </button>
                  
                  <button
                    onClick={() => handleDeleteScenario(scenario.id, scenario.scenario_name)}
                    className="btn"
                    style={{ 
                      padding: '8px 12px',
                      background: '#fef2f2',
                      color: '#dc2626',
                      border: '1px solid #fecaca'
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Save Modal */}
      {showSaveModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Save Scenario</h3>
            <p style={{ marginBottom: '16px', color: '#6b7280' }}>
              Save your current ROI calculation for future reference
            </p>

            {currentInputs && (
              <div style={{ marginBottom: '20px' }}>
                <label>Scenario Name</label>
                <input
                  type="text"
                  value={currentInputs.scenario_name || ''}
                  onChange={(e) => {
                    const updatedInputs = { ...currentInputs, scenario_name: e.target.value };
                    // This is a bit hacky, but we need to update the parent's state
                    Object.assign(currentInputs, updatedInputs);
                  }}
                  placeholder="Enter scenario name"
                  style={{ marginTop: '8px' }}
                />
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={handleSaveScenario}
                disabled={!currentInputs?.scenario_name?.trim()}
                className="btn btn-primary flex-1"
              >
                <Save size={16} />
                Save Scenario
              </button>
              
              <button
                onClick={() => setShowSaveModal(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScenarioManager;
import React, { useState, useEffect } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { simulationAPI } from '../services/api';
import toast from 'react-hot-toast';

const ROICalculator = ({ onCalculationComplete, initialInputs, isLoading, setIsLoading }) => {
  const [inputs, setInputs] = useState({
    scenario_name: '',
    monthly_invoice_volume: 2000,
    num_ap_staff: 3,
    avg_hours_per_invoice: 0.167,
    hourly_wage: 30,
    error_rate_manual: 0.5,
    error_cost: 100,
    time_horizon_months: 36,
    one_time_implementation_cost: 50000
  });

  useEffect(() => {
    if (initialInputs) {
      setInputs(initialInputs);
    }
  }, [initialInputs]);

  const handleInputChange = (field, value) => {
    setInputs(prev => ({
      ...prev,
      [field]: field.includes('name') ? value : parseFloat(value) || 0
    }));
  };

  const handleCalculate = async () => {
    try {
      setIsLoading(true);
      const response = await simulationAPI.calculate(inputs);
      onCalculationComplete(response.results, response.inputs);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const loadSample = async () => {
    try {
      setIsLoading(true);
      const response = await simulationAPI.getSample();
      setInputs(response.inputs);
      onCalculationComplete(response.results, response.inputs);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="form-group">
        <label>Scenario Name</label>
        <input
          type="text"
          value={inputs.scenario_name}
          onChange={(e) => handleInputChange('scenario_name', e.target.value)}
          placeholder="e.g., Q4_Pilot"
        />
      </div>

      <div className="grid grid-2">
        <div className="form-group">
          <label>Monthly Invoice Volume</label>
          <input
            type="number"
            value={inputs.monthly_invoice_volume}
            onChange={(e) => handleInputChange('monthly_invoice_volume', e.target.value)}
            min="1"
          />
        </div>

        <div className="form-group">
          <label>AP Staff Count</label>
          <input
            type="number"
            value={inputs.num_ap_staff}
            onChange={(e) => handleInputChange('num_ap_staff', e.target.value)}
            min="1"
          />
        </div>
      </div>

      <div className="grid grid-2">
        <div className="form-group">
          <label>Hours per Invoice (Manual)</label>
          <input
            type="number"
            step="0.01"
            value={inputs.avg_hours_per_invoice}
            onChange={(e) => handleInputChange('avg_hours_per_invoice', e.target.value)}
            min="0.01"
          />
        </div>

        <div className="form-group">
          <label>Average Hourly Wage ($)</label>
          <input
            type="number"
            value={inputs.hourly_wage}
            onChange={(e) => handleInputChange('hourly_wage', e.target.value)}
            min="1"
          />
        </div>
      </div>

      <div className="grid grid-2">
        <div className="form-group">
          <label>Manual Error Rate (%)</label>
          <input
            type="number"
            step="0.1"
            value={inputs.error_rate_manual}
            onChange={(e) => handleInputChange('error_rate_manual', e.target.value)}
            min="0"
            max="100"
          />
        </div>

        <div className="form-group">
          <label>Cost per Error ($)</label>
          <input
            type="number"
            value={inputs.error_cost}
            onChange={(e) => handleInputChange('error_cost', e.target.value)}
            min="0"
          />
        </div>
      </div>

      <div className="grid grid-2">
        <div className="form-group">
          <label>Time Horizon (Months)</label>
          <input
            type="number"
            value={inputs.time_horizon_months}
            onChange={(e) => handleInputChange('time_horizon_months', e.target.value)}
            min="1"
          />
        </div>

        <div className="form-group">
          <label>Implementation Cost ($)</label>
          <input
            type="number"
            value={inputs.one_time_implementation_cost}
            onChange={(e) => handleInputChange('one_time_implementation_cost', e.target.value)}
            min="0"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleCalculate}
          disabled={isLoading}
          className="btn btn-primary flex-1"
        >
          <Calculator size={16} />
          {isLoading ? 'Calculating...' : 'Calculate ROI'}
        </button>

        <button
          onClick={loadSample}
          disabled={isLoading}
          className="btn btn-secondary"
        >
          <RotateCcw size={16} />
          Load Sample
        </button>
      </div>
    </div>
  );
};

export default ROICalculator;
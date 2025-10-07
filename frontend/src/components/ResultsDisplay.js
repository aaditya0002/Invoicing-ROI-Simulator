import React from 'react';
import { TrendingUp, DollarSign, Calendar, Target } from 'lucide-react';

const ResultsDisplay = ({ results, inputs }) => {
  if (!results) return null;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatPercent = (value) => {
    return `${value}%`;
  };

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-2">
        <div className="metric-card">
          <div className="metric-value">{formatCurrency(results.monthly_savings)}</div>
          <div className="metric-label">Monthly Savings</div>
        </div>

        <div className="metric-card">
          <div className="metric-value">{results.payback_months} mo</div>
          <div className="metric-label">Payback Period</div>
        </div>

        <div className="metric-card">
          <div className="metric-value">{formatPercent(results.roi_percentage)}</div>
          <div className="metric-label">ROI</div>
        </div>

        <div className="metric-card">
          <div className="metric-value">{formatCurrency(results.net_savings)}</div>
          <div className="metric-label">Net Savings ({inputs?.time_horizon_months}mo)</div>
        </div>
      </div>

      {/* Summary Card */}
      <div className="highlight">
        <h3>💰 Excellent Investment Opportunity!</h3>
        <p>
          Your automation project will generate <strong>{formatCurrency(results.monthly_savings)}</strong> in monthly savings
          with a payback period of just <strong>{results.payback_months} months</strong> and an outstanding 
          <strong> {results.roi_percentage}% ROI</strong> over {inputs?.time_horizon_months} months.
        </p>
      </div>

      {/* Detailed Breakdown */}
      <div className="card" style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}>
        <h4 style={{ marginBottom: '16px', color: '#1f2937' }}>Financial Impact Summary</h4>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span style={{ color: '#6b7280' }}>Total Cumulative Savings:</span>
            <span style={{ fontWeight: '600' }}>{formatCurrency(results.cumulative_savings)}</span>
          </div>
          <div className="flex justify-between">
            <span style={{ color: '#6b7280' }}>Implementation Investment:</span>
            <span style={{ fontWeight: '600' }}>{formatCurrency(inputs?.one_time_implementation_cost || 0)}</span>
          </div>
          <div className="flex justify-between" style={{ borderTop: '1px solid #e5e7eb', paddingTop: '8px' }}>
            <span style={{ color: '#1f2937', fontWeight: '600' }}>Net Financial Benefit:</span>
            <span style={{ fontWeight: '700', color: '#10b981' }}>{formatCurrency(results.net_savings)}</span>
          </div>
        </div>
      </div>

      {/* Benefits List */}
      <div className="card" style={{ background: '#f0fdf4', border: '1px solid #bbf7d0' }}>
        <h4 style={{ marginBottom: '12px', color: '#166534' }}>Key Benefits</h4>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '8px', color: '#166534' }}>✅ Immediate cost reduction from day one</li>
          <li style={{ marginBottom: '8px', color: '#166534' }}>✅ Significant reduction in processing errors</li>
          <li style={{ marginBottom: '8px', color: '#166534' }}>✅ Free up staff for higher-value activities</li>
          <li style={{ marginBottom: '8px', color: '#166534' }}>✅ Improved vendor relationships</li>
          <li style={{ color: '#166534' }}>✅ Enhanced compliance and audit capabilities</li>
        </ul>
      </div>
    </div>
  );
};

export default ResultsDisplay;
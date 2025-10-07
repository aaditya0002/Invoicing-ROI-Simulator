import React, { useState } from 'react';
import { Download, Mail, FileText } from 'lucide-react';
import { reportAPI } from '../services/api';
import toast from 'react-hot-toast';

const ReportGenerator = ({ currentInputs, currentResults, isLoading, setIsLoading }) => {
  const [email, setEmail] = useState('');
  const [showEmailModal, setShowEmailModal] = useState(false);

  const handleGenerateReport = async () => {
    if (!currentInputs || !currentResults) {
      toast.error('Please calculate ROI first before generating a report');
      return;
    }

    setShowEmailModal(true);
  };

  const handleDownloadReport = async () => {
    if (!email.trim()) {
      toast.error('Please enter your email address');
      return;
    }

    if (!email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    try {
      setIsLoading(true);
      
      // Combine inputs and results for the report
      const reportData = {
        ...currentInputs,
        ...currentResults
      };

      await reportAPI.generatePDF(email.trim(), null, reportData);
      
      toast.success('Report generated and downloaded successfully!');
      setShowEmailModal(false);
      setEmail('');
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

  return (
    <div className="space-y-6">
      {/* Report Preview */}
      {currentResults && currentInputs ? (
        <div>
          <div className="card" style={{ background: '#f8fafc' }}>
            <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>Report Preview</h3>
            
            <div className="highlight" style={{ margin: '16px 0' }}>
              <h4>Executive Summary</h4>
              <p>
                <strong>{currentInputs.scenario_name || 'ROI Analysis'}</strong> demonstrates 
                exceptional returns with <strong>{currentResults.roi_percentage}% ROI</strong> and 
                payback in just <strong>{currentResults.payback_months} months</strong>.
              </p>
            </div>

            <div className="grid grid-2" style={{ marginBottom: '20px' }}>
              <div>
                <h5 style={{ color: '#374151', marginBottom: '8px' }}>Key Metrics</h5>
                <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px' }}>
                  <li>Monthly Savings: <strong>{formatCurrency(currentResults.monthly_savings)}</strong></li>
                  <li>Payback Period: <strong>{currentResults.payback_months} months</strong></li>
                  <li>ROI: <strong>{currentResults.roi_percentage}%</strong></li>
                  <li>Net Savings: <strong>{formatCurrency(currentResults.net_savings)}</strong></li>
                </ul>
              </div>
              
              <div>
                <h5 style={{ color: '#374151', marginBottom: '8px' }}>Scenario Details</h5>
                <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px' }}>
                  <li>Invoice Volume: <strong>{currentInputs.monthly_invoice_volume?.toLocaleString()}/month</strong></li>
                  <li>AP Staff Count: <strong>{currentInputs.num_ap_staff}</strong></li>
                  <li>Current Processing: <strong>{currentInputs.avg_hours_per_invoice}h per invoice</strong></li>
                  <li>Time Horizon: <strong>{currentInputs.time_horizon_months} months</strong></li>
                </ul>
              </div>
            </div>

            <div style={{ 
              background: 'white', 
              padding: '16px', 
              borderRadius: '8px',
              border: '1px solid #e5e7eb'
            }}>
              <h5 style={{ color: '#374151', marginBottom: '8px' }}>Report Contents</h5>
              <ul style={{ color: '#6b7280', fontSize: '14px', paddingLeft: '20px' }}>
                <li>Executive summary with key findings</li>
                <li>Detailed financial impact analysis</li>
                <li>Complete scenario parameters</li>
                <li>Implementation benefits breakdown</li>
                <li>Professional formatting for stakeholders</li>
              </ul>
            </div>
          </div>

          <button
            onClick={handleGenerateReport}
            disabled={isLoading}
            className="btn btn-success"
            style={{ width: '100%', padding: '16px' }}
          >
            <Download size={20} />
            Generate Professional PDF Report
          </button>
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <FileText size={48} style={{ color: '#9ca3af', margin: '0 auto 16px' }} />
          <h3 style={{ color: '#6b7280', marginBottom: '8px' }}>No Data Available</h3>
          <p style={{ color: '#9ca3af' }}>
            Please calculate ROI first to generate a professional report
          </p>
        </div>
      )}

      {/* Email Collection Modal */}
      {showEmailModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <Mail size={32} style={{ color: '#667eea', margin: '0 auto 12px' }} />
              <h3>Download Your ROI Report</h3>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>
                Enter your email address to receive your comprehensive ROI analysis report
              </p>
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@company.com"
                style={{ marginTop: '8px' }}
                onKeyPress={(e) => e.key === 'Enter' && handleDownloadReport()}
              />
            </div>

            <div style={{ 
              background: '#f0fdf4', 
              border: '1px solid #bbf7d0',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '20px'
            }}>
              <p style={{ color: '#166534', fontSize: '12px', margin: 0 }}>
                🔒 Your email is used only for report delivery. We respect your privacy and don't send promotional emails.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleDownloadReport}
                disabled={!email.trim() || isLoading}
                className="btn btn-primary flex-1"
              >
                <Download size={16} />
                {isLoading ? 'Generating...' : 'Download Report'}
              </button>
              
              <button
                onClick={() => {
                  setShowEmailModal(false);
                  setEmail('');
                }}
                className="btn btn-secondary"
                disabled={isLoading}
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

export default ReportGenerator;
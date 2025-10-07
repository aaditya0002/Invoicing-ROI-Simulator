const express = require('express');
const validator = require('validator');
const path = require('path');

const router = express.Router();

/**
 * POST /api/reports/generate
 * Generate PDF report with email gate
 */
router.post('/generate', async (req, res) => {
  try {
    const { email, scenario_id, scenario_data } = req.body;

    // Validate email
    if (!email || !validator.isEmail(email)) {
      return res.status(400).json({
        error: 'Valid email address is required',
        message: 'Please provide a valid email to download the report'
      });
    }

    let scenarioData;

    // Get scenario data either from ID or direct data
    if (scenario_id) {
      try {
        scenarioData = await global.db.getScenarioById(scenario_id);
      } catch (err) {
        throw err;
      }

      if (!scenarioData) {
        return res.status(404).json({
          error: 'Scenario not found',
          message: 'Cannot generate report for non-existent scenario'
        });
      }
    } else if (scenario_data) {
      scenarioData = scenario_data;
    } else {
      return res.status(400).json({
        error: 'Scenario data required',
        message: 'Either scenario_id or scenario_data must be provided'
      });
    }

    // Log report generation for lead tracking
    try {
      await global.db.logReport(email, scenario_id || null, 'pdf');
    } catch (err) {
      console.error('Report logging error:', err);
    }

    // Generate HTML content for download
    const htmlContent = generateReportHTML(scenarioData);

    // Set response headers for HTML download
    res.setHeader('Content-Type', 'text/html');
    res.setHeader('Content-Disposition', `attachment; filename="ROI-Report-${scenarioData.scenario_name || 'Analysis'}.html"`);

    res.send(htmlContent);

  } catch (error) {
    console.error('Report generation error:', error);
    res.status(500).json({
      error: 'Report generation failed',
      message: 'Unable to generate PDF report at this time'
    });
  }
});

/**
 * GET /api/reports/preview/:id
 * Preview report HTML (for development)
 */
router.get('/preview/:id', async (req, res) => {
  const scenarioId = parseInt(req.params.id);
  
  if (isNaN(scenarioId)) {
    return res.status(400).json({
      error: 'Invalid scenario ID'
    });
  }

  try {
    const scenario = await global.db.getScenarioById(scenarioId);

    if (!scenario) {
      return res.status(404).json({ error: 'Scenario not found' });
    }

    const htmlContent = generateReportHTML(scenario);
    res.setHeader('Content-Type', 'text/html');
    res.send(htmlContent);
  } catch (err) {
    console.error('Database query error:', err);
    return res.status(500).json({ error: 'Database error' });
  }
});

/**
 * Generate HTML content for PDF report
 */
function generateReportHTML(data) {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ROI Analysis Report - ${data.scenario_name}</title>
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                line-height: 1.6;
                color: #333;
                background: white;
            }
            
            .header {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 40px 20px;
                text-align: center;
            }
            
            .header h1 {
                font-size: 28px;
                margin-bottom: 10px;
            }
            
            .header p {
                font-size: 16px;
                opacity: 0.9;
            }
            
            .container {
                max-width: 800px;
                margin: 0 auto;
                padding: 30px 20px;
            }
            
            .section {
                margin-bottom: 30px;
                padding: 20px;
                border-radius: 8px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            }
            
            .section h2 {
                color: #667eea;
                margin-bottom: 15px;
                padding-bottom: 10px;
                border-bottom: 2px solid #f0f0f0;
            }
            
            .metrics-grid {
                display: flex;
                flex-wrap: wrap;
                gap: 20px;
                margin-top: 20px;
            }
            
            .metric-card {
                flex: 1;
                min-width: 200px;
                background: #f8f9ff;
                padding: 20px;
                border-radius: 8px;
                text-align: center;
                border-left: 4px solid #667eea;
            }
            
            .metric-value {
                font-size: 24px;
                font-weight: bold;
                color: #667eea;
                margin-bottom: 5px;
            }
            
            .metric-label {
                font-size: 14px;
                color: #666;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            
            .input-table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 15px;
            }
            
            .input-table th,
            .input-table td {
                padding: 12px;
                text-align: left;
                border-bottom: 1px solid #ddd;
            }
            
            .input-table th {
                background-color: #f5f5f5;
                font-weight: 600;
            }
            
            .highlight {
                background: linear-gradient(135deg, #28a745, #20c997);
                color: white;
                padding: 20px;
                border-radius: 8px;
                text-align: center;
                margin: 20px 0;
            }
            
            .highlight h3 {
                font-size: 20px;
                margin-bottom: 10px;
            }
            
            .footer {
                margin-top: 40px;
                padding-top: 20px;
                border-top: 2px solid #eee;
                text-align: center;
                color: #666;
                font-size: 12px;
            }
            
            @media print {
                .header {
                    -webkit-print-color-adjust: exact;
                    print-color-adjust: exact;
                }
                
                .highlight {
                    -webkit-print-color-adjust: exact;
                    print-color-adjust: exact;
                }
            }
        </style>
    </head>
    <body>
        <div class="header">
            <h1>Invoicing Automation ROI Analysis</h1>
            <p>Comprehensive Financial Impact Report</p>
        </div>
        
        <div class="container">
            <div class="section">
                <h2>Executive Summary</h2>
                <div class="highlight">
                    <h3>Your automation investment delivers exceptional returns</h3>
                    <p>ROI: <strong>${data.roi_percentage}%</strong> over ${data.time_horizon_months} months with payback in just <strong>${data.payback_months} months</strong></p>
                </div>
                
                <div class="metrics-grid">
                    <div class="metric-card">
                        <div class="metric-value">$${data.monthly_savings?.toLocaleString() || 'N/A'}</div>
                        <div class="metric-label">Monthly Savings</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">${data.payback_months || 'N/A'} mo</div>
                        <div class="metric-label">Payback Period</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">${data.roi_percentage}%</div>
                        <div class="metric-label">ROI</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">$${data.net_savings?.toLocaleString() || 'N/A'}</div>
                        <div class="metric-label">Net Savings (${data.time_horizon_months}mo)</div>
                    </div>
                </div>
            </div>
            
            <div class="section">
                <h2>Scenario Details: ${data.scenario_name}</h2>
                <table class="input-table">
                    <tr>
                        <th>Parameter</th>
                        <th>Value</th>
                    </tr>
                    <tr>
                        <td>Monthly Invoice Volume</td>
                        <td>${data.monthly_invoice_volume?.toLocaleString() || 'N/A'} invoices</td>
                    </tr>
                    <tr>
                        <td>AP Staff Count</td>
                        <td>${data.num_ap_staff || 'N/A'} employees</td>
                    </tr>
                    <tr>
                        <td>Hours per Invoice (Manual)</td>
                        <td>${data.avg_hours_per_invoice || 'N/A'} hours</td>
                    </tr>
                    <tr>
                        <td>Average Hourly Wage</td>
                        <td>$${data.hourly_wage || 'N/A'}</td>
                    </tr>
                    <tr>
                        <td>Manual Error Rate</td>
                        <td>${data.error_rate_manual || 'N/A'}%</td>
                    </tr>
                    <tr>
                        <td>Cost per Error</td>
                        <td>$${data.error_cost || 'N/A'}</td>
                    </tr>
                    <tr>
                        <td>Implementation Cost</td>
                        <td>$${data.one_time_implementation_cost?.toLocaleString() || 'N/A'}</td>
                    </tr>
                    <tr>
                        <td>Analysis Period</td>
                        <td>${data.time_horizon_months || 'N/A'} months</td>
                    </tr>
                </table>
            </div>
            
            <div class="section">
                <h2>Financial Impact Analysis</h2>
                <p><strong>Monthly Labor Cost (Current):</strong> Significant manual processing costs due to time-intensive invoice handling</p>
                <p><strong>Error Reduction:</strong> Automation dramatically reduces costly processing errors</p>
                <p><strong>Efficiency Gains:</strong> Streamlined workflow reduces processing time by up to 80%</p>
                <p><strong>Cumulative Benefit:</strong> $${data.cumulative_savings?.toLocaleString() || 'N/A'} in total savings over ${data.time_horizon_months} months</p>
            </div>
            
            <div class="section">
                <h2>Key Benefits</h2>
                <ul style="list-style-type: none; padding-left: 0;">
                    <li style="margin-bottom: 10px;">✅ <strong>Immediate Impact:</strong> Start seeing savings from month one</li>
                    <li style="margin-bottom: 10px;">✅ <strong>Scalable Solution:</strong> Savings increase with invoice volume</li>
                    <li style="margin-bottom: 10px;">✅ <strong>Risk Reduction:</strong> Fewer errors mean better vendor relationships</li>
                    <li style="margin-bottom: 10px;">✅ <strong>Staff Reallocation:</strong> Free up talent for strategic initiatives</li>
                    <li style="margin-bottom: 10px;">✅ <strong>Compliance:</strong> Improved audit trails and documentation</li>
                </ul>
            </div>
            
            <div class="footer">
                <p>Report generated on ${currentDate}</p>
                <p>This analysis is based on industry benchmarks and your specific operational parameters</p>
            </div>
        </div>
    </body>
    </html>
  `;
}

module.exports = router;
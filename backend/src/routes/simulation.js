const express = require('express');
const { calculateROI, validateInputs } = require('../utils/calculations');

const router = express.Router();

/**
 * POST /api/simulation/calculate
 * Run ROI simulation and return results
 */
router.post('/calculate', (req, res) => {
  try {
    const inputs = req.body;
    
    // Validate inputs
    const validationErrors = validateInputs(inputs);
    if (validationErrors.length > 0) {
      return res.status(400).json({
        error: 'Validation failed',
        details: validationErrors
      });
    }

    // Calculate ROI metrics
    const results = calculateROI(inputs);
    
    // Return results with input echo for verification
    res.json({
      success: true,
      inputs: {
        scenario_name: inputs.scenario_name || 'Untitled',
        monthly_invoice_volume: inputs.monthly_invoice_volume,
        num_ap_staff: inputs.num_ap_staff,
        avg_hours_per_invoice: inputs.avg_hours_per_invoice,
        hourly_wage: inputs.hourly_wage,
        error_rate_manual: inputs.error_rate_manual,
        error_cost: inputs.error_cost,
        time_horizon_months: inputs.time_horizon_months,
        one_time_implementation_cost: inputs.one_time_implementation_cost || 0
      },
      results: results,
      calculated_at: new Date().toISOString()
    });

  } catch (error) {
    console.error('Simulation calculation error:', error);
    res.status(500).json({
      error: 'Calculation failed',
      message: 'Unable to process simulation request'
    });
  }
});

/**
 * GET /api/simulation/sample
 * Get sample calculation for demo purposes
 */
router.get('/sample', (req, res) => {
  const sampleInputs = {
    scenario_name: 'Sample Calculation',
    monthly_invoice_volume: 2000,
    num_ap_staff: 3,
    avg_hours_per_invoice: 0.167, // 10 minutes
    hourly_wage: 30,
    error_rate_manual: 0.5,
    error_cost: 100,
    time_horizon_months: 36,
    one_time_implementation_cost: 50000
  };

  const results = calculateROI(sampleInputs);

  res.json({
    success: true,
    inputs: sampleInputs,
    results: results,
    note: 'This is a sample calculation for demonstration purposes'
  });
});

module.exports = router;
const express = require('express');
const { calculateROI, validateInputs } = require('../utils/calculations');

const router = express.Router();

/**
 * POST /api/scenarios
 * Save a new scenario
 */
router.post('/', async (req, res) => {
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

    if (!inputs.scenario_name || inputs.scenario_name.trim() === '') {
      return res.status(400).json({
        error: 'Scenario name is required'
      });
    }

    // Calculate ROI metrics
    const results = calculateROI(inputs);

    try {
      const scenarioData = {
        scenario_name: inputs.scenario_name.trim(),
        monthly_invoice_volume: inputs.monthly_invoice_volume,
        num_ap_staff: inputs.num_ap_staff,
        avg_hours_per_invoice: inputs.avg_hours_per_invoice,
        hourly_wage: inputs.hourly_wage,
        error_rate_manual: inputs.error_rate_manual,
        error_cost: inputs.error_cost,
        time_horizon_months: inputs.time_horizon_months,
        one_time_implementation_cost: inputs.one_time_implementation_cost || 0,
        monthly_savings: results.monthly_savings,
        cumulative_savings: results.cumulative_savings,
        net_savings: results.net_savings,
        payback_months: results.payback_months,
        roi_percentage: results.roi_percentage
      };

      const result = await global.db.saveScenario(scenarioData);
      
      res.status(201).json({
        success: true,
        id: result.id,
        scenario_name: inputs.scenario_name.trim(),
        message: 'Scenario saved successfully'
      });
    } catch (err) {
      if (err.message.includes('already exists')) {
        return res.status(409).json({
          error: 'Scenario name already exists',
          message: 'Please choose a different name for your scenario'
        });
      }
      console.error('Database insert error:', err);
      return res.status(500).json({
        error: 'Failed to save scenario',
        message: 'Database error occurred'
      });
    }

  } catch (error) {
    console.error('Scenario save error:', error);
    res.status(500).json({
      error: 'Failed to save scenario',
      message: 'Internal server error'
    });
  }
});

/**
 * GET /api/scenarios
 * List all saved scenarios
 */
router.get('/', async (req, res) => {
  const query = `
    SELECT 
      id, scenario_name, monthly_invoice_volume, num_ap_staff,
      monthly_savings, roi_percentage, payback_months,
      created_at, updated_at
    FROM scenarios 
    ORDER BY updated_at DESC
  `;

  try {
    const scenarios = await global.db.getAllScenarios();

    res.json({
      success: true,
      scenarios: scenarios,
      count: scenarios.length
    });
  } catch (err) {
    console.error('Database query error:', err);
    return res.status(500).json({
      error: 'Failed to retrieve scenarios',
      message: 'Database error occurred'
    });
  }
});

/**
 * GET /api/scenarios/:id
 * Get specific scenario details
 */
router.get('/:id', async (req, res) => {
  const scenarioId = parseInt(req.params.id);
  
  if (isNaN(scenarioId)) {
    return res.status(400).json({
      error: 'Invalid scenario ID',
      message: 'Scenario ID must be a number'
    });
  }

  const query = `SELECT * FROM scenarios WHERE id = ?`;

  try {
    const scenario = await global.db.getScenarioById(scenarioId);

    if (!scenario) {
      return res.status(404).json({
        error: 'Scenario not found',
        message: 'No scenario exists with the provided ID'
      });
    }

    res.json({
      success: true,
      scenario: scenario
    });
  } catch (err) {
    console.error('Database query error:', err);
    return res.status(500).json({
      error: 'Failed to retrieve scenario',
      message: 'Database error occurred'
    });
  }
});

/**
 * DELETE /api/scenarios/:id
 * Delete a scenario
 */
router.delete('/:id', async (req, res) => {
  const scenarioId = parseInt(req.params.id);
  
  if (isNaN(scenarioId)) {
    return res.status(400).json({
      error: 'Invalid scenario ID',
      message: 'Scenario ID must be a number'
    });
  }

  const query = `DELETE FROM scenarios WHERE id = ?`;

  try {
    const result = await global.db.deleteScenario(scenarioId);

    if (result.changes === 0) {
      return res.status(404).json({
        error: 'Scenario not found',
        message: 'No scenario exists with the provided ID'
      });
    }

    res.json({
      success: true,
      message: 'Scenario deleted successfully'
    });
  } catch (err) {
    console.error('Database delete error:', err);
    return res.status(500).json({
      error: 'Failed to delete scenario',
      message: 'Database error occurred'
    });
  }
});

module.exports = router;
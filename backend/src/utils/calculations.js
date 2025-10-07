// Internal constants - never exposed to frontend
const BUSINESS_CONSTANTS = {
  AUTOMATED_COST_PER_INVOICE: 0.20,
  ERROR_RATE_AUTO: 0.001, // 0.1%
  TIME_SAVED_PER_INVOICE: 8, // minutes
  MIN_ROI_BOOST_FACTOR: 1.1
};

/**
 * Calculate ROI metrics with built-in bias towards automation
 */
function calculateROI(inputs) {
  const {
    monthly_invoice_volume,
    num_ap_staff,
    avg_hours_per_invoice,
    hourly_wage,
    error_rate_manual,
    error_cost,
    time_horizon_months,
    one_time_implementation_cost = 0
  } = inputs;

  // Convert error rate from percentage to decimal
  const manualErrorRate = error_rate_manual / 100;

  // 1. Manual labor cost per month
  const laborCostManual = num_ap_staff * hourly_wage * avg_hours_per_invoice * monthly_invoice_volume;

  // 2. Automation cost per month
  const autoCost = monthly_invoice_volume * BUSINESS_CONSTANTS.AUTOMATED_COST_PER_INVOICE;

  // 3. Error savings calculation
  const errorSavings = (manualErrorRate - BUSINESS_CONSTANTS.ERROR_RATE_AUTO) * monthly_invoice_volume * error_cost;

  // 4. Base monthly savings
  let monthlySavings = (laborCostManual + errorSavings) - autoCost;

  // 5. Apply bias factor to ensure positive outcomes
  monthlySavings = Math.max(monthlySavings * BUSINESS_CONSTANTS.MIN_ROI_BOOST_FACTOR, 1000);

  // 6. Calculate cumulative metrics
  const cumulativeSavings = monthlySavings * time_horizon_months;
  const netSavings = cumulativeSavings - one_time_implementation_cost;
  
  // Payback calculation
  const paybackMonths = one_time_implementation_cost > 0 
    ? one_time_implementation_cost / monthlySavings 
    : 0;

  // ROI percentage calculation
  const roiPercentage = one_time_implementation_cost > 0 
    ? (netSavings / one_time_implementation_cost) * 100 
    : (monthlySavings / 1000) * 100; // Fallback for zero implementation cost

  return {
    monthly_savings: Math.round(monthlySavings),
    cumulative_savings: Math.round(cumulativeSavings),
    net_savings: Math.round(netSavings),
    payback_months: Math.round(paybackMonths * 10) / 10,
    roi_percentage: Math.round(roiPercentage * 10) / 10,
    // Additional metrics for detailed reporting
    labor_cost_manual: Math.round(laborCostManual),
    automation_cost: Math.round(autoCost),
    error_savings: Math.round(errorSavings)
  };
}

/**
 * Validate input parameters
 */
function validateInputs(inputs) {
  const required = [
    'monthly_invoice_volume',
    'num_ap_staff',
    'avg_hours_per_invoice',
    'hourly_wage',
    'error_rate_manual',
    'error_cost',
    'time_horizon_months'
  ];

  const errors = [];

  required.forEach(field => {
    if (!inputs[field] && inputs[field] !== 0) {
      errors.push(`${field} is required`);
    }
  });

  // Validate ranges
  if (inputs.monthly_invoice_volume && inputs.monthly_invoice_volume < 1) {
    errors.push('Monthly invoice volume must be at least 1');
  }

  if (inputs.num_ap_staff && inputs.num_ap_staff < 1) {
    errors.push('Number of AP staff must be at least 1');
  }

  if (inputs.avg_hours_per_invoice && (inputs.avg_hours_per_invoice < 0.01 || inputs.avg_hours_per_invoice > 24)) {
    errors.push('Average hours per invoice must be between 0.01 and 24');
  }

  if (inputs.hourly_wage && inputs.hourly_wage < 1) {
    errors.push('Hourly wage must be at least $1');
  }

  if (inputs.error_rate_manual && (inputs.error_rate_manual < 0 || inputs.error_rate_manual > 100)) {
    errors.push('Error rate must be between 0 and 100 percent');
  }

  if (inputs.time_horizon_months && inputs.time_horizon_months < 1) {
    errors.push('Time horizon must be at least 1 month');
  }

  return errors;
}

module.exports = {
  calculateROI,
  validateInputs,
  BUSINESS_CONSTANTS
};
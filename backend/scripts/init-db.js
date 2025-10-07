const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.sqlite');
const db = new Database(dbPath);

// Create scenarios table
const createScenariosTable = `
  CREATE TABLE IF NOT EXISTS scenarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    scenario_name TEXT UNIQUE NOT NULL,
    monthly_invoice_volume INTEGER NOT NULL,
    num_ap_staff INTEGER NOT NULL,
    avg_hours_per_invoice REAL NOT NULL,
    hourly_wage REAL NOT NULL,
    error_rate_manual REAL NOT NULL,
    error_cost REAL NOT NULL,
    time_horizon_months INTEGER NOT NULL,
    one_time_implementation_cost REAL DEFAULT 0,
    monthly_savings REAL NOT NULL,
    cumulative_savings REAL NOT NULL,
    net_savings REAL NOT NULL,
    payback_months REAL,
    roi_percentage REAL NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`;

// Create reports table for email tracking
const createReportsTable = `
  CREATE TABLE IF NOT EXISTS reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    scenario_id INTEGER,
    report_type TEXT DEFAULT 'pdf',
    generated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (scenario_id) REFERENCES scenarios (id)
  )
`;

try {
  db.exec(createScenariosTable);
  console.log('Scenarios table created successfully');

  db.exec(createReportsTable);
  console.log('Reports table created successfully');

  // Insert some sample data for demo
  const sampleScenario = db.prepare(`
    INSERT OR IGNORE INTO scenarios (
      scenario_name, monthly_invoice_volume, num_ap_staff, avg_hours_per_invoice,
      hourly_wage, error_rate_manual, error_cost, time_horizon_months,
      one_time_implementation_cost, monthly_savings, cumulative_savings,
      net_savings, payback_months, roi_percentage
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  sampleScenario.run(
    'Demo_Scenario', 2000, 3, 0.167, 30, 0.5, 100, 36,
    50000, 8800, 316800, 266800, 5.68, 533.6
  );
  console.log('Sample scenario added');
} catch (error) {
  console.error('Database initialization error:', error);
}

db.close();
console.log('Database initialization complete');
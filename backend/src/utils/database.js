const fs = require('fs-extra');
const path = require('path');

class JSONDatabase {
  constructor() {
    this.dataDir = path.join(__dirname, 'data');
    this.scenariosFile = path.join(this.dataDir, 'scenarios.json');
    this.reportsFile = path.join(this.dataDir, 'reports.json');
    this.init();
  }

  async init() {
    try {
      await fs.ensureDir(this.dataDir);
      
      // Initialize scenarios file
      if (!await fs.pathExists(this.scenariosFile)) {
        await fs.writeJson(this.scenariosFile, []);
      }
      
      // Initialize reports file
      if (!await fs.pathExists(this.reportsFile)) {
        await fs.writeJson(this.reportsFile, []);
      }
      
      console.log('JSON Database initialized');
    } catch (error) {
      console.error('Database initialization error:', error);
    }
  }

  async getAllScenarios() {
    try {
      return await fs.readJson(this.scenariosFile);
    } catch (error) {
      console.error('Error reading scenarios:', error);
      return [];
    }
  }

  async getScenarioById(id) {
    try {
      const scenarios = await this.getAllScenarios();
      return scenarios.find(s => s.id === parseInt(id));
    } catch (error) {
      console.error('Error getting scenario by ID:', error);
      return null;
    }
  }

  async saveScenario(scenarioData) {
    try {
      const scenarios = await this.getAllScenarios();
      
      // Check for duplicate names
      const existing = scenarios.find(s => s.scenario_name === scenarioData.scenario_name);
      if (existing) {
        throw new Error('Scenario name already exists');
      }
      
      // Generate ID
      const id = scenarios.length > 0 ? Math.max(...scenarios.map(s => s.id)) + 1 : 1;
      
      const newScenario = {
        id,
        ...scenarioData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      
      scenarios.push(newScenario);
      await fs.writeJson(this.scenariosFile, scenarios, { spaces: 2 });
      
      return { id };
    } catch (error) {
      throw error;
    }
  }

  async deleteScenario(id) {
    try {
      const scenarios = await this.getAllScenarios();
      const index = scenarios.findIndex(s => s.id === parseInt(id));
      
      if (index === -1) {
        return { changes: 0 };
      }
      
      scenarios.splice(index, 1);
      await fs.writeJson(this.scenariosFile, scenarios, { spaces: 2 });
      
      return { changes: 1 };
    } catch (error) {
      throw error;
    }
  }

  async logReport(email, scenarioId, reportType) {
    try {
      const reports = await fs.readJson(this.reportsFile);
      const newReport = {
        id: reports.length + 1,
        email,
        scenario_id: scenarioId,
        report_type: reportType,
        generated_at: new Date().toISOString()
      };
      
      reports.push(newReport);
      await fs.writeJson(this.reportsFile, reports, { spaces: 2 });
    } catch (error) {
      console.error('Error logging report:', error);
    }
  }
}

module.exports = JSONDatabase;
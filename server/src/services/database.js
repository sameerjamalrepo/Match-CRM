import fs from 'fs';
import path from 'path';
import generateAllProfiles from '../data/profiles.js';

const dataDir = './data';
const customersFile = path.join(dataDir, 'customers.json');
const matchesFile = path.join(dataDir, 'matches.json');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize with dummy data if files don't exist
if (!fs.existsSync(customersFile)) {
  const profiles = generateAllProfiles();
  fs.writeFileSync(customersFile, JSON.stringify(profiles, null, 2));
  console.log('Initialized customers.json with 100 dummy profiles');
}

if (!fs.existsSync(matchesFile)) {
  fs.writeFileSync(matchesFile, JSON.stringify([], null, 2));
  console.log('Initialized matches.json');
}

// Database operations
const db = {
  // Read all customers
  getAllCustomers: () => {
    const data = fs.readFileSync(customersFile, 'utf8');
    return JSON.parse(data);
  },

  // Get customer by ID
  getCustomerById: (id) => {
    const customers = db.getAllCustomers();
    return customers.find(c => c.id === id);
  },

  // Get customers by gender
  getCustomersByGender: (gender) => {
    const customers = db.getAllCustomers();
    return customers.filter(c => c.gender === gender);
  },

  // Get verified customers
  getVerifiedCustomers: () => {
    const customers = db.getAllCustomers();
    return customers.filter(c => c.verified);
  },

  // Update customer
  updateCustomer: (id, updates) => {
    const customers = db.getAllCustomers();
    const index = customers.findIndex(c => c.id === id);
    if (index !== -1) {
      customers[index] = { ...customers[index], ...updates };
      fs.writeFileSync(customersFile, JSON.stringify(customers, null, 2));
      return customers[index];
    }
    return null;
  },

  // Get all matches
  getAllMatches: () => {
    const data = fs.readFileSync(matchesFile, 'utf8');
    return JSON.parse(data);
  },

  // Get matches for a customer
  getMatchesForCustomer: (customerId) => {
    const matches = db.getAllMatches();
    return matches.filter(m => m.customerId === customerId);
  },

  // Save a match
  saveMatch: (match) => {
    const matches = db.getAllMatches();
    const existingIndex = matches.findIndex(
      m => m.customerId === match.customerId && m.suggestedId === match.suggestedId
    );
    
    if (existingIndex === -1) {
      matches.push({
        ...match,
        createdAt: new Date().toISOString()
      });
      fs.writeFileSync(matchesFile, JSON.stringify(matches, null, 2));
    }
    return match;
  },

  // Update match status
  updateMatchStatus: (customerId, suggestedId, status) => {
    const matches = db.getAllMatches();
    const match = matches.find(m => m.customerId === customerId && m.suggestedId === suggestedId);
    if (match) {
      match.status = status;
      match.updatedAt = new Date().toISOString();
      fs.writeFileSync(matchesFile, JSON.stringify(matches, null, 2));
    }
    return match;
  }
};

export default db;

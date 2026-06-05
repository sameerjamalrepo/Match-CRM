import db from '../services/database.js';
import MatchingService from '../services/matching.js';
import AIService from '../services/openai.js';

export const getAllCustomers = (req, res) => {
  try {
    const customers = db.getAllCustomers();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCustomerById = (req, res) => {
  try {
    const { id } = req.params;
    const customer = db.getCustomerById(id);

    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json(customer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMatches = async (req, res) => {
  try {
    const { customerId } = req.params;
    const { limit = 10, useAI = true } = req.query;

    const customer = db.getCustomerById(customerId);
    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    // Find potential matches
    const matches = MatchingService.findMatches(customerId, parseInt(limit));

    // If useAI is true, generate explanations for each match
    if (useAI === 'true') {
      for (let i = 0; i < matches.length; i++) {
        try {
          const explanation = await AIService.generateMatchExplanation(
            customer,
            db.getCustomerById(matches[i].suggestedId),
            matches[i].weights
          );
          matches[i].explanation = explanation;
          matches[i].scoreReason = matches[i].score >= 80 ? 'High Potential Match' : 
                                    matches[i].score >= 70 ? 'Good Compatibility' : 
                                    'Compatible Match';
        } catch (aiError) {
          console.error('AI error:', aiError);
          matches[i].explanation = 'Strong compatibility match based on profile analysis';
        }
      }
    }

    res.json(matches);
  } catch (error) {
    console.error('Matching error:', error);
    res.status(500).json({ error: error.message });
  }
};

export const sendMatch = async (req, res) => {
  try {
    const { customerId, suggestedId } = req.body;

    const customer = db.getCustomerById(customerId);
    const suggested = db.getCustomerById(suggestedId);

    if (!customer || !suggested) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    // Generate personalized introduction
    let emailIntro = '';
    try {
      emailIntro = await AIService.generateEmailIntro(customer, suggested);
    } catch (aiError) {
      console.error('AI intro error:', aiError);
      emailIntro = `Hi ${suggested.firstName}, ${customer.firstName} from ${customer.city} would like to get to know you better. Please review their profile.`;
    }

    // Save match
    MatchingService.saveMatchSuggestion(
      customerId,
      suggested,
      0,
      {},
      emailIntro
    );

    // Update match status
    db.updateMatchStatus(customerId, suggestedId, 'sent');

    // Mock email notification
    const emailData = {
      to: suggested.email,
      from: customer.firstName,
      subject: `New Match: ${customer.firstName} would like to connect`,
      body: emailIntro,
      profile: {
        name: `${customer.firstName} ${customer.lastName}`,
        age: new Date().getFullYear() - new Date(customer.dateOfBirth).getFullYear(),
        city: customer.city,
        designation: customer.designation,
        company: customer.company,
        photoUrl: customer.photoUrl
      }
    };

    console.log('Mock email sent:', emailData);

    res.json({
      success: true,
      message: 'Match sent successfully',
      notification: emailData
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateCustomerNotes = (req, res) => {
  try {
    const { customerId } = req.params;
    const { notes } = req.body;

    const updated = db.updateCustomer(customerId, { notes });

    if (!updated) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const searchCustomers = (req, res) => {
  try {
    const { q, gender, city, minAge, maxAge } = req.query;
    let results = db.getAllCustomers();

    if (q) {
      const query = q.toLowerCase();
      results = results.filter(c => 
        c.firstName.toLowerCase().includes(query) ||
        c.lastName.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query)
      );
    }

    if (gender) {
      results = results.filter(c => c.gender === gender);
    }

    if (city) {
      results = results.filter(c => c.city.toLowerCase() === city.toLowerCase());
    }

    if (minAge || maxAge) {
      results = results.filter(c => {
        const age = new Date().getFullYear() - new Date(c.dateOfBirth).getFullYear();
        if (minAge && age < parseInt(minAge)) return false;
        if (maxAge && age > parseInt(maxAge)) return false;
        return true;
      });
    }

    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export default {
  getAllCustomers,
  getCustomerById,
  getMatches,
  sendMatch,
  updateCustomerNotes,
  searchCustomers
};

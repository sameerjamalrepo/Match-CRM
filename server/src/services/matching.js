import db from './database.js';

class MatchingService {
  /**
   * Calculate compatibility score between two profiles
   * Gender-specific logic as per research
   */
  static calculateCompatibilityScore(userProfile, candidateProfile) {
    let score = 0;
    const weights = {};

    if (userProfile.gender === 'male') {
      // For male users: traditional preferences
      score += this.scoreLocationMatch(userProfile, candidateProfile, 30, weights);
      score += this.scoreAgeMatch(userProfile, candidateProfile, 20, weights);
      score += this.scoreIncomeMatch(userProfile, candidateProfile, 20, weights);
      score += this.scoreValuesMatch(userProfile, candidateProfile, 20, weights);
      score += this.scorePhysicalMatch(userProfile, candidateProfile, 10, weights);
    } else {
      // For female users: focus on stability and values
      score += this.scoreLocationMatch(userProfile, candidateProfile, 30, weights);
      score += this.scoreCareerStability(userProfile, candidateProfile, 25, weights);
      score += this.scoreIncomeMatch(userProfile, candidateProfile, 20, weights);
      score += this.scoreValuesMatch(userProfile, candidateProfile, 20, weights);
      score += this.scoreAgeMatch(userProfile, candidateProfile, 5, weights);
    }

    return {
      score: Math.round(score),
      weights,
      matches: score >= 65
    };
  }

  /**
   * Location compatibility (both must be in or willing to relocate to same city)
   */
  static scoreLocationMatch(user, candidate, weight, weights) {
    const sameCity = user.city === candidate.city;
    const bothWillingToRelocate = user.openToRelocate !== 'No' && candidate.openToRelocate !== 'No';

    let score = 0;
    if (sameCity) {
      score = weight; // Full score if same city
    } else if (bothWillingToRelocate) {
      score = weight * 0.7; // 70% if both willing to relocate
    } else if (user.openToRelocate !== 'No' || candidate.openToRelocate !== 'No') {
      score = weight * 0.3; // 30% if one is willing
    }

    weights.location = score;
    return score;
  }

  /**
   * Age compatibility: for males prefer younger/same age, for females prefer slightly older
   */
  static scoreAgeMatch(user, candidate, weight, weights) {
    const userAge = new Date().getFullYear() - new Date(user.dateOfBirth).getFullYear();
    const candidateAge = new Date().getFullYear() - new Date(candidate.dateOfBirth).getFullYear();
    const ageDiff = candidateAge - userAge;

    let score = 0;
    if (user.gender === 'male') {
      // Males prefer younger or same age
      if (ageDiff <= 0 && ageDiff >= -5) score = weight;
      else if (ageDiff >= -8 && ageDiff < -5) score = weight * 0.7;
      else if (ageDiff > 0 && ageDiff <= 3) score = weight * 0.5;
    } else {
      // Females slightly prefer older
      if (ageDiff >= 0 && ageDiff <= 8) score = weight;
      else if (ageDiff > 8 && ageDiff <= 12) score = weight * 0.6;
      else if (ageDiff < 0 && ageDiff >= -3) score = weight * 0.7;
    }

    weights.age = score;
    return score;
  }

  /**
   * Income compatibility: for males prefer lower/equal, for females prefer higher
   */
  static scoreIncomeMatch(user, candidate, weight, weights) {
    const incomeDiff = candidate.income - user.income;
    const percentDiff = (incomeDiff / user.income) * 100;

    let score = 0;
    if (user.gender === 'male') {
      // Males prefer equal or slightly lower income
      if (percentDiff <= 0 && percentDiff >= -30) score = weight;
      else if (percentDiff > -30 && percentDiff <= -5) score = weight * 0.8;
      else if (percentDiff > 0 && percentDiff <= 20) score = weight * 0.5;
    } else {
      // Females prefer equal or higher income
      if (percentDiff >= -10 && percentDiff <= 50) score = weight;
      else if (percentDiff > -20 && percentDiff < -10) score = weight * 0.7;
      else if (percentDiff > 50 && percentDiff <= 100) score = weight * 0.8;
    }

    weights.income = score;
    return score;
  }

  /**
   * Values alignment: kids, pets, lifestyle preferences
   */
  static scoreValuesMatch(user, candidate, weight, weights) {
    let score = 0;
    let matches = 0;
    let total = 3;

    // Kids preference
    if (user.wantKids === candidate.wantKids || 
        (user.wantKids === 'Maybe' || candidate.wantKids === 'Maybe')) {
      matches++;
    }

    // Pets preference
    if (user.openToPets === candidate.openToPets ||
        (user.openToPets === 'Maybe' || candidate.openToPets === 'Maybe')) {
      matches++;
    }

    // Dietary preference (vegetarian alignment)
    if (user.dietaryPreference === candidate.dietaryPreference) {
      matches++;
    }

    score = (matches / total) * weight;
    weights.values = Math.round(score);
    return score;
  }

  /**
   * Physical compatibility: height preference
   */
  static scorePhysicalMatch(user, candidate, weight, weights) {
    const heightDiff = candidate.height - user.height;

    let score = 0;
    if (user.gender === 'male') {
      // Males prefer slightly shorter women
      if (heightDiff < 0 && heightDiff >= -1) score = weight;
      else if (heightDiff >= -1.5 && heightDiff < -1) score = weight * 0.8;
      else if (heightDiff < -1.5) score = weight * 0.4;
      else if (heightDiff >= 0 && heightDiff <= 0.5) score = weight * 0.5;
    } else {
      // Females prefer equal or taller men
      if (heightDiff >= 0 && heightDiff <= 0.5) score = weight;
      else if (heightDiff > 0.5 && heightDiff <= 1) score = weight * 0.8;
      else if (heightDiff < 0 && heightDiff >= -0.25) score = weight * 0.6;
    }

    weights.physical = Math.round(score);
    return score;
  }

  /**
   * Career stability score for female users
   */
  static scoreCareerStability(user, candidate, weight, weights) {
    const stableCompanies = ['Google', 'Amazon', 'Microsoft', 'Apple', 'Facebook',
      'TCS', 'Infosys', 'Wipro', 'HCL', 'Cognizant', 'Accenture', 'Goldman Sachs',
      'JP Morgan', 'Morgan Stanley', 'KPMG', 'Deloitte', 'PwC', 'EY'];
    
    const seniorRoles = ['Manager', 'Senior Manager', 'Director', 'Tech Lead', 'Architect'];
    
    let score = 0;
    let stability = 0;
    
    if (stableCompanies.includes(candidate.company)) stability += 0.5;
    if (seniorRoles.some(role => candidate.designation.includes(role))) stability += 0.3;
    if (candidate.income > 2000000) stability += 0.2; // 20 LPA+

    score = Math.min(stability, 1) * weight;
    weights.careerStability = Math.round(score);
    return score;
  }

  /**
   * Find potential matches for a customer
   */
  static findMatches(customerId, limit = 10) {
    const user = db.getCustomerById(customerId);
    if (!user) return [];

    const oppositeGender = user.gender === 'male' ? 'female' : 'male';
    const candidates = db.getCustomersByGender(oppositeGender);

    // Filter for verified profiles and basic compatibility
    const potentialMatches = candidates
      .filter(c => c.verified && c.status === 'Active')
      .map(candidate => ({
        candidate,
        ...this.calculateCompatibilityScore(user, candidate)
      }))
      .filter(m => m.matches) // Only show high compatibility matches
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(m => ({
        suggestedId: m.candidate.id,
        score: m.score,
        weights: m.weights,
        profile: {
          id: m.candidate.id,
          firstName: m.candidate.firstName,
          lastName: m.candidate.lastName,
          gender: m.candidate.gender,
          age: new Date().getFullYear() - new Date(m.candidate.dateOfBirth).getFullYear(),
          city: m.candidate.city,
          height: m.candidate.height,
          income: m.candidate.income,
          designation: m.candidate.designation,
          company: m.candidate.company,
          photoUrl: m.candidate.photoUrl,
          bio: m.candidate.bio,
          verified: m.candidate.verified
        }
      }));

    return potentialMatches;
  }

  /**
   * Get matches that have already been scored
   */
  static getExistingMatches(customerId) {
    return db.getMatchesForCustomer(customerId);
  }

  /**
   * Save a match suggestion
   */
  static saveMatchSuggestion(customerId, suggestedProfile, score, weights, explanation) {
    return db.saveMatch({
      customerId,
      suggestedId: suggestedProfile.id,
      score,
      weights,
      explanation,
      status: 'pending',
      sentAt: null
    });
  }
}

export default MatchingService;

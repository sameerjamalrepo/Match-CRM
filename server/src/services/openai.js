import { OpenAI } from 'openai';
import db from './database.js';

// Lazy initialization - only create OpenAI client when API key is available
let openai = null;

const getOpenAIClient = () => {
  if (openai === null && process.env.OPENAI_API_KEY) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }
  return openai;
};

class AIService {
  /**
   * Generate a comprehensive match explanation
   */
  static async generateMatchExplanation(userProfile, matchProfile, compatibilityData) {
    const prompt = `You are an expert matrimonial matchmaker assistant. Analyze the compatibility between two profiles and provide a brief, personalized explanation.

User Profile:
- Name: ${userProfile.firstName} ${userProfile.lastName}
- Gender: ${userProfile.gender}
- Age: ${new Date().getFullYear() - new Date(userProfile.dateOfBirth).getFullYear()}
- City: ${userProfile.city}
- Profession: ${userProfile.designation} at ${userProfile.company}
- Income: ₹${userProfile.income.toLocaleString()}
- Preferences: Wants kids: ${userProfile.wantKids}, Open to relocate: ${userProfile.openToRelocate}

Match Profile:
- Name: ${matchProfile.firstName} ${matchProfile.lastName}
- Gender: ${matchProfile.gender}
- Age: ${new Date().getFullYear() - new Date(matchProfile.dateOfBirth).getFullYear()}
- City: ${matchProfile.city}
- Profession: ${matchProfile.designation} at ${matchProfile.company}
- Income: ₹${matchProfile.income.toLocaleString()}
- Preferences: Wants kids: ${matchProfile.wantKids}, Open to relocate: ${matchProfile.openToRelocate}

Compatibility Scores:
${Object.entries(compatibilityData.weights).map(([key, val]) => `- ${key}: ${val}%`).join('\n')}

Generate a 2-3 sentence explanation of why they would be a good match. Format: "High Potential Match because..." or "Good Compatibility because..." Focus on genuine compatibility factors.`;

    try {
      const client = getOpenAIClient();
      if (!client) {
        return `High Potential Match based on location, career compatibility, and shared values. Both are looking for similar lifestyle preferences.`;
      }
      const response = await client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 150
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API Error:', error);
      // Fallback explanation
      return `High Potential Match based on location, career compatibility, and shared values. Both are looking for similar lifestyle preferences.`;
    }
  }

  /**
   * Generate a personalized email introduction
   */
  static async generateEmailIntro(senderProfile, recipientProfile) {
    const prompt = `You are a professional dating app assistant helping create personalized, respectful email introductions between potential matches.

From: ${senderProfile.firstName} ${senderProfile.lastName} (${senderProfile.designation} at ${senderProfile.company})
To: ${recipientProfile.firstName}

Create a short, warm, respectful introduction email (2-3 sentences) that:
1. Introduces the sender briefly
2. Mentions a genuine point of connection
3. Expresses interest in learning more

Keep it professional, warm, and genuine. No emoji. Make it appropriate for Indian matrimonial context.`;

    try {
      const client = getOpenAIClient();
      if (!client) {
        return `Hi ${recipientProfile.firstName}, I came across your profile and found our backgrounds quite compatible. I'm a ${senderProfile.designation} at ${senderProfile.company} based in ${senderProfile.city}. Would love to know more about you.`;
      }
      const response = await client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 120
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API Error:', error);
      // Fallback introduction
      return `Hi ${recipientProfile.firstName}, I came across your profile and found our backgrounds quite compatible. I'm a ${senderProfile.designation} at ${senderProfile.company} based in ${senderProfile.city}. Would love to know more about you.`;
    }
  }

  /**
   * Analyze profile compatibility using natural language reasoning
   */
  static async analyzeProfileFit(userProfile, candidateProfile) {
    const prompt = `Analyze the compatibility of these two profiles for matrimonial matching:

Person 1:
- Name: ${userProfile.firstName}
- Profession: ${userProfile.designation}
- Education: ${userProfile.education.degree} from ${userProfile.education.college}
- Location: ${userProfile.city}
- Values: Wants kids - ${userProfile.wantKids}, Willing to relocate - ${userProfile.openToRelocate}
- Hobbies: ${userProfile.hobbies.join(', ')}

Person 2:
- Name: ${candidateProfile.firstName}
- Profession: ${candidateProfile.designation}
- Education: ${candidateProfile.education.degree} from ${candidateProfile.education.college}
- Location: ${candidateProfile.city}
- Values: Wants kids - ${candidateProfile.wantKids}, Willing to relocate - ${candidateProfile.openToRelocate}
- Hobbies: ${candidateProfile.hobbies.join(', ')}

Provide a brief compatibility assessment (2 sentences) focusing on:
1. Professional compatibility
2. Lifestyle alignment
3. Future goals alignment

Be honest but encouraging about potential matches.`;

    try {
      const client = getOpenAIClient();
      if (!client) {
        return 'Both profiles show good compatibility in terms of professional background and life goals.';
      }
      const response = await client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.6,
        max_tokens: 100
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API Error:', error);
      return 'Both profiles show good compatibility in terms of professional background and life goals.';
    }
  }

  /**
   * Generate match score reason with AI
   */
  static async generateScoreReason(score, weights) {
    const topFactors = Object.entries(weights)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([key, val]) => `${key} (${val}%)`)
      .join(', ');

    const prompt = `You are a matrimonial matching expert. Based on these compatibility factors: ${topFactors}, and an overall score of ${score}/100, provide a one-sentence reason why they're a good match. Use friendly, professional language.`;

    try {
      const client = getOpenAIClient();
      if (!client) {
        return `Strong compatibility score based on ${topFactors}.`;
      }
      const response = await client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 80
      });

      return response.choices[0].message.content;
    } catch (error) {
      return `Strong compatibility score based on ${topFactors}.`;
    }
  }

  /**
   * Safety check: Ensure appropriate content
   */
  static async validateProfileContent(profile) {
    // Simple validation - in production, use more sophisticated safety checks
    if (!profile.firstName || !profile.lastName) return false;
    if (profile.bio && profile.bio.length > 500) return false;
    return true;
  }
}

export default AIService;

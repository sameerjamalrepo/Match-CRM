# Matchmaker Dashboard MVP

A full-stack matrimonial matchmaking dashboard and algorithm designed for the TDC team to manage customers, view profiles, and assign intelligent matches.

## 🎯 Features

### Dashboard
- **Customer Management**: View all customers assigned to your portfolio with key information 
- **Advanced Search & Filtering**: Search by name, filter by gender, city, and age range
- **Real-time Status Tracking**: Monitor customer status (Active, Paused, Matched)
- **Profile Verification**: Track verification status of customer profiles

### Customer Profiles
- **Comprehensive Biodata**: 25+ fields capturing Indian matrimonial requirements
- **Profile Details**: 
  - Personal Info (Name, Age, DOB, Height, City)
  - Contact Information (Email, Phone)
  - Education (College, Degree)
  - Career (Company, Designation, Income)
  - Personal Preferences (Religion, Caste, Kids, Relocation, Pets)
  - Lifestyle (Hobbies, Languages, Dietary Preferences)

### Intelligent Matching
- **Gender-Specific Algorithm**:
  - **Male users**: Match with younger, earning less, shorter women with compatible values
  - **Female users**: Match with stable careers, equal/higher income, compatible values
- **Comprehensive Scoring**: Location, Age, Income, Values, Career Stability, Physical Compatibility
- **100+ Dummy Profiles**: Realistic Indian matrimonial data with diverse backgrounds

### AI Integration
- **Match Explanations**: OpenAI-powered compatibility explanations
- **Personalized Intros**: AI-generated personalized email introductions
- **Score Reasoning**: LLM-based explanations for match recommendations

### Action Items
- **Send Match**: Trigger mock email notifications with match details
- **Meeting Notes**: Record notes from calls/meetings
- **Match Tracking**: Track sent matches and responses

## 🏗️ Tech Stack

### Frontend
- **React 18** with Vite for fast development
- **Tailwind CSS** for responsive, modern UI
- **React Router** for page navigation
- **Axios** for API communication

### Backend
- **Node.js** with Express.js
- **OpenAI API** for AI integration
- **JSON-based Mock Database** (easily upgradeable to MongoDB/Firebase)
- **JWT Authentication** for secure access

### Deployment
- **Frontend**: Vercel
- **Backend**: Render/Railway
- **GitHub**: Source control

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn
- OpenAI API key

### Installation

#### Backend Setup
```bash
cd server
npm install
cp .env.example .env
# Add your OPENAI_API_KEY to .env
npm run dev
```

#### Frontend Setup
```bash
cd client
npm install
npm run dev
```

The application will be available at `http://localhost:5173`

### Demo Credentials
```
Email: demo@matchmaker.com
Password: demo123

Admin Email: admin@matchmaker.com
Password: admin123
```

## 📊 Matching Logic Details

### For Male Customers:
1. **Location Compatibility (30%)**: Same city or both willing to relocate
2. **Age Match (20%)**: Prefer younger or same age (up to 5 years)
3. **Income (20%)**: Prefer equal or slightly lower income
4. **Values (20%)**: Compatibility on kids, pets, relocation
5. **Physical (10%)**: Height preference for slightly shorter women

### For Female Customers:
1. **Location Compatibility (30%)**: Same city or both willing to relocate
2. **Career Stability (25%)**: Top companies, senior roles, stable income
3. **Income (20%)**: Prefer equal or higher income
4. **Values (20%)**: Compatibility on kids, relocation, lifestyle
5. **Age (5%)**: Slightly prefer older or equal age

### Scoring Ranges:
- **80+**: High Potential Match
- **70-79**: Good Compatibility
- **65-69**: Compatible Match

## 🤖 AI Integration

### 1. Match Explanations
Uses GPT-3.5-turbo to analyze compatibility and provide personalized explanations for each match

### 2. Email Intros
Generates warm, professional introduction emails that are genuine and appropriate for matrimonial context

### 3. Profile Analysis
Natural language reasoning for compatibility assessment based on professional background and life goals

## 📁 Project Structure

```
CRM/
├── server/
│   ├── src/
│   │   ├── controllers/       # API request handlers
│   │   ├── services/          # Business logic
│   │   ├── routes/            # API routes
│   │   ├── middleware/        # Auth and other middleware
│   │   └── data/              # Dummy data & models
│   └── package.json
├── client/
│   ├── src/
│   │   ├── pages/             # React pages
│   │   ├── components/        # Reusable components
│   │   ├── services/          # API client
│   │   └── context/           # Auth context
│   └── package.json
└── README.md
```

## 🔐 Security Considerations

- JWT-based authentication
- Input validation on API endpoints
- CORS configuration for frontend-backend communication
- Environment variables for sensitive data
- Token expiry and refresh mechanisms

## 📈 Scalability & Future Enhancements

### Current (MVP)
- JSON-based mock database
- Single user authentication
- Basic matching algorithm

### Future Improvements
- MongoDB/Firebase integration
- Multiple user roles (matchmakers, admins, customers)
- Real email integration with SendGrid/AWS SES
- Advanced filtering and custom criteria
- Match history and analytics dashboard
- Mobile app (React Native)
- Real-time notifications with WebSockets
- Machine learning for improved matching

## 🎨 UI/UX Highlights

- **Clean, intuitive interface** aligned with matrimonial app standards
- **Responsive design** works on desktop, tablet, and mobile
- **Visual match scoring** with compatibility breakdowns
- **Color-coded status badges** for quick profile assessment
- **Accessibility**: Semantic HTML, proper contrast ratios

## 📝 Sample Write-up

### Tech Choices
- **React + Vite**: Fast development experience, excellent for real-time UI updates
- **Express.js**: Lightweight, perfect for rapid API development
- **JSON Database**: Quick MVP validation before production database
- **OpenAI API**: Leverage GPT for intelligent, contextual match explanations

### Matching Logic
The algorithm uses a weighted scoring system that adapts based on gender:
- Males prioritize youth, beauty, and earning less (traditional preference)
- Females prioritize stability, income, and career (financial security)
- Both value location compatibility and shared life goals

### AI Usage
OpenAI enhances three critical areas:
1. **Match Scoring**: Explains why matches are recommended
2. **Email Intros**: Personalized messages that feel genuine
3. **Compatibility Analysis**: Natural language reasoning for profile fit

### Assumptions
- Users want transparent matching with explainable results
- Matchmakers need quick profile access and decision-making tools
- Gender-specific preferences reflect real matrimonial market dynamics
- Mock database sufficient for MVP validation


---

**Status**: MVP Complete ✅
**Last Updated**: January 2026

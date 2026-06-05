// Dummy profile data with 100+ realistic matrimonial profiles for Indian context

const firstNamesMale = [
  'Amit', 'Rahul', 'Vikram', 'Arjun', 'Nikhil', 'Rohan', 'Sanjay', 'Arun',
  'Priya', 'Deepak', 'Sandeep', 'Ankit', 'Gaurav', 'Varun', 'Kushal', 'Harsh',
  'Manish', 'Pankaj', 'Rajesh', 'Suresh', 'Ashok', 'Ravi', 'Kumar', 'Vishal',
  'Akshay', 'Aman', 'Aryan', 'Aditya', 'Abhishek', 'Bhavesh', 'Chetan', 'Chirag',
  'Dhiraj', 'Dilip', 'Dinesh', 'Gajendra', 'Girish', 'Harish', 'Hemant', 'Heramba',
  'Iyyan', 'Jagesh', 'Jahangir', 'Jaipal', 'Janardan', 'Jatin', 'Jayant', 'Jeet',
  'Kailash', 'Kamal', 'Karan', 'Karun', 'Keshav', 'Kedar', 'Kiran', 'Kunal'
];

const firstNamesFemale = [
  'Priya', 'Anjali', 'Neha', 'Sneha', 'Pooja', 'Kavya', 'Divya', 'Swati',
  'Nisha', 'Meera', 'Isha', 'Shreya', 'Richa', 'Rachna', 'Reema', 'Ritika',
  'Roma', 'Roshni', 'Rupa', 'Sanjana', 'Sangeeta', 'Sonal', 'Sonali', 'Suchitra',
  'Sudha', 'Sugandha', 'Sunita', 'Supriya', 'Swara', 'Tanvi', 'Tanya', 'Tejaswini',
  'Tripti', 'Uma', 'Usha', 'Varsha', 'Vasavi', 'Vedavati', 'Veena', 'Vandana',
  'Vidya', 'Vijaya', 'Vilasini', 'Vimala', 'Vimla', 'Violet', 'Viraja', 'Vitali',
  'Yagya', 'Yamini', 'Yashica', 'Yashna', 'Yasti', 'Yasmin', 'Yasodha', 'Yatrika'
];

const lastNames = [
  'Sharma', 'Singh', 'Kumar', 'Patel', 'Verma', 'Gupta', 'Rao', 'Desai',
  'Nair', 'Menon', 'Jain', 'Kapoor', 'Malhotra', 'Bhat', 'Reddy', 'Iyer',
  'Pillai', 'Shenoy', 'Bose', 'Chatterjee', 'Das', 'Mukherjee', 'Banerjee', 'Dutta',
  'Roy', 'Ghosh', 'Sen', 'Pal', 'Pandey', 'Singh', 'Tripathi', 'Mishra',
  'Srivastava', 'Dikshit', 'Chaturvedi', 'Dwivedi', 'Tiwari', 'Shrivastava', 'Saxena', 'Agarwal'
];

const cities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Ahmedabad',
  'Kolkata', 'Chandigarh', 'Jaipur', 'Lucknow', 'Kochi', 'Coimbatore', 'Indore',
  'Surat', 'Vadodara', 'Nagpur', 'Nashik', 'Aurangabad', 'Gurgaon', 'Noida'
];

const colleges = [
  'IIT Delhi', 'IIT Bombay', 'IIT Madras', 'IIT Kanpur', 'IIT Kharagpur',
  'Delhi University', 'Mumbai University', 'Bangalore University', 'Anna University',
  'Osmania University', 'Symbiosis Pune', 'Xavier Institute', 'NMIMS Mumbai',
  'SP Jain', 'Great Lakes Institute', 'BITS Pilani', 'VIT Vellore', 'Manipal University'
];

const degrees = [
  'B.Tech', 'B.E', 'BSc', 'B.Com', 'BA', 'BBA', 'MBA', 'BE (Computer Science)',
  'BE (Electronics)', 'BE (Mechanical)', 'BSc Physics', 'BSc Chemistry', 'M.Tech', 'MS'
];

const companies = [
  'TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Accenture',
  'Google', 'Amazon', 'Microsoft', 'Goldman Sachs', 'JP Morgan', 'Morgan Stanley',
  'Flipkart', 'Paytm', 'OYO Rooms', 'Ola Cabs', 'Swiggy', 'Zomato', 'Airbnb India',
  'Facebook', 'Apple', 'LinkedIn', 'Oracle', 'IBM', 'Dell', 'Cisco', 'Salesforce',
  'KPMG', 'Deloitte', 'PwC', 'EY', 'Grant Thornton'
];

const designations = [
  'Software Engineer', 'Senior Software Engineer', 'Tech Lead', 'Manager',
  'Senior Manager', 'Director', 'Product Manager', 'Data Analyst', 'Business Analyst',
  'Consultant', 'Senior Consultant', 'Associate', 'Engineer', 'Executive',
  'Architect', 'Designer', 'Developer', 'Test Engineer', 'QA Engineer'
];

const religions = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Jain', 'Buddhist'];

const castes = [
  'Brahmin', 'Kshatriya', 'Vaishya', 'Shudra', 'Maratha', 'Jat', 'Yadav',
  'Reddy', 'Naidu', 'Nair', 'Pillai', 'Iyer', 'Iyengar', 'Gowda', 'Gurjar'
];

const languages = [
  'Hindi', 'English', 'Marathi', 'Bengali', 'Tamil', 'Telugu', 'Kannada',
  'Malayalam', 'Gujarati', 'Punjabi', 'Urdu', 'Odia', 'Assamese', 'Manipuri'
];

const hobbies = [
  'Reading', 'Traveling', 'Cooking', 'Gardening', 'Photography', 'Movies',
  'Sports', 'Yoga', 'Meditation', 'Music', 'Dance', 'Art', 'Writing', 'Gaming',
  'Cycling', 'Hiking', 'Swimming', 'Tennis', 'Cricket', 'Badminton'
];

const generateProfile = (index, gender) => {
  const isRural = Math.random() < 0.2;
  const incomeMultiplier = Math.random() < 0.3 ? 0.8 : (Math.random() < 0.6 ? 1 : 1.2);
  const birthYear = 1995 + Math.floor(Math.random() * 15);
  const birthMonth = Math.floor(Math.random() * 12) + 1;
  const birthDay = Math.floor(Math.random() * 28) + 1;

  const firstName = gender === 'male' ? 
    firstNamesMale[Math.floor(Math.random() * firstNamesMale.length)] :
    firstNamesFemale[Math.floor(Math.random() * firstNamesFemale.length)];
  
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const city = cities[Math.floor(Math.random() * cities.length)];
  const college = colleges[Math.floor(Math.random() * colleges.length)];
  const degree = degrees[Math.floor(Math.random() * degrees.length)];
  const company = companies[Math.floor(Math.random() * companies.length)];
  const designation = designations[Math.floor(Math.random() * designations.length)];
  const religion = religions[Math.floor(Math.random() * religions.length)];
  const language1 = languages[Math.floor(Math.random() * languages.length)];
  let language2 = languages[Math.floor(Math.random() * languages.length)];
  while (language2 === language1) {
    language2 = languages[Math.floor(Math.random() * languages.length)];
  }

  const income = Math.floor(8 + Math.random() * 32) * incomeMultiplier * 100000;
  const height = gender === 'male' ? 
    (5 + Math.floor(Math.random() * 12) / 12).toFixed(2) :
    (4 + Math.floor(Math.random() * 12) / 12).toFixed(2);

  const profile = {
    id: `USER_${gender === 'male' ? 'M' : 'F'}_${String(index + 1).padStart(4, '0')}`,
    firstName,
    lastName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`,
    phone: `+91${String(Math.floor(Math.random() * 9000000000) + 6000000000).slice(0, 10)}`,
    dateOfBirth: `${birthYear}-${String(birthMonth).padStart(2, '0')}-${String(birthDay).padStart(2, '0')}`,
    gender,
    height: parseFloat(height),
    city,
    country: 'India',
    maritalStatus: Math.random() < 0.15 ? 'Divorced' : (Math.random() < 0.05 ? 'Widowed' : 'Never Married'),
    religion,
    caste: castes[Math.floor(Math.random() * castes.length)],
    education: {
      college,
      degree,
      field: ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Finance', 'Business', 'Humanities'][Math.floor(Math.random() * 7)]
    },
    income: Math.round(income),
    company,
    designation,
    siblings: Math.floor(Math.random() * 4),
    languages: [language1, language2],
    wantKids: ['Yes', 'No', 'Maybe'][Math.floor(Math.random() * 3)],
    openToRelocate: ['Yes', 'No', 'Maybe'][Math.floor(Math.random() * 3)],
    openToPets: ['Yes', 'No', 'Maybe'][Math.floor(Math.random() * 3)],
    smoking: Math.random() < 0.3,
    drinking: Math.random() < 0.4,
    dietaryPreference: Math.random() < 0.4 ? 'Vegetarian' : 'Non-vegetarian',
    hobbies: Array.from({ length: Math.floor(Math.random() * 3) + 2 }, () => 
      hobbies[Math.floor(Math.random() * hobbies.length)]
    ),
    manglik: Math.random() < 0.15,
    bio: `${gender === 'male' ? 'Hardworking professional' : 'Ambitious professional'} working at ${company} as ${designation}. Passionate about ${hobbies[Math.floor(Math.random() * hobbies.length)]} and ${hobbies[Math.floor(Math.random() * hobbies.length)]}. Looking for a ${gender === 'male' ? 'caring, understanding partner' : 'supportive, family-oriented partner'} for a meaningful relationship.`,
    createdAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
    verified: Math.random() < 0.85,
    status: Math.random() < 0.7 ? 'Active' : (Math.random() < 0.5 ? 'Paused' : 'Matched'),
    photoUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${firstName}${lastName}`,
    lookingFor: gender === 'male' ? {
      ageRange: [20, 30],
      heightRange: [4.8, 5.8],
      maxIncome: income * 0.7,
      caste: ['Any', castes[Math.floor(Math.random() * castes.length)]],
      religion: religion,
      wantKids: 'Yes',
      openToRelocate: 'Maybe'
    } : {
      ageRange: [24, 35],
      heightRange: [5.6, 6.2],
      minIncome: income * 1.2,
      caste: ['Any', castes[Math.floor(Math.random() * castes.length)]],
      religion: religion,
      wantKids: 'Yes',
      openToRelocate: 'Yes'
    }
  };

  return profile;
};

const generateAllProfiles = () => {
  const profiles = [];
  
  // Generate 50 male and 50 female profiles
  for (let i = 0; i < 50; i++) {
    profiles.push(generateProfile(i, 'male'));
  }
  
  for (let i = 0; i < 50; i++) {
    profiles.push(generateProfile(i, 'female'));
  }

  return profiles;
};

export default generateAllProfiles;

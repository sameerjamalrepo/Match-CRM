import jwt from 'jwt-simple';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Mock users (in production, store in database)
const VALID_USERS = {
  'demo@matchmaker.com': {
    id: 'MATCHMAKER_001',
    username: 'demo@matchmaker.com',
    password: 'demo123', // In production, use bcrypt
    name: 'Demo Matchmaker',
    role: 'matchmaker'
  },
  'admin@matchmaker.com': {
    id: 'ADMIN_001',
    username: 'admin@matchmaker.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin'
  }
};

class AuthService {
  /**
   * Authenticate user and return JWT token
   */
  static login(username, password) {
    const user = VALID_USERS[username];
    
    if (!user || user.password !== password) {
      throw new Error('Invalid credentials');
    }

    const payload = {
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
      iat: Math.floor(Date.now() / 1000)
    };

    const token = jwt.encode(payload, JWT_SECRET);
    
    return {
      token,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role
      }
    };
  }

  /**
   * Verify JWT token
   */
  static verifyToken(token) {
    try {
      const decoded = jwt.decode(token, JWT_SECRET);
      return decoded;
    } catch (error) {
      throw new Error('Invalid token');
    }
  }

  /**
   * Get user from token
   */
  static getUserFromToken(token) {
    try {
      const decoded = this.verifyToken(token);
      return VALID_USERS[decoded.username];
    } catch (error) {
      return null;
    }
  }

  /**
   * Get list of demo credentials
   */
  static getDemoCredentials() {
    return Object.entries(VALID_USERS).map(([username, user]) => ({
      username,
      password: user.password,
      name: user.name,
      role: user.role
    }));
  }
}

export default AuthService;

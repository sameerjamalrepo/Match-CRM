import AuthService from '../services/auth.js';

export const login = (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const result = AuthService.login(username, password);
    res.json(result);
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

export const getDemoCredentials = (req, res) => {
  try {
    const credentials = AuthService.getDemoCredentials();
    res.json(credentials);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export default {
  login,
  getDemoCredentials
};

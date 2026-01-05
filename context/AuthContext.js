import { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        loading: true,
        error: null
      };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        loading: false,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    case 'REGISTER_START':
      return {
        ...state,
        loading: true,
        error: null
      };
    case 'REGISTER_SUCCESS':
      return {
        ...state,
        loading: false,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true
      };
    case 'REGISTER_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false
      };
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
    error: null
  });

  // Check for token in localStorage on initial load
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // Verify token and set user
      const verifyToken = async () => {
        try {
          const res = await axios.get(`${process.env.API_URL}/auth/user`, {
            headers: {
              'x-auth-token': token
            }
          });
          
          dispatch({
            type: 'SET_USER',
            payload: res.data
          });
          
          // Set token in axios defaults
          axios.defaults.headers.common['x-auth-token'] = token;
        } catch (error) {
          localStorage.removeItem('token');
          delete axios.defaults.headers.common['x-auth-token'];
        }
      };
      
      verifyToken();
    }
  }, []);

  // Login function
  const login = async (email, password) => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      const res = await axios.post(`${process.env.API_URL}/auth/login`, {
        email,
        password
      });
      
      const { token, user } = res.data;
      
      // Store token in localStorage
      localStorage.setItem('token', token);
      
      // Set token in axios defaults
      axios.defaults.headers.common['x-auth-token'] = token;
      
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { token, user }
      });
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Login failed';
      dispatch({
        type: 'LOGIN_FAILURE',
        payload: errorMessage
      });
      
      return { success: false, message: errorMessage };
    }
  };

  // Register function
  const register = async (email, password, username, displayName) => {
    dispatch({ type: 'REGISTER_START' });
    
    try {
      const res = await axios.post(`${process.env.API_URL}/auth/register`, {
        email,
        password,
        username,
        displayName
      });
      
      const { token, user } = res.data;
      
      // Store token in localStorage
      localStorage.setItem('token', token);
      
      // Set token in axios defaults
      axios.defaults.headers.common['x-auth-token'] = token;
      
      dispatch({
        type: 'REGISTER_SUCCESS',
        payload: { token, user }
      });
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Registration failed';
      dispatch({
        type: 'REGISTER_FAILURE',
        payload: errorMessage
      });
      
      return { success: false, message: errorMessage };
    }
  };

  // Logout function
  const logout = () => {
    // Remove token from localStorage
    localStorage.removeItem('token');
    
    // Remove token from axios defaults
    delete axios.defaults.headers.common['x-auth-token'];
    
    dispatch({ type: 'LOGOUT' });
  };

  // Update user profile
  const updateUser = async (userData) => {
    try {
      const res = await axios.put(`${process.env.API_URL}/auth/user`, userData, {
        headers: {
          'x-auth-token': state.token
        }
      });
      
      dispatch({
        type: 'SET_USER',
        payload: res.data
      });
      
      return { success: true, user: res.data };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Update failed';
      dispatch({
        type: 'SET_ERROR',
        payload: errorMessage
      });
      
      return { success: false, message: errorMessage };
    }
  };

  const value = {
    ...state,
    login,
    register,
    logout,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
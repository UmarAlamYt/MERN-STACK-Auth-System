import { create } from "zustand";
import axios from "axios";

const API_URL = "http://localhost:5000/api/auth";

// Important if using cookies
axios.defaults.withCredentials = true;

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  error: null,
  isLoading: false,
  isCheckingAuth: false,
  message: null,

  signup: async (email, password, name) => {
    set({ isLoading: true, error: null });

    try {
      const response = await axios.post(
        `${API_URL}/signup`,
        { email, password, name },
        { withCredentials: true }
      );

      set({
        user: response.data.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.message || "Error in signup",
        isLoading: false,
      });
      throw error;
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });

    try {
      const response = await axios.post(
        `${API_URL}/login`,
        { email, password },
        { withCredentials: true }
      );

      set({
        user: response.data.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.message || "Error in login",
        isLoading: false,
      });
      throw error;
    }
  },

  logout: async () => {
    set({ isLoading: true, error: null});

    try {
      await axios.post(`${API_URL}/logout`);
      set({user: null, isAuthenticated: false, error: null, isLoading: false});
    } catch (error) {
      set({error: "Error logging out", isLoading: false});
      throw Error;
    }
  },

  verifyEmail: async (code) => {
    set({ isLoading: true, error: null });

    try {
      const response = await axios.post(
        `${API_URL}/verify-email`,
        { code },
        { withCredentials: true }
      );

      set({
        user: response.data.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.message || "Error in verify email",
        isLoading: false,
      });
      throw error;
    }
  },

  checkAuth: async () => {
    set({
      isCheckingAuth: true,
      error: null,
    });

    try {
      const response = await axios.get(`${API_URL}/check-auth`, {
        withCredentials: true,
      });

      set({
        user: response.data.user,
        isAuthenticated: true,
        isCheckingAuth: false,
      });
    } catch (error) {
      console.error("checkAuth failed:", error.response?.data);

      set({
        user: null,
        isAuthenticated: false,
        isCheckingAuth: false,
        error: null,
      });
    }
  },
  forgotPassword: async (email) => {
  set({ isLoading: true, error: null, message: null });
  try {
    const response = await axios.post(`${API_URL}/forgot-password`, { email });
    set({ 
      message: response.data.message, 
      isLoading: false,
      error: null 
    });
    return response.data;
  } catch (error) {
    set({ 
      isLoading: false,
      error: error.response?.data?.message || error.message || "Failed to send reset email"
    });
    throw error;
  }
},

resetPassword: async (token, password) => {
  set({ isLoading: true, error: null, message: null });
  try {
    const response = await axios.post(`${API_URL}/reset-password/${token}`, {  password });
    set({
      message: response.data.message,
      isLoading: false 
    })
  } catch (error) {
    set({
      isLoading: false,
      error: error.response?.data?.message || error.message || "Failed to reset password"
    });
    throw error;
  }
},

}));
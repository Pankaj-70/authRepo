import {create} from 'zustand'
import axiosInstance from '../api/axiosInstance.js';

const useAuthStore = create((set, get) => ({
  isLoggingIn: false,
  user: null,
  isRegistering: false,
  isFetching: false,

  login: async(formData) => {
    try {
      const res = await axiosInstance.post("/auth/login", formData);
      set({user: res.data.user});
    } catch (error) {
      console.error("Error in logging in: ", error);
    }
  },

  register: async(formData) => {
    try {
      const res = await axiosInstance.post("/auth/register", formData);
      set({user: res.data.user});
    } catch (error) {
      console.error("Error in registering in: ",error);
    }
  },
  
  fetchUser: async() => {
    set({isFetching: true})
    try {
      const res = await axiosInstance.get("/auth/currentUser");
      set({user: res.data.user});
    } catch (error) {
      console.error("Error in fetching user: ",error);
    } finally {
      set({isFetching: false})
    }
  },

  logout: async() => {
    try {
      await axiosInstance.get("/auth/logout");
      set({user: null});
    } catch (error) {
      console.error("Error in logging out: ",error);
    }
  },
}))


export default useAuthStore;
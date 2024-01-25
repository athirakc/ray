import axios from "axios"
import { baseUrl } from "../config";

export const getLogin = async (payload) => {
    try {
      const response = await axios.get(`${baseUrl}ReactUserLogin`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('ReactUserLogin',error);
    }
  };

  export const getRoleDetails = async (payload) => {
    try {
      const response = await axios.get(`${baseUrl}GetReactRoleDetails`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetReactRoleDetails',error);
    }
  };

  export const getSummary = async (payload,apiName) => {
    try {
      const response = await axios.get(`${baseUrl}Get${apiName}Summary`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetHSESummary',error);
    }
  };

  export const deleteSummary = async (payload,apiName) => {
    try {
      const response = await axios.get(`${baseUrl}Delete${apiName}`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('DeleteHSE',error);
    }
  };
  
  export const getDetails = async (payload,apiName) => {
    try {
      const response = await axios.get(`${baseUrl}Get${apiName}Details`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetHSEDetails',error);
    }
  };
import axios from "axios"
import { baseUrlWEB } from "../config";



export const GetUserSummary = async (payload) => {
    try {
      const response = await axios.get(`${baseUrlWEB}GetUserSummary`,{
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetUserSummary ERROR',error);
    }
  };
  
export const GetRoles = async (payload) => {
  try {
    const response = await axios.get(`${baseUrlWEB}GetRoles`,{
      params: payload,
    });
    return response?.data;
  } catch (error) {
    console.log('GetRoles ERROR',error);
  }
};



  
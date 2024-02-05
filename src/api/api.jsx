import axios from "axios"
import { baseUrl } from "../config";

export const GetRoleDetails = async (payload) => {
    try {
      const response = await axios.get(`${baseUrl}GetRoleDetails?iUser=43&api_key=http%3A%2F%2F103.120.178.195%2FSang.Ray.Mob.Api%2FRay%2FGetReactRoleDetails`);
      return response?.data;
    } catch (error) {
      console.log('ReactUserLogin',error);
    }
  };

  export const HSEReport = async (payload) => {
    try {
      const response = await axios.get(`${baseUrlWEB}HSEReport`,{
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('HSEReport ERROR',error);
    }
  };

 
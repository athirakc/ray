import axios from "axios"
import { baseUrlWEB } from "../config";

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

  export const GetProject = async (payload) => {
    try {
      const response = await axios.get(`${baseUrlWEB}GetProject`,{
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetProject ERROR',error);
    }
  };

  export const GetEmployee = async (payload) => {
    try {
      const response = await axios.get(`${baseUrlWEB}GetEmployee`,{
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetEmployee ERROR',error);
    }
  };
 
  export const GetSupervisor = async (payload) => {
    try {
      const response = await axios.get(`${baseUrlWEB}GetSupervisor`,{
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetSupervisor ERROR',error);
    }
  };

  export const GetcloseStatus = async (payload) => {
    try {
      const response = await axios.get(`${baseUrlWEB}GetcloseStatus`,{
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetcloseStatus ERROR',error);
    }
  };

  export const CrystalPrint = async (payload) => {
    try {
      const response = await axios.get(`${baseUrlWEB}CrystalPrint`,{
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('CrystalPrint ERROR',error);
    }
  };
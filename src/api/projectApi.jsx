import axios from "axios";
import { baseUrlWEB } from "../config";



export const getProjectSummary = async (payload) => {
    try {
      const response = await axios.get(`${baseUrlWEB}ProjectSummary`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetProjectSummary',error);
    }
  };

  export const getEmployeeSummary = async (payload) => {
    try {
      const response = await axios.get(`${baseUrlWEB}EmployeeSummary`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetEmployeeSummary',error);
    }
  };

  export const getProjectDelete = async (payload) => {
    try {
      const response = await axios.get(`${baseUrlWEB}DeleteProject`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetProjectSummary',error);
      return error?.response?.data
    }
  };

  export const getProjectDetails = async (payload) => {
    try {
      const response = await axios.get(`${baseUrlWEB}ProjectDetails`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetProjectDetails',error);
    }
  };

  export const getEmployeeDetails = async (payload) => {
    try {
      const response = await axios.get(`${baseUrlWEB}EmployeeDetails`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetEmployeeDetails',error);
    }
  };


  export const getPayGroup = async (payload) => {
    try {
      const response = await axios.get(`${baseUrlWEB}GetPayGroup`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetPayGroup',error);
    }
  };

  export const getSupervisor = async (payload) => {
    try {
      const response = await axios.get(`${baseUrlWEB}GetSupervisor`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetSupervisor',error);
    }
  };

  export const getCompany = async (payload) => {
    try {
      const response = await axios.get(`${baseUrlWEB}GetCompany`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetCompany',error);
    }
  };

  export const postProject = async (payload) => {
    try {
      const response = await axios.post(`${baseUrlWEB}PostProject`, payload);
      return response?.data;
    } catch (error) {
      console.log('PostProject',error);
    }
  };

  export const postUpdateEmployee = async (payload) => {
    try {
      const response = await axios.post(`${baseUrlWEB}UpdateEmployee`, payload);
      return response?.data;
    } catch (error) {
      console.log('UpdateEmployee',error);
    }
  };
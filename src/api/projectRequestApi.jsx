import axios from "axios"
import { baseUrl, baseUrlWEB } from "../config";

export const getServiceRequestSummary = async (payload,apiName) => {
    try {
      const response = await axios.get(`${baseUrl}Get${apiName}Summary`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetServiceRequestSummary',error);
    }
  };

  export const getServiceRequestDetails = async (payload,apiName) => {
    try {
      const response = await axios.get(`${baseUrl}Get${apiName}Details`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetServiceRequestDetails',error);
    }
  };

  
  export const getParticulars= async (payload) => {
    try {
      const response = await axios.get(`${baseUrl}GetParticulars`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetParticulars',error);
    }
  };
  export const getCostCode= async (payload) => {
    try {
      const response = await axios.get(`${baseUrl}GetCostCode`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetCostCode',error);
    }
  };

 

  export const PostServiceRequest = async (payload) => {
    try {
      const response = await axios.post(`${baseUrl}PostServiceRequest`, payload, {
        headers: {
          "Content-type": "multipart/form-data",
        },
      });
      return response?.data;
    } catch (error) {
      console.log('PostServiceRequest',error);
    }
  };


  export const deleteServiceReqSummary = async (payload,apiName) => {
    try {
      const response = await axios.get(`${baseUrl}Delete${apiName}`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('DeleteServiceReq',error);
    }
  };

  // ---------Report---------

  export const GetServiceRequestReport = async (payload) => {
    try {
      const response = await axios.get(`${baseUrl}GetServiceRequestReport`,{
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetServiceRequestReport ERROR',error);
    }
  };
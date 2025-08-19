import axios from "axios"
import { baseUrl, baseUrlWEB } from "../config";

export const getIncidentSummary = async (payload,apiName) => {
    try {
      const response = await axios.get(`${baseUrl}Get${apiName}Summary`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetIncidentSummary',error);
    }
  };

  export const getIncidentDetails = async (payload,apiName) => {
    try {
      const response = await axios.get(`${baseUrl}Get${apiName}Details`, {
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetIncidentDetails',error);
    }
  };


// export const getDetails = async (payload) => {
//   try {
//     const response = await axios.get(`${baseUrl}GetDetails`, {
//       params: payload,
//     });
//     return response.data;
//   } catch (error) {
//     console.error("getDetails error:", error);
//     return { Status: "Error", MessageDescription: "Failed to fetch details" };
//   }
// };


export const getProjects = async () => {
  try {
    const response = await axios.get(`${baseUrl}GetProject`);
    const data = response?.data;
    if (data?.Status === "Success" && data?.ResultData) {
      const parsedProjects = JSON.parse(data.ResultData); // ✅ PARSE string to array
      return parsedProjects; // Return actual array
    }
    return [];
  } catch (error) {
    console.error("getProjects error:", error);
    return [];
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

 

  export const PostIncident = async (payload) => {
    try {
      const response = await axios.post(`${baseUrl}PostIncident`, payload, {
        headers: {
          "Content-type": "multipart/form-data",
        },
      });
      return response?.data;
    } catch (error) {
      console.log('PostIncident',error);
    }
  };


  export const deleteIncident = async (payload,apiName) => {
    try {
      const response = await axios.get(`${baseUrl}Delete${apiName}`, {
        params: payload,
      });
      console.log("Final DELETE URL:", response.config.url);
      return response?.data;
    } catch (error) {
      console.log('DeleteIncidentForm', error);
    }
  };

  // ---------Report---------

  export const GetIncidentFormReport = async (payload) => {
    try {
      const response = await axios.get(`${baseUrl}GetIncidentFormReport`,{
        params: payload,
      });
      return response?.data;
    } catch (error) {
      console.log('GetIncidentFormReport ERROR',error);
    }
  };
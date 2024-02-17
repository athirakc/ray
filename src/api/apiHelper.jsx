import axios from "axios"
import { baseUrlWEB } from "../config";


export const getSupervisor_attendance = async ({apiKey, searchkey}) => {
    try {
      const response = await axios.get(`${baseUrlWEB}${apiKey}&sSearch=${searchkey}`);
      return response?.data;
    } catch (error) {
      console.log('getSupervisor_attendance',error);
    }
  };
  export const AttendanceSummary = async ({displayLength,displayStart,FromDate,ToDate,iEmployee,iProject,searchKey}) => {
    try {
      const response = await axios.get(`${baseUrlWEB}AttendanceSummary?DisplayLength=${displayLength}&DisplayStart=${displayStart}&FromDate=${FromDate}&ToDate=${ToDate}&iEmployee=${iEmployee}&iProject=${iProject}&Search=${searchKey}`);
      return response?.data;
    } catch (error) {
      console.log('AttendanceSummary_Web',error);
    }
  };
  export const AttendanceSummary_Web = async ({displayLength,displayStart,FromDate,ToDate,iEmployee,iProject,searchKey}) => {
    try {
      const response = await axios.get(`${baseUrlWEB}AttendanceSummary_Web?DisplayLength=${displayLength}&DisplayStart=${displayStart}&FromDate=${FromDate}&ToDate=${ToDate}&iEmployee=${iEmployee}&iProject=${iProject}&Search=${searchKey}`);
      return response?.data;
    } catch (error) {
      console.log('AttendanceSummary_Web',error);
    }
  };

  export const PostAttendance = async (updatedFormData) => {
    console.log(updatedFormData)
    try {
      const response = await axios.post(`${baseUrlWEB}PostAttendance`,updatedFormData);
      console.log(response)
      return response?.data;
    } catch (error) {
      console.log('Attendance Post',error);
    }
  };

  export const DeleteAttendance = async (payload) => {
    console.log(payload)
    try {
      
      const response = await axios.get(`${baseUrlWEB}DeleteAttendance`,{
        params: payload,
      });
      console.log(response)
      return response?.data;
    } catch (error) {
      console.log('Attendance Post',error);
    }
  };

  export const UpdateAttendanceProject = async (updatedFormData) => {
    console.log(updatedFormData)
    try {
      const response = await axios.post(`${baseUrlWEB}UpdateAttendanceProject`,updatedFormData);
      console.log(response)
      return response?.data;
    } catch (error) {
      console.log('Attendance Post',error);
    }
  };
  export const DailyProjectReport = async ({displayLength,displayStart,FromDate,ToDate,iEmployee,iProject,searchKey}) => {
    try {
      const response = await axios.get(`${baseUrlWEB}DailyProjectReport?FromDate=${FromDate}&ToDate=${ToDate}&iEmployee=${iEmployee}&iProject=${iProject}&Search=${searchKey}`);
      return response?.data;
    } catch (error) {
      console.log('DailyProjectReport',error);
    }
  };
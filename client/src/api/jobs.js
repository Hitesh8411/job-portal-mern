import axios from "axios"; 
 
// Use standard local API URL 
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api"; 
 
export const getAllJobs = async () => { 
  const response = await axios.get(`${BASE_URL}/jobs`); 
  return response.data; 
}; 

export const getJobById = async (id) => { 
  const response = await axios.get(`${BASE_URL}/jobs/${id}`); 
  return response.data; 
}; 

export const getEmployerJobs = async (token) => { 
  const response = await axios.get(`${BASE_URL}/jobs/my/posted`, {
    headers: { Authorization: `Bearer ${token}` }
  }); 
  return response.data; 
}; 

export const getSeekerApplications = async (token) => { 
  const response = await axios.get(`${BASE_URL}/applications/mine`, {
    headers: { Authorization: `Bearer ${token}` }
  }); 
  return response.data; 
}; 

export const postJob = async (jobData, token) => { 
  const response = await axios.post(`${BASE_URL}/jobs`, jobData, {
    headers: { Authorization: `Bearer ${token}` }
  }); 
  return response.data; 
}; 

export const applyForJob = async (applicationData, token) => { 
  const response = await axios.post(`${BASE_URL}/applications`, applicationData, {
    headers: { Authorization: `Bearer ${token}` }
  }); 
  return response.data; 
}; 

import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json"
  }
});

export const getApplications = () =>
  API.get("/applications");

export const createApplication = (applicationData) =>
  API.post("/applications", applicationData);

export const updateApplication = (id, applicationData) =>
  API.put(`/applications/${id}`, applicationData);

export const deleteApplication = (id) =>
  API.delete(`/applications/${id}`);

export default API;

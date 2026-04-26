import axios from "axios";
import { configSettings } from "../../shared/configuration/config-settings";
import { Client } from "../model/client-model";
import { Patient } from "../model/patient-model";

// Get Base URL from configuration
const server_uri = configSettings.server_uri;

// Basic Data Services that uses HTTP libary to call mock data service.
// To Run Mock Data Service use 
// Npx json-server --watch  db.json --port 3004
export class DataService {

    async getSampleData(): Promise<Patient[]> {
        const response = await axios.get(`${server_uri}/patient`);
        return response.data;
    }

    async getSampleDataById(id: number): Promise<Patient> {
      const response = await axios.get(`${server_uri}/patient/${id}`);
      return response.data;
  }

    async saveSampleData(data: Patient): Promise<any> {
      const response = await axios.put(`${server_uri}/patient/${data.id}`, data)
      return response ? response.data : null;
    }

    async getSampleData_client(): Promise<Client[]> {
      const response = await axios.get(`${server_uri}/client`);
      return response.data;
  }
}

export const dataService = new DataService();
import React, { useState } from "react";
import { Patient } from "../model/patient-model";
import { DataService } from "../services/data-service";

function DataView() {

  const [patients, setPatients] = useState<Array<Patient>>([]);
  const dataService: DataService = new DataService();

  async function getSampleData() {
   const patients = await dataService.getSampleData();

   if (patients) {
       setPatients(patients);
   }
 }

  async function saveSampleData() { 
    const sampleData: Patient = new Patient();
    sampleData.name = "New Patient";
    sampleData.email = "new.patient@finpay.com";
    sampleData.phone = "123 456-7878";

    await dataService.saveSampleData(sampleData);
  }
  
  return (
      <div>
        <p>Active Patients:</p>
          <ul>
          {patients.map((patient: Patient) => (
            <li key={patient.id}>
                {patient.id}: {patient.name}
            </li>
          ))}
          </ul>
          <div>
              <button onClick={getSampleData}>
                  Get Patient Data
              </button>
          </div>
          <div>
              <button onClick={saveSampleData}>
                 Save Patient 
              </button>
          </div>
      </div>
  );
}

export default DataView;
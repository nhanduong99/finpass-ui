import { AxiosResultStatus } from "../../shared/service/axios-result-status";
import { axiosSaveHelper } from "../../shared/service/axios-save-helper";
import { AxiosSavePayload } from "../../shared/service/axios-save-payload";
import { PatientEncounter } from "../components/models/patient-encounter";
import { patientService } from "./patient-service";

export class PatientLockingService {

    async saveInstanceOfCare(instanceOfCare: PatientEncounter): Promise<AxiosResultStatus> {
      const payload: AxiosSavePayload = {
        dataToSave: instanceOfCare,
        dataId: 0, // POST
        url: `patientrecord/patient/${instanceOfCare.patientId}/encounter/${instanceOfCare.patientEncounterId}/lock`,
      };
      const saveResult = await axiosSaveHelper(payload);

      if (!saveResult.hasErrors) {
        saveResult.entity = patientService.mapToInstanceOfCareOverview(saveResult.entity);
      }
      return saveResult;
    }
  }

export const patientLockingService = new PatientLockingService();
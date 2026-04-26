import { createAsyncThunk } from "@reduxjs/toolkit";
import { PatientViewModel } from "../../patient/components/models/patient-view-model";
import {
  patientHelper,
  patientService,
} from "../../patient/services/patient-service";
import { vobPatientPostBody } from "../models/patient";
import { admissionsAdvisorService } from "../services/admissions-advisor-services";
import { RootState } from "../../shared/state/root-reducer";
import {
  payorRiskNameLookup,
  timingRiskNameLookup,
} from "../../shared/model/timing-and-payor-risk";
import { AxiosResultStatus } from "../../shared/service/axios-result-status";
import { PatientEncounter } from "../../patient/components/models/patient-encounter";
import { paynowService } from "../../pay-now/services/paynow-service";
import { Payment } from "../../patient/components/models/payment";
import { Utils } from "../../shared/utils";
import { showStatus } from "../../security/state/user-slice";
import { stripePaymentErrors } from "../../shared/enums";

// handles add and edit cases.
export const saveVobPatient = createAsyncThunk(
  "vobPatientContext/saveVobPatient",
  async (newPatient: vobPatientPostBody, thunkAPI) => {
    let response;

    if (newPatient?.advisorPatientId) {
      // edit
      response = await admissionsAdvisorService.updateVobPatient(newPatient);
    } else {
      // add
      response = await admissionsAdvisorService.saveVobPatient(newPatient);
    }
    if (response.hasErrors) {
      patientHelper.robustErrorHandler(response, thunkAPI);
    }
    return response.entity;
  }
);

export const getVobPatient = createAsyncThunk(
  "vobPatientContext/getVobPatient",
  async (config: any, thunkAPI) => {
    const response = await admissionsAdvisorService.getVobPatient(
      config.paramId,
      config.patientId
    );
    if (response.hasErrors) {
      patientHelper.robustErrorHandler(response, thunkAPI);
    } else {
      return response.entity;
    }
  }
);

export const saveFinPassPatient = createAsyncThunk(
  "vobPatientContext/saveFinPassPatient",
  async (
    data: {
      patient: PatientViewModel;
      advisorPatientId: number;
      isAddNew: boolean;
      patientId: number | undefined;
    },
    thunkAPI
  ) => {
    let response;
    if (data.isAddNew) {
      // add New
      response = await admissionsAdvisorService.saveFinPassPatient(
        data.patient,
        data.advisorPatientId
      );
    } else {
      // update
      response = await admissionsAdvisorService.updateFinPassPatient(
        data.patient,
        data.advisorPatientId,
        data.patientId
      );
    }
    if (response.hasErrors) {
      patientHelper.robustErrorHandler(response, thunkAPI);
    }
    return response.entity;
  }
);

export const searchAAPatient = createAsyncThunk(
  "vobPatientContext/searchAAPatient",
  async (config: any, thunkAPI) => {
    const response = await admissionsAdvisorService.getAAPatientSearch(
      config.paramId,
      config.searchTerms,
      config.page,
      config.limit
    );
    if (response.hasErrors) {
      // user may not have finished typing double quotes around their query
      // "tom (no closing quotes) doesn't need to show an error message
      // if they are still completeing their query
      if (!(response.entity?.error?.caused_by?.type === "token_mgr_error")) {
        patientHelper.robustErrorHandler(response, thunkAPI);
      }
    } else {
      return response.entity;
    }
  }
);

export const createPatientIoc = createAsyncThunk(
  "vobPatientContext/createPatientIoc",
  async (config: any, thunkAPI) => {
    const state = thunkAPI.getState() as RootState;
    // const patientEncounter = state.admissionsAdvisorContext.vobPatientContext
    //   .patient.selectedIOC as PatientEncounter;
    const patientEncounterId =
      state.admissionsAdvisorContext.estimatorContext.estimator.finPay
        .patientEncounterId;

    const riskClassCalcResponse =
      await patientService.getPatientEncounterRiskClass(
        config.facilityId,
        false,
        timingRiskNameLookup(config.timingRisk.timingRiskId)!,
        payorRiskNameLookup(config.payorRisk.payorRiskId)!,
        config.pfrAmt
      );
    if (riskClassCalcResponse.hasErrors) {
      patientHelper.robustErrorHandler(riskClassCalcResponse, thunkAPI);
    }
    const riskClass = riskClassCalcResponse.entity;

    if (typeof patientEncounterId === "number" && patientEncounterId > 0) {
      const promiseResponse = await Promise.all([
        patientService.saveIOCWithPartialObject(
          {
            clientId: config.clientId,
            facilityId: config.facilityId,
            pfrAmt: config.pfrAmt,
            pfrEstimateId: config.pfrEstimateId,
            riskClassId: riskClass.riskClassId,
            payorRiskId: config.payorRisk.payorRiskId,
            timingRiskId: config.timingRisk.timingRiskId,
            levelOfCare: config.levelOfCare,
            typeOfCareId: config.typeOfCare?.typeOfCareId,
            totalSurchargeRate: config.totalSurchargeRate,
            finClearanceStatus: config.finClearanceStatus ?? "New",
            admissionDt: config.admissionDt,
            dischargeDt: config.dischargeDt,
            ...(config.workflow?.workflowId &&
              config.workflow?.workflowStatus?.workflowStatusId &&
              config.workflow?.workflowSubStatus?.workflowSubStatusId && {
                workflowId: config.workflow.workflowId,
                workflowStatusId:
                  config.workflow.workflowStatus.workflowStatusId,
                workflowSubStatusId:
                  config.workflow.workflowSubStatus.workflowSubStatusId,
              }),
          },
          patientEncounterId
        ),
        // patientService.saveInsurance({
        //   insurance: {
        //     ...config.patientInsurance[0],
        //     deductibleIncInOOPMaxFl: config.patientInsurance[0]
        //       .deductibleIncInOOPMaxFl
        //       ? config.patientInsurance[0].deductibleIncInOOPMaxFl
        //       : false,
        //     patientEncounterId,
        //     patientInsuranceId:
        //       patientEncounter?.patientInsurance.length > 0
        //         ? patientEncounter?.patientInsurance[0].patientInsuranceId
        //         : 0,
        //   },
        //   patientId: config.patientId,
        //   encounterId: patientEncounterId,
        // }),
      ]);

      promiseResponse.forEach((promise: Awaited<AxiosResultStatus>) => {
        if (promise.hasErrors)
          patientHelper.robustErrorHandler(promise, thunkAPI);
      });

      //refetching IOC to get the full object for Redux
      const response = await patientService.getPatientInstanceOfCare({
        patientId: config.patientId,
        encounterId: patientEncounterId,
      });
      if (response.hasErrors)
        patientHelper.robustErrorHandler(response, thunkAPI);

      return response.entity;
    } else {
      
      const response = await admissionsAdvisorService.createAAPatientIoc(
        {
          patientId: config.patientId,
          clientId: config.clientId,
          facilityId: config.facilityId,
          pfrAmt: config.pfrAmt,
          pfrEstimateId: config.pfrEstimateId,
          patientInsurance: config.patientInsurance,
          payorRisk: config.payorRisk,
          timingRisk: config.timingRisk,
          riskClass: riskClass,
          clientsPatientAccountId: config.clientsPatientAccountId ? config.clientsPatientAccountId : '',
          clientsPatientIOCId: config.clientsPatientIOCId ? config.clientsPatientIOCId : '',
          levelOfCare: config.levelOfCare,
          typeOfCare: config.typeOfCare,
          totalSurchargeRate: config.totalSurchargeRate,
          admissionDt: config.admissionDt,
          dischargeDt: config.dischargeDt,
          finClearanceStatus: "New",
          ...(config.workflow?.workflowId &&
            config.workflow?.workflowStatus?.workflowStatusId &&
            config.workflow?.workflowSubStatus?.workflowSubStatusId && {
              workflow: config.workflow,
            }),
        },
        config.paramId
      );
      if (response.hasErrors) {
        patientHelper.robustErrorHandler(response, thunkAPI);
      }
      return response.entity;
    }
  }
);

export const getCapacityToPay = createAsyncThunk(
  "vobPatientContext/getCapacityToPay",
  async (config: any, thunkAPI) => {
    const response = await admissionsAdvisorService.getCapacityToPay(
      config.paramId,
      config.income,
      config.zipCode,
      config.zipCode4
    );
    if (response.hasErrors) {
      patientHelper.robustErrorHandler(response, thunkAPI);
    } else {
      if (response.entity?.report_results?.response?.response_records) {
        return response.entity.report_results.response.response_records[0]
          .geography[0];
      } else {
        return response.entity;
      }
    }
  }
);

export const getNationalPovertyThreshold = createAsyncThunk(
  "vobPatientContext/getNationalPovertyThreshold",
  async (
    data: {
      paramId: number;
      houseHoldSize: number;
      state: string;
      year: number;
    },
    thunkAPI
  ) => {
    const response = await admissionsAdvisorService.getNationalPovertyThreshold(
      data.paramId,
      data.houseHoldSize,
      data.state,
      data.year
    );
    if (response.hasErrors) {
      patientHelper.robustErrorHandler(response, thunkAPI);
    } else {
      return response.entity;
    }
  }
);

export const makePayment = createAsyncThunk(
  "vobPatientContext/makePayment",
  async (data: { payment: Payment, showNotify?: boolean }, thunkAPI) => {
    const { showNotify = true, payment, ...rest } = data;
    const paramId = -1;
    const response = await paynowService.makePayment(paramId, payment);
    const clonedResponse = Utils.deepClone(response);

    if (response.hasErrors) { 
      if (!response?.entity?.message && response?.entity?.externalResponse) {
        clonedResponse.entity.message = response.entity.externalResponse;
      }
      if(response.entity.message === stripePaymentErrors.generic_decline){
        clonedResponse.entity.message = `${response.entity.message} - ${response.entity.code}:${response.entity.declineCode}`;
      }
      patientHelper.robustErrorHandler(clonedResponse, thunkAPI);
    } else {
      if (showNotify === true) {
        thunkAPI.dispatch(showStatus("Payment Successful"));
      }
    }
  }
);

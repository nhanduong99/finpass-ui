import { Button, TextField } from '@finpay-development/shared-components';
import { Grid, MenuItem, Tooltip, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { getClientFacilities } from '../../../implementation-specialist/state/facility/implementation-facility-thunk';
import { RootState } from '../../../shared/state/root-reducer';
import { AppDispatch } from '../../../shared/state/store';
import { patientService } from '../../../patient/services/patient-service';
import { apiStatus, EstimatorBody, PfrEstimator, SaveEstimatorPostBody, EstimateRequestConfig, EditEstLevelOfCare, Estimate } from '../../models/estimator';
import { clearEstimator, clearGetEstimateStatus, clearSaveEstimatorStatus, setEstimator } from '../../state/estimator-slice';
import { clearPatientIocStatus, setPatient } from '../../state/vob-patient-slice';
import { getEstimate, getSavedEstimates, saveEstimate } from '../../state/estimator-thunk';
import { createPatientIoc, getVobPatient } from '../../state/vob-patient-thunk';
import { getVob } from '../../state/vob-thunk';
import { EstCompletePatientRecordModal } from './estimator-complete-patient-record-modal';
import { Utils } from "../../../shared/utils";
import { checkPermissions } from '../../../security/components/access-control';
import { RolePageNames } from '../../../security/model/role-page-names';
import { getInstanceOfCare } from '../../../patient/state/patient-thunk';
import { admissionsAdvisorUtils } from '../../../admissions-advisor/utils/admission-advisor-utils';
import { IocConfig, patientIocResult } from '../../../admissions-advisor/models/patient';
import { ClientCrm, ClientStatusCardViewModel } from '../../../shared/model/client-status-card';
import { TypeOfCare, typeOfCare } from '../../../shared/model/type-of-care';
import { TypesOfCare } from '../../../shared/enums';
import { setSelectedEncounter } from '../../../patient/state/patient-slice';
import { PayorRisk, TimingRisk, payorRisk, timingRiskNameLookup } from "../../../shared/model/timing-and-payor-risk";

interface estimateConfig {
  paramId: number,
  clientId: number
}


export function EstFooter() {
  const navigate = useNavigate();
  const [completePatientRecordModalOpen, setCompletePatientRecordModalOpen] = useState(false);
  const [isEstimateSelected, setIsEstimateSelected] = useState(false);
  const [isCreateNewEstimate, setIsCreateNewEstimate] = useState(false);
  const [savedEstimate, setSavedEstimate] = useState<PfrEstimator>();
  const [filteredEstimates, setFilteredEstimates] = useState<PfrEstimator[]>([]);
  const [savedEncounter, setSavedEncounter] = useState<patientIocResult>();
  const dispatch = useDispatch<AppDispatch>();
  const paramId: number = -2;

  const state = {
    vobPatientState: useSelector(
      (state: RootState) => state.admissionsAdvisorContext.vobPatientContext
    ),
    vobState: useSelector(
      (state: RootState) => state.admissionsAdvisorContext.vobContext.vob
    ),
    estimatorState: useSelector(
      (state: RootState) =>
        state.admissionsAdvisorContext.estimatorContext.estimator
    ),
    fetchedEstimateState: useSelector(
      (state: RootState) =>
        state.admissionsAdvisorContext.estimatorContext.fetchedEstimate
    ),
    fetchedEstimateLoadingState: useSelector(
      (state: RootState) =>
        state.admissionsAdvisorContext.estimatorContext.isLoading.isLoadingGetEstimate
    ),
    fetchedEstimateStatusState: useSelector(
      (state: RootState) =>
        state.admissionsAdvisorContext.estimatorContext.isLoading.getEstimateStatus
    ),
    savedEstimatesLoadingState: useSelector(
      (state: RootState) =>
        state.admissionsAdvisorContext.estimatorContext.isLoading.isLoadingSaveEstimates
    ),
    savedEstimatesStatusState: useSelector(
      (state: RootState) =>
        state.admissionsAdvisorContext.estimatorContext.isLoading.saveEstimateStatus
    ),
    savedEstimationsState: useSelector(
      (state: RootState) =>
        state.admissionsAdvisorContext.estimatorContext.savedEstimations
    ),
    selectedEncounterWorkflow: useSelector((state: RootState) => state.admissionsAdvisorContext.vobPatientContext.patient?.selectedIOC?.workflow),
    userProfile: useSelector(
      (state: RootState) =>
      state.userContext.userProfile
    ),
    allClients: useSelector(
      (state: RootState) =>
          state.implementationContext?.implementationSpecialistClient
              .allClientsWithFacillities
    ),
    selectedFinPassPatient: useSelector(
      (state: RootState) =>
        state.admissionsAdvisorContext.vobPatientContext.selectedFinPassPatient
    )
  };
  const {
    vobPatientState,
    vobState,
    estimatorState,
    fetchedEstimateState,
    fetchedEstimateLoadingState,
    fetchedEstimateStatusState,
    savedEstimatesLoadingState,
    savedEstimatesStatusState,
    savedEstimationsState,
    selectedEncounterWorkflow,
    userProfile,
    allClients,
    selectedFinPassPatient
  } = state;

  useEffect(() => {
    const config: estimateConfig = getEstimateConfig();
    dispatch(getSavedEstimates(config));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const getSavedIOCEstimateName = async (estimates: PfrEstimator[]) => {
      if(estimatorState?.finPay?.patientEncounterId!) {
        const instanceOfCare = await patientService.getPatientInstanceOfCare({patientId: vobPatientState.patient.fpPatientId!, encounterId: estimatorState?.finPay?.patientEncounterId!});
        const iocEstimateId = instanceOfCare.entity.pfrEstimateId!;
        const matchingEstimate = estimates.find((estimate) => estimate.pfrEstimateId === iocEstimateId);
        setSavedEncounter(instanceOfCare.entity);
        setSavedEstimate(matchingEstimate);
      }
    };

    if(savedEstimationsState.length > 0) {
      let filteredEstimations: PfrEstimator[] = [];
      if(vobState?.vobId) {
        filteredEstimations = savedEstimationsState.filter(
          (estimation) =>
            estimation.vobId === vobState.vobId
        );
        setFilteredEstimates(filteredEstimations);
        getSavedIOCEstimateName(filteredEstimations);
      }   
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [savedEstimationsState]);

  useEffect(() => {
    if (!savedEstimatesLoadingState && savedEstimatesStatusState === apiStatus.success) {
      // estimate has been saved - reload saved estimates
      const config: estimateConfig = getEstimateConfig();
      dispatch(clearSaveEstimatorStatus());
      dispatch(getSavedEstimates(config));
    }
    if (isEstimateSelected && !fetchedEstimateLoadingState && fetchedEstimateStatusState === apiStatus.success) {
      // load new estimate from dropdown
      const patientConfig: any = {
        paramId: paramId,
        patientId: fetchedEstimateState.advisorPatientId
      }
      dispatch(getVobPatient(patientConfig));
      const vobConfig: any = {
        paramId: paramId,
        vobId: fetchedEstimateState.vobId
      }
      dispatch(getVob(vobConfig));
      const estimatorStateCopy = {...fetchedEstimateState.estimateBody};
      if (estimatorStateCopy) {
        estimatorStateCopy.pfrEstimateId = fetchedEstimateState?.pfrEstimateId;
        dispatch(clearEstimator());
        if (estimatorStateCopy.client?.clientId) {
          dispatch(getClientFacilities(estimatorStateCopy.client?.clientId));
        }
        dispatch(setEstimator(estimatorStateCopy));
      }
      dispatch(clearGetEstimateStatus());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [savedEstimatesLoadingState, fetchedEstimateLoadingState]);

  const handlePatientModalSubmit = (estimate:EstimatorBody) => {
    // save estimate
    saveCurrentEstimate(estimate, false, true);
    setCompletePatientRecordModalOpen(false);
  };

  const handlePatientModalCancel = () => {
    setCompletePatientRecordModalOpen(false);
  };

  const getEstimateConfig = (): estimateConfig => {
    const config: estimateConfig = {
      paramId: paramId,
      clientId: estimatorState.client.clientId!
    }
    return config;
  };

  const handleSavedEstimationChange = async (e: Event) => {
    let patientState = vobPatientState.patient;
    const estimationId = +(e.target as HTMLInputElement).value;
    setIsEstimateSelected(true);
    const config: EstimateRequestConfig = {
      paramId: paramId,
      estimationId: estimationId
    }
    const estimateResponse = await dispatch(getEstimate(config)); ;
    if(estimateResponse?.payload.estimateBody.finPay?.patientEncounterId) {
      let vobPatientStateCopy = Utils.deepClone(vobPatientState);
      const instanceOfCare = await patientService.getPatientInstanceOfCare({patientId: vobPatientState.patient.fpPatientId!, encounterId: estimateResponse?.payload.estimateBody.finPay?.patientEncounterId!});
      vobPatientStateCopy.patient.selectedIOC = instanceOfCare.entity;
      dispatch(setPatient(vobPatientStateCopy.patient));
    }
  };

  const saveCurrentEstimate = async (estimatorStateCopy?:EstimatorBody, createNew?: boolean, ignoreIOCSave?: boolean) => {
    if (!estimatorStateCopy) {
      estimatorStateCopy = { ...estimatorState };
    }
    const originalEstimate = filteredEstimates.find(estimation => estimation.pfrEstimateId === estimatorStateCopy?.pfrEstimateId);
    const createdDate = originalEstimate?.createDt ? admissionsAdvisorUtils.formatDateTime(new Date(originalEstimate?.createDt!)) : admissionsAdvisorUtils.formatDateTime(new Date());
    const levelsOfCare = estimatorState.selectedLevelsOfCare.map(loc => loc.facilityLevelOfCareName).join(", ");
    const estimateDescription = `${levelsOfCare} - ${createdDate}`;
    estimatorStateCopy = { ...estimatorStateCopy, description: estimateDescription };
    if (isCreateNewEstimate || createNew) {
      delete estimatorStateCopy.pfrEstimateId;
    }
    let estimatePayLoad: SaveEstimatorPostBody = {
      paramId: paramId,
      estimateId: estimatorStateCopy.pfrEstimateId,
      vobId: vobState.vobId!,
      advisorPatientId: vobPatientState.patient.advisorPatientId!,
      fpClientId: vobState.client?.clientId,
      fpClientFacilityId: vobState.facility?.facilityId,
      estimateBody: estimatorStateCopy,
    };
    if (
        estimatorStateCopy.pfrEstimateId === undefined ||
        isNaN(estimatorStateCopy.pfrEstimateId as number)
    ) {
        delete estimatePayLoad.estimateId;
    }
    dispatch(setEstimator(estimatorStateCopy));
    dispatch(saveEstimate(estimatePayLoad));

    setIsEstimateSelected(false)
    setIsCreateNewEstimate(false);
    
    if (estimatorStateCopy.pfrEstimateId === savedEstimate?.pfrEstimateId && !ignoreIOCSave && savedEncounter !== undefined) {
        await updateSkeletonIOC()
    }
  }

  const updateSkeletonIOC = async () => {
      const iocConfig = mapToIOCModel();
      const iocResponse = await dispatch(createPatientIoc(iocConfig));
      dispatch(setSelectedEncounter(iocResponse?.payload));
      dispatch(clearPatientIocStatus());
  };

  const handleSendToCRM = async () => {
    await saveCurrentEstimate(undefined, false, true); // Save Estimate
    await updateSkeletonIOC(); // Save Skeleton IOC

    // Send to Real Time Update
    const clientItem: ClientStatusCardViewModel = allClients?.find((client:ClientStatusCardViewModel) =>  client.clientId === estimatorState.client.clientId!)!;
    const clientCrm: ClientCrm[] = clientItem?.clientCrm!;
    patientService.integrationUpdate({
      patientEncounterId: estimatorState.finPay?.patientEncounterId!,
      crmType: clientCrm.length > 0 ? clientCrm[0].crmType.crmTypeSlug : undefined,
      patientId: vobPatientState.patient.fpPatientId!
    });
  }
  const handleSendToFinPass = async () => {
    let vobPatientStateCopy = Utils.deepClone(vobPatientState);
    // Checking IOC Workflow status and redirecting to IOC page if it's converted
    if(estimatorState.finPay?.patientEncounterId) {
      const instanceOfCareResponse: any = await dispatch(getInstanceOfCare({patientId: vobPatientState.patient.fpPatientId!, encounterId: estimatorState.finPay.patientEncounterId!}))
      vobPatientStateCopy.patient.selectedIOC = instanceOfCareResponse.payload.selectedPatientEncounter;
      const convertedCheck = instanceOfCareResponse.payload.selectedPatientEncounter?.workflow.workflowId === 3;
      if(convertedCheck) {
        return navigate(`/specialist/dashboard/${vobPatientState.patient.fpPatientId}`, {
            state: {
                tabIndex: 1
            }
        });
    }
  }
    dispatch(setPatient(vobPatientStateCopy.patient));
    setCompletePatientRecordModalOpen(true);
  }

  function isWorkFlowStatusManaged() {
    return (
      selectedEncounterWorkflow &&
      selectedEncounterWorkflow.workflowStatus.workflowStatusId > 0 &&
      !(
        selectedEncounterWorkflow.workflowStatus.workflowStatusId === 20 &&
        selectedEncounterWorkflow.workflowSubStatus.workflowSubStatusId === 7
      )
    );
  }

  function mapToIOCModel(): IocConfig {
      const pfrAmt = admissionsAdvisorUtils.getSelectedPFR(estimatorState);
      const levelsOfCare = estimatorState.selectedLevelsOfCare
          .map(loc => loc.facilityLevelOfCareName)
          .join(', ');
      const truncLevelsOfCare =
          levelsOfCare.length > 128 ? levelsOfCare.slice(0, 128) : levelsOfCare;
      const surchargeRateTotal =
          admissionsAdvisorUtils.calculateTotalSurchargeRate(
              estimatorState.selectedLevelsOfCare
          );
      let defaultTypeOfCare: TypeOfCare;
      if (estimatorState?.serviceLevel === TypesOfCare.opt) {
          defaultTypeOfCare = typeOfCare[1];
      } else {
          defaultTypeOfCare = typeOfCare[0];
      }
      const iocConfig: IocConfig = {
          paramId: 0,
          patientId: selectedFinPassPatient?.patientId,
          clientId: estimatorState.client.clientId!,
          facilityId: estimatorState.facility.facilityId!,
          pfrAmt: pfrAmt,
          pfrEstimateId: estimatorState.pfrEstimateId,
          levelOfCare: truncLevelsOfCare,
          typeOfCare: defaultTypeOfCare,
          totalSurchargeRate: surchargeRateTotal,
          timingRisk: savedEncounter?.timingRisk,
          payorRisk: savedEncounter?.payorRisk,
      };
      return iocConfig;
  }

  function isWorkFlowStatusConverted() {
    return selectedEncounterWorkflow?.workflowId === 3;
  }
  
  function checkEstimateToIoc() {
    let estimatorStatus: boolean = false
    if(estimatorState?.pfrEstimateId !== savedEstimate?.pfrEstimateId && iocIsManagedStatus) {
      estimatorStatus = true;
    }
    return estimatorStatus;
  }

  function canSendToFinPass() {
    return checkPermissions(
      userProfile.userRole.userRolePages,
      RolePageNames.AdmissionsAdvisor,
      "Send to FinPass",
      false
    );
  }

  const disableSaveAndSendToFinpassButton = !canSendToFinPass();
  const iocIsManagedStatus = isWorkFlowStatusManaged();
  const iocIsConverted = isWorkFlowStatusConverted();
  const disabledEstimate = checkEstimateToIoc();

  return (
    <>
      {estimatorState?.selectedLevelsOfCare?.length > 0 && (
        <Grid
          container
          direction="row"
          spacing={2}
          className="mt-1"
          style={{ borderTop: "1px solid #999999" }}
        >
          <Grid item direction="column" xs={10}>
            {estimatorState?.pfrEstimateId ? (
              <>
                <Grid container direction="row" spacing={1}>
                  <Grid item direction="column" md={4}>
                  <TextField
                      disabled={iocIsManagedStatus || iocIsConverted}
                      select
                      label="Saved Estimates"
                      name="savedEstimations"
                      loading={fetchedEstimateLoadingState}
                      value={estimatorState?.pfrEstimateId}
                      onChange={(e: Event) => {
                        handleSavedEstimationChange(e);
                      }}
                      className="state-field"
                      onBlur={() => {}}
                    >
                      {filteredEstimates.length > 0 &&
                        [...filteredEstimates]
                          ?.sort((a, b) =>
                            a.estimateBody?.description! >
                            b.estimateBody?.description!
                              ? 1
                              : -1
                          )
                          .map((estimation: PfrEstimator) => (
                            <MenuItem
                              key={estimation.pfrEstimateId}
                              value={estimation.pfrEstimateId}
                              style={{ fontWeight: estimation.pfrEstimateId === savedEstimate?.estimateBody?.pfrEstimateId ? 'bold' : 'normal' }}
                            >
                              {estimation.estimateBody?.description}
                            </MenuItem>
                          ))
                      }

                    </TextField>
                  </Grid>
                  <Grid item direction="row" md={8} style={{display: "flex"}}>
                    <Button
                      type="secondary"
                      loading={savedEstimatesLoadingState}
                      disabled={iocIsConverted || disabledEstimate}
                      onClick={() => {
                        saveCurrentEstimate();
                      }}
                    >
                      Save
                    </Button>
                    <Button
                      disabled={iocIsManagedStatus || iocIsConverted}
                      type="secondary"
                      onClick={() => {                      
                        saveCurrentEstimate(undefined, true);
                      }}
                      style={{ marginLeft: "1em" }}
                    >
                      Save As New Estimate
                    </Button>
                    <Grid item direction="column" style={{ textAlign: "left", paddingLeft: "12px" }} xs={4}>
                    {savedEstimate?.estimateBody?.description && (
                        <>
                            <Typography
                                variant="body2"
                                color="textSecondary"
                                style={{fontSize: '12px'}}
                            >
                                IoC Estimate:
                            </Typography>
                            <Tooltip
                                title={
                                    savedEstimate
                                        ?.estimateBody
                                        .description!
                                }
                            >
                                <Typography
                                    variant="body2"
                                    fontWeight="bold"
                                >
                                    {savedEstimate
                                        ?.estimateBody
                                        ?.description &&
                                    savedEstimate
                                        .estimateBody
                                        .description
                                        .length > 40
                                        ? `${savedEstimate.estimateBody.description.slice(
                                              0,
                                              34
                                          )}...`
                                        : savedEstimate
                                              ?.estimateBody
                                              ?.description}
                                </Typography>
                            </Tooltip>
                        </>
                    )}
                  </Grid>
                  </Grid>
                </Grid>
              </>
            ) : (
              <>
                <Button
                  type="secondary"
                  onClick={() => {
                    saveCurrentEstimate(undefined, true);
                  }}
                  test-id="save-estimate-btn"
                >
                  Save
                </Button>
              </>
            )}
            
          </Grid>
          <Grid item direction="column" style={{ textAlign: "right", whiteSpace: "nowrap", paddingLeft: "0px" }} xs={2}>
          <Button
              disabled={
                  disableSaveAndSendToFinpassButton
                      ? false
                      : disabledEstimate
              }
              onClick={
                  disableSaveAndSendToFinpassButton
                      ? handleSendToCRM
                      : handleSendToFinPass
              }
          >
              {disableSaveAndSendToFinpassButton
                  ? 'Send to CRM'
                  : iocIsConverted
                  ? 'View Instance of Care'
                  : estimatorState?.finPay?.patientEncounterId
                  ? 'Update Instance of Care'
                  : 'Create Instance of Care'
              }
          </Button>
          </Grid>
          
        </Grid>
      )}

      {completePatientRecordModalOpen && (
        <EstCompletePatientRecordModal
          open={completePatientRecordModalOpen}
          handlePatientRecordModalCancel={handlePatientModalCancel}
          handlePatientRecordModalSubmit={handlePatientModalSubmit}
        />
      )}
    </>
  );
}

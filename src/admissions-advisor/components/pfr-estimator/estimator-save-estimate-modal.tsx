import { DialogActionButton, Status, TextField } from '@finpay-development/shared-components';
import { Dialog, DialogActions, DialogContent, DialogTitle, Grid, Typography } from '@mui/material';
import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';

import { clearStatus } from '../../../admin-configuration/state/admin-configuration-slice';
import { showErrorStatus } from '../../../security/state/user-slice';
import { formatNumberToUSD } from '../../../shared/calculators';
import { StatusColors } from '../../../shared/enums';
import { RootState } from '../../../shared/state/root-reducer';
import { saveEstimateModalSchema } from '../../../shared/validation/schemas';
import { admissionsAdvisorUtils } from '../../utils/admission-advisor-utils';

interface EstSaveEstimateModalProps {
  open: boolean;
	description?: string;
  handleSaveEstimateModalCancel: () => void;
  handleSaveEstimateModalSubmit: (estimatorDescription:string) => void;
}

export function EstSaveEstimateModal(props: EstSaveEstimateModalProps) {
  const { open, description, handleSaveEstimateModalCancel, handleSaveEstimateModalSubmit } =
    props;

  const [enableSaveButton, setEnableSaveButton] = useState(false);
  const [isNewEstimate, setIsNewEstimate] = useState(true);
  const dispatch = useDispatch();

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
  };

  const { vobState, vobPatientState, estimatorState } = state;

  const saveStatus = useSelector(
    (state: RootState) =>
      state.adminContext.adminConfigurationContext.modalSaveStatus
  );

  const errorMessage = useSelector(
    (state: RootState) =>
      state.adminContext.adminConfigurationContext.errorMessage
  );

  useEffect(() => {
    if(estimatorState?.finPay?.pfrEstimateId || estimatorState?.pfrEstimateId){
      setIsNewEstimate(false)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleSave() {
		handleSaveEstimateModalSubmit(saveEstimateFormik.values.estimateDescription!);
  }

  function handleSaveCallback(saveSuccessful: boolean) {
    if (saveSuccessful) {
      setEnableSaveButton(false);
    } else {
      dispatch(showErrorStatus(errorMessage));
    }
    dispatch(clearStatus());
  }

  function handleCancelCallback() {
    handleSaveEstimateModalCancel();
  }

  const saveEstimateSchema = Yup.object(saveEstimateModalSchema);

  function checkIsFormValid(value: {}) {
    saveEstimateSchema
      .validate(value)
      .then(() => {
        setEnableSaveButton(true);
      })
      .catch((err) => {
        setEnableSaveButton(false);
      });
  }

  // formik for save new estimate
	const saveEstimateFormik = useFormik({
    initialValues: {
      estimateDescription: description,
    },
    validate: checkIsFormValid,
    validationSchema: saveEstimateSchema,
    onSubmit: () => {},
  });

  function lengthOfStay() {
    const financialSummary = admissionsAdvisorUtils.calculateFinancialSummary(estimatorState, vobState);
    return financialSummary.lengthOfStayCovered!
  }

  function totalEstimatedPFR() {
    const selectedPFR = admissionsAdvisorUtils.getSelectedPFR(estimatorState);
    return formatNumberToUSD(selectedPFR);
  }

  return (
    <Dialog
      className="modal"
      open={open}
      fullWidth={true}
      maxWidth="md"
      scroll="body"
    >
      <DialogTitle>{`Save ${isNewEstimate ? 'New' : ''} Estimation`}</DialogTitle>
      <DialogContent>
        <Grid container direction="row" spacing={2}>
          <Grid item direction="column" md={4}>
            <strong>
              {vobPatientState?.patient?.firstName}{" "}
              {vobPatientState?.patient?.lastName}
            </strong>
            /{vobPatientState?.patient?.advisorPatientId}
            <Typography variant="body2">
              {vobState?.payer?.payorName}/{vobState?.plan?.planName}
            </Typography>
          </Grid>
          <Grid item direction="column" md={4}>
            {vobState.client.clientName}
            <Typography variant="body2">{vobState.facility.facilityName}</Typography>
          </Grid>
          <Grid item direction="column" md={4}>
            <strong>{totalEstimatedPFR()}</strong>
            <Typography variant="body2">EST. PFR</Typography>
          </Grid>
        </Grid>
				<Grid container direction="row" spacing={2}>
				  <Grid item direction="column" md={4}>
            {!vobState?.selfPay && (
              <Status
                text={admissionsAdvisorUtils.isPolicyActive(vobState) ? "Active Policy" : "Inactive Policy"}
                statusColor={
                  admissionsAdvisorUtils.isPolicyActive(vobState) ? StatusColors.success : StatusColors.error
                }
              />
            )}
          </Grid>
				  <Grid item direction="column" md={4}>
            {!vobState?.selfPay && (
              <Status
              text={vobState?.payer?.inNetwork? "In Network" : "Out of Network"}
              statusColor={
                vobState?.payer?.inNetwork? StatusColors.success : StatusColors.error
              }
            />
            )}
				  </Grid>
					<Grid item direction="column" md={4}>
					<Typography variant="body2">LOS {lengthOfStay()} days</Typography>
					</Grid>
				</Grid>
				<Grid container direction="row" spacing={2}>
					<Grid item xs={12} className="mt-4">
              <TextField
                label="Description"
                type="text"
                value={saveEstimateFormik.values.estimateDescription}
                name="estimateDescription"
                onChange={saveEstimateFormik.handleChange}
                onBlur={saveEstimateFormik.handleBlur}
              />
            </Grid>
				</Grid>
      </DialogContent>
      <DialogActions>
        <DialogActionButton
          isEnabled={enableSaveButton}
          savebuttonText="Save"
          saveStatus={saveStatus}
          spinnerLeftPosition={5}
          executeSave={handleSave}
          handleCallbackSave={handleSaveCallback}
          handleCallbackCancel={handleCancelCallback}
        />
      </DialogActions>
    </Dialog>
  );
}

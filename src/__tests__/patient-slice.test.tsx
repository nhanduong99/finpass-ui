import { setSelectedPatient } from "../patient/state/patient-slice";
import store from "../shared/state/store";

describe('Patient Slice Testing', () => {

  it('check patient init state', () => {
    let state = store.getState().patientContext;
    const initState_patients = state.preconvertedPatients.length;
    expect(initState_patients === 0).toBeTruthy();

    // const initState_selectedPatient = state.selectedPatient;
    // expect(initState_selectedPatient.patientId === -1).toBeTruthy();
  });

  it("check dirty patient", () => {
    let state = store.getState().patientContext;
    const initState_patients = state.selectedPatient.patientId;
    expect(initState_patients).toBe(0);

    store.dispatch(setSelectedPatient({}));
    state = store.getState().patientContext;

    // const check_patient = state.selectedPatient.patientId;
    // expect(check_patient).toBe(100);
  });

});


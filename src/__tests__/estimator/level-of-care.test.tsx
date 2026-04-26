import { showErrorStatus } from '../../security/state/user-slice';
import { finAdvisorErrorMessage } from '../../shared/enums';
import { AppDispatch } from '../../shared/state/store';
import { locModalErrorHandling } from '../../admissions-advisor/components/pfr-estimator/estimator';
import { Estimate } from '../../admissions-advisor/models/estimator';
import { Vob } from '../../admissions-advisor/models/vob';
import { estimateMock } from '../../mock-data/estimator-state';
import { vobState } from '../../mock-data/vob-state';

jest.mock('../../security/state/user-slice', () => ({
    showErrorStatus: jest.fn(),
}));

describe('level of care modal error handling', () => {
    let estimatorState: Estimate;
    let createEstimatorFormik: any;
    let vob: Vob;
    let dispatch: AppDispatch;

    beforeEach(() => {
        estimatorState = estimateMock;
        createEstimatorFormik = {
            values: {
                client: 100093, 
                facility: 104056, 
                quoteMethod: 'avglos'
            },
        };
        vob = vobState;
        dispatch = jest.fn();
    });

    test('handle level of care modal without errors', () => {
        const hasErrors = locModalErrorHandling(
            estimatorState,
            createEstimatorFormik,
            vob,
            dispatch
        );

        expect(hasErrors).toBe(false);
    });

    test('handle level of care modal with missing clientId', () => {
        createEstimatorFormik.values.client = null;
        const hasErrors = locModalErrorHandling(
            estimatorState,
            createEstimatorFormik,
            vob,
            dispatch
        );

        expect(hasErrors).toBe(true); // expect errors to be thrown
        expect(dispatch).toHaveBeenCalledTimes(2); // expect error message and setEstimator dispatch calls
        expect(showErrorStatus).toHaveBeenCalledWith(
            finAdvisorErrorMessage.missingClient
        ); // expect error message to match error
    });

    test('handle level of care modal with missing facilityId', () => {
        createEstimatorFormik.values.facility = null;
        const hasErrors = locModalErrorHandling(
            estimatorState,
            createEstimatorFormik,
            vob,
            dispatch
        );

        expect(hasErrors).toBe(true);
        expect(dispatch).toHaveBeenCalledTimes(2);
        expect(showErrorStatus).toHaveBeenCalledWith(
            finAdvisorErrorMessage.missingFacility
        );
    });

    test('handle level of care modal with missing quote method', () => {
        createEstimatorFormik.values.quoteMethod = undefined;
        const hasErrors = locModalErrorHandling(
            estimatorState,
            createEstimatorFormik,
            vob,
            dispatch
        );

        expect(hasErrors).toBe(true);
        expect(dispatch).toHaveBeenCalledTimes(2);
        expect(showErrorStatus).toHaveBeenCalledWith(
            finAdvisorErrorMessage.missingQuoteMethod
        );
    });

    test('handle level of care modal with missing payer', () => {
        vob.payer.payorId = undefined;
        vob.plan.payorPlanId = 24;
        const hasErrors = locModalErrorHandling(
            estimatorState,
            createEstimatorFormik,
            vob,
            dispatch
        );

        expect(hasErrors).toBe(true);
        expect(dispatch).toHaveBeenCalledTimes(2);
        expect(showErrorStatus).toHaveBeenCalledWith(
            finAdvisorErrorMessage.missingPayer
        );
    });

    test('handle level of care modal with missing plan', () => {
        vob.payer.payorId = 11;
        vob.plan.payorPlanId = undefined;
        const hasErrors = locModalErrorHandling(
            estimatorState,
            createEstimatorFormik,
            vob,
            dispatch
        );

        expect(hasErrors).toBe(true);
        expect(dispatch).toHaveBeenCalledTimes(2);
        expect(showErrorStatus).toHaveBeenCalledWith(
            finAdvisorErrorMessage.missingPlan
        );
    });
});

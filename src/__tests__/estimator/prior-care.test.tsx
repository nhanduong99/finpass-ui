import * as BuildSelectedLevelsofCareModule from '@finpay-development/shared-components'; // Import the module containing BuildSelectedLevelsofCare function
import { EditEstLevelOfCare } from '@finpay-development/shared-components/lib/esm/models/estimator';
import { Vob } from '@finpay-development/shared-components';

import { getFacilityLevelsOfCare } from '../../admissions-advisor/components/pfr-estimator/estimator-prior-care-modal/prior-care-facility-loc-grid';
import { getClientLevelsOfCare } from '../../admissions-advisor/state/estimator-thunk';
import { setfacilityAllLevelsOfCare } from '../../admissions-advisor/state/estimator-slice';
import { vobState } from '../../mock-data/vob-state';
import { estimateMock } from '../../mock-data/estimator-state';
import { Estimate } from '../../admissions-advisor/models/estimator';
import { LevelOfCare } from 'src/admin-configuration/models/level-of-care';

const mockLOCData: EditEstLevelOfCare[] = [
    {
        "facilityLevelOfCareId": 3573,
        "clientFacilityId": 104056,
        "cfgLevelOfCareId": 6,
        "facilityLevelOfCareCode": "H0035+Bed",
        "facilityLevelOfCareName": "HAWK - SUD - PHP w/ bed",
        "sortOrder": 37,
        "perDiemOperatingCost": 10,
        "minRevenueAmount": 10,
        "minRevenueFlatRate": false,
        "facilityLocRlos": {
            "losDays": 0
        },
        "facilityName": "SMG Facility 3",
        "facilityPayorLocRateLos": {
            "facilityPayorLocRateLosId": 6698,
            "facilityLevelOfCareId": 3573,
            "facilityPayorPlanId": 30,
            "clientFacilityId": 104056,
            "effectiveDate": "2023-01-21",
            "pdrRate": 30,
            "losDays": 10,
            "entryType": "",
            "isCovered": true,
            "cfgPayorPlanId": 1
        },
        "vobClassificationId": 1,
        "thirdPartyAverageInnLos": 20,
        "thirdPartyAverageInnPdr": 350,
        "thirdPartyAverageOnnLos": 20,
        "thirdPartyAverageOnnPdr": 350,
        "manualRatesLos": {
            "pdrRate": 30,
            "losDays": 0
        },
        "scaRatesLos": {
            "pdrRate": 0,
            "losDays": 0
        },
        "selectedRateLos": {
            "pdrRate": 30,
            "losDays": 10
        }
    }
];

jest.mock('../../admissions-advisor/state/estimator-thunk', () => ({
  getClientLevelsOfCare: jest.fn() as jest.Mock, 
}));

jest.mock('../../admissions-advisor/state/estimator-slice', () => ({
    setfacilityAllLevelsOfCare: jest.fn() as jest.Mock, 
}));

jest.spyOn(BuildSelectedLevelsofCareModule, 'BuildSelectedLevelsofCare').mockReturnValue(mockLOCData);

describe('run getFacilityLevelsOfCare for Prior Care Modal', () => {
  let dispatch: jest.Mock;
  let vob: Vob = vobState;
  let estimator: Estimate = estimateMock;
  let getLocResponse: EditEstLevelOfCare[]  = mockLOCData;
  let mockMasterLevelsOfCareState: LevelOfCare[];
  let getLocConfig: any;

    beforeEach(() => {
        dispatch = jest.fn();

        mockMasterLevelsOfCareState = [
            {
                levelOfCareId: 2,
                levelOfCareCode: 'H0014',
                levelOfCareName:
                    'Ambulatory Detox (Alcohol/Benzodiazepines) - Day 1',
                levelOfCareDesc:
                    'Ambulatory Detox (Alcohol/Benzodiazepines) - Day 1',
                createUserId: 'finpay',
                createDt: '2023-02-16T00:00:00.000Z',
                lastUpdateUserId: 'finpay',
                lastUpdateDt: '2023-02-16T00:00:00.000Z',
                vobClassificationId: 1,
                thirdPartyAverageInnLos: 1,
                thirdPartyAverageInnPdr: 1000,
                thirdPartyAverageOnnLos: 1,
                thirdPartyAverageOnnPdr: 1000,
                locType: 0,
            },
        ];

        getLocConfig = {
            paramId: -2,
            clientId: estimator.client.clientId,
            payerPlanId: vob?.plan?.payorPlanId
                ? vob?.plan?.payorPlanId
                : undefined,
            filterByPayerPlanId: !!vob?.plan?.payorPlanId,
            masterListLevelsOfCare: mockMasterLevelsOfCareState,
        };
    });

    test('prior care dispatches LOC action if masterLevelsOfCareState is not empty', async () => {
        const dispatchMock = jest.fn().mockResolvedValue({
            payload: getLocResponse
        });

        (getClientLevelsOfCare as unknown as jest.Mock).mockResolvedValue({ payload: getLocResponse });
        await getFacilityLevelsOfCare(mockMasterLevelsOfCareState, estimator, vob, dispatchMock);

        expect(getClientLevelsOfCare).toHaveBeenCalledWith(getLocConfig); // Ensure getClientLevelsOfCare was called with the correct arguments
        expect(BuildSelectedLevelsofCareModule.BuildSelectedLevelsofCare).toHaveBeenCalled(); // Ensure the sorting "BuildSelectedLevelsofCare" function is called
    });

    test('prior care do not run LOC functions action if masterLevelsOfCareState is empty', async () => {
        mockMasterLevelsOfCareState = [];

        await getFacilityLevelsOfCare(mockMasterLevelsOfCareState, estimator, vob, dispatch);

        expect(getClientLevelsOfCare).not.toHaveBeenCalled(); 
        expect(BuildSelectedLevelsofCareModule.BuildSelectedLevelsofCare).not.toHaveBeenCalled()
        expect(setfacilityAllLevelsOfCare).not.toHaveBeenCalled();
    });

});

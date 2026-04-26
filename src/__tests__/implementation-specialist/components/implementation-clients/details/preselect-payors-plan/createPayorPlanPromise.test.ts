import {
  FacilityPayorFormObj,
} from '../../../../../../implementation-specialist/components/implementation-clients/details/preselect-payors-plan/preselect-payors-plan';

import createPayorPlanPromise
  from '../../../../../../implementation-specialist/components/implementation-clients/details/preselect-payors-plan/helpers/createPayorPlanPromise';

jest.mock('../../../../../../shared/service/axios-save-helper', () => (
    {
      'axiosSaveHelper': jest.fn(),
    }));
jest.mock('../../../../../../shared/service/axios-delete-helper', () => (
    {
      'axiosDeleteHelper': jest.fn(),
    }));

describe('createPayorPlanPromise', () => {

  describe.each([
        {
          testCase: 'Create/delete/update payor/plans',
          payorAndPlan: {
            'action': 'UPDATE',
            'cfgPayorId': 2,
            'clientFacilityId': 110347,
            'facilityPayorCode': 'test',
            'facilityPayorId': 2023,
            'facilityPayorName': 'test',
            'facilityPayorPlans': [
              {
                'action': 'UPDATE',
                'cfgPayorPlanId': 1,
                'clientFacilityId': 110347,
                'facilityPayorId': 2023,
                'facilityPayorPlanCode': 'test',
                'facilityPayorPlanId': 2751,
                'facilityPayorPlanName': 'test',
              },
              {
                'action': 'CREATE',
                'cfgPayorPlanId': 3,
                'clientFacilityId': 110347,
                'facilityPayorId': 2023,
                'facilityPayorPlanCode': 'test',
                'facilityPayorPlanName': 'test',
              },
              {
                'action': 'DELETE',
                'cfgPayorPlanId': 2,
                'clientFacilityId': 110347,
                'facilityPayorId': 2023,
                'facilityPayorPlanCode': 'test',
                'facilityPayorPlanId': 2753,
                'facilityPayorPlanName': 'test',
              },
            ],
            'inNetwork': true,
          },
          expectedArguments: {
            axiosSaveHelper: [
              {
                dataToSave: {
                  facilityPayorCode: 'test',
                  facilityPayorName: 'test',
                  inNetwork: true,
                },
                dataId: 2023,
                url: `clients/v2/facility/110347/payor`,
              },
              {
                dataToSave: {
                  facilityPayorPlanCode: 'test',
                  facilityPayorPlanName: 'test',
                },
                dataId: 2751,
                url: `clients/v2/facility/110347/payor/2023/plan`,
              },
              {
                dataToSave: {
                  facilityPayorId: 2023,
                  clientFacilityId: 110347,
                  cfgPayorPlanId: 3,
                  facilityPayorPlanCode: 'test',
                  facilityPayorPlanName: 'test',
                },
                dataId: 0,
                url: `clients/v2/facility/110347/payor/2023/plan`,
              },
            ],
            axiosDeleteHelper: [
              {
                dataId: 2753,
                url: `clients/v2/facility/110347/payor/2023/plan`,
              },
            ],
          },
          mockedResponses: {
            hasErrors: false,
          },
        },
      ],
  )('axiosHelper functions are to be called with the correct argument', ({
                                                                           testCase,
                                                                           payorAndPlan,
                                                                           expectedArguments,
                                                                           mockedResponses,
                                                                         }) => {

    const axiosSaveHelperModule = require(
        '../../../../../../shared/service/axios-save-helper');
    const axiosDeleteHelperModule = require(
        '../../../../../../shared/service/axios-delete-helper');

    beforeEach(() => {
      axiosSaveHelperModule.axiosSaveHelper.mockClear();
      axiosDeleteHelperModule.axiosDeleteHelper.mockClear();
      axiosSaveHelperModule.axiosSaveHelper.mockImplementation(
          () => Promise.resolve(mockedResponses));
      axiosDeleteHelperModule.axiosDeleteHelper.mockImplementation(
          () => Promise.resolve(mockedResponses));
    });

    test(testCase, async () => {

      await createPayorPlanPromise(payorAndPlan as FacilityPayorFormObj);

      expectedArguments.axiosSaveHelper.forEach((argument) => {
        expect(axiosSaveHelperModule.axiosSaveHelper).
            toHaveBeenCalledWith(argument);
      });

      expectedArguments.axiosDeleteHelper.forEach((argument) => {
        expect(axiosDeleteHelperModule.axiosDeleteHelper).
            toHaveBeenCalledWith(argument);
      });

      expect(axiosSaveHelperModule.axiosSaveHelper).
          toHaveBeenCalledTimes(expectedArguments.axiosSaveHelper.length);
      expect(axiosDeleteHelperModule.axiosDeleteHelper).
          toHaveBeenCalledTimes(expectedArguments.axiosDeleteHelper.length);

    });

  });

  describe.each([
    {
      testCase: 'Create/update/delete plan/payor HTTP requests succeeds',
      payorAndPlan: {
        'action': 'UPDATE',
        'cfgPayorId': 2,
        'clientFacilityId': 110347,
        'facilityPayorCode': 'test',
        'facilityPayorId': 2023,
        'facilityPayorName': 'test',
        'facilityPayorPlans': [
          {
            'action': 'UPDATE',
            'cfgPayorPlanId': 1,
            'clientFacilityId': 110347,
            'facilityPayorId': 2023,
            'facilityPayorPlanCode': 'test',
            'facilityPayorPlanId': 2751,
            'facilityPayorPlanName': 'test',
          },
          {
            'action': 'CREATE',
            'cfgPayorPlanId': 3,
            'clientFacilityId': 110347,
            'facilityPayorId': 2023,
            'facilityPayorPlanCode': 'test',
            'facilityPayorPlanName': 'test',
          },
          {
            'action': 'DELETE',
            'cfgPayorPlanId': 2,
            'clientFacilityId': 110347,
            'facilityPayorId': 2023,
            'facilityPayorPlanCode': 'test',
            'facilityPayorPlanId': 2753,
            'facilityPayorPlanName': 'test',
          },
        ],
        'inNetwork': true,
      },
      mockedResponses: {
        axiosSaveHelper: [
          {
            hasErrors: false,
          },
        ],
        axiosDeleteHelper: [
          {
            hasErrors: false,
          }],
      },
      expectedResponse: {
        hasErrors: false,
        facilityPayorId: 2023,
        cfgPayorId: 2,
      },
    },
    {
      testCase: 'Payor HTTP request failure',
      payorAndPlan: {
        'action': 'UPDATE',
        'cfgPayorId': 2,
        'clientFacilityId': 110347,
        'facilityPayorCode': 'test',
        'facilityPayorId': 2023,
        'facilityPayorName': 'test',
        'facilityPayorPlans': [
          {
            'action': 'UPDATE',
            'cfgPayorPlanId': 1,
            'clientFacilityId': 110347,
            'facilityPayorId': 2023,
            'facilityPayorPlanCode': 'test',
            'facilityPayorPlanId': 2751,
            'facilityPayorPlanName': 'test',
          },
          {
            'action': 'CREATE',
            'cfgPayorPlanId': 3,
            'clientFacilityId': 110347,
            'facilityPayorId': 2023,
            'facilityPayorPlanCode': 'test',
            'facilityPayorPlanName': 'test',
          },
          {
            'action': 'DELETE',
            'cfgPayorPlanId': 2,
            'clientFacilityId': 110347,
            'facilityPayorId': 2023,
            'facilityPayorPlanCode': 'test',
            'facilityPayorPlanId': 2753,
            'facilityPayorPlanName': 'test',
          },
        ],
        'inNetwork': true,
      },
      mockedResponses: {
        axiosSaveHelper: [
          {
            hasErrors: true,
          }],
        axiosDeleteHelper: [],
      },
      expectedResponse: {
        hasErrors: true,
        cfgPayorId: 2,
        facilityPayorId: 2023,
      },
    },

    {
      testCase: 'Plan HTTP request failure',
      payorAndPlan: {
        'action': 'UPDATE',
        'cfgPayorId': 2,
        'clientFacilityId': 110347,
        'facilityPayorCode': 'test',
        'facilityPayorId': 2023,
        'facilityPayorName': 'test',
        'facilityPayorPlans': [
          {
            'action': 'UPDATE',
            'cfgPayorPlanId': 1,
            'clientFacilityId': 110347,
            'facilityPayorId': 2023,
            'facilityPayorPlanCode': 'test',
            'facilityPayorPlanId': 2751,
            'facilityPayorPlanName': 'test',
          },
          {
            'action': 'CREATE',
            'cfgPayorPlanId': 3,
            'clientFacilityId': 110347,
            'facilityPayorId': 2023,
            'facilityPayorPlanCode': 'test',
            'facilityPayorPlanName': 'test',
          },
          {
            'action': 'DELETE',
            'cfgPayorPlanId': 2,
            'clientFacilityId': 110347,
            'facilityPayorId': 2023,
            'facilityPayorPlanCode': 'test',
            'facilityPayorPlanId': 2753,
            'facilityPayorPlanName': 'test',
          },
        ],
        'inNetwork': true,
      },
      mockedResponses: {
        axiosSaveHelper: [
          {
            hasErrors: false,
          }],
        axiosDeleteHelper: [
          {
            hasErrors: true,
          }],
      },
      expectedResponse: {
        hasErrors: true,
        cfgPayorId: 2,
        facilityPayorId: 2023,
      },
    },

  ])('createPayorPlanPromise response check', ({
                                                 testCase,
                                                 payorAndPlan,
                                                 mockedResponses,
                                                 expectedResponse,
                                               }) => {

    const axiosSaveHelperModule = require(
        '../../../../../../shared/service/axios-save-helper');
    const axiosDeleteHelperModule = require(
        '../../../../../../shared/service/axios-delete-helper');

    beforeEach(() => {
      axiosSaveHelperModule.axiosSaveHelper.mockClear();
      axiosDeleteHelperModule.axiosDeleteHelper.mockClear();
      mockedResponses.axiosSaveHelper.forEach((mockedResponse) => {
        axiosSaveHelperModule.axiosSaveHelper.mockImplementation(
            () => Promise.resolve(mockedResponse));
      });
      mockedResponses.axiosDeleteHelper.forEach(mockedResponse => {
        axiosDeleteHelperModule.axiosDeleteHelper.mockImplementation(
            () => Promise.resolve(mockedResponse));
      });
    });

    test(testCase, async () => {

      const response = await createPayorPlanPromise(
          payorAndPlan as FacilityPayorFormObj);

      expect(response).toEqual(expectedResponse);

    });

  });

});



import createPayorPlanPromises from '../../../../../../implementation-specialist/components/implementation-clients/details/preselect-payors-plan/helpers/createPayorPlanPromises';
import createPayorPlanPromise
  from '../../../../../../implementation-specialist/components/implementation-clients/details/preselect-payors-plan/helpers/createPayorPlanPromise';
import {
  FacilityPayorFormObj
} from '../../../../../../implementation-specialist/components/implementation-clients/details/preselect-payors-plan/preselect-payors-plan';

jest.mock('../../../../../../implementation-specialist/components/implementation-clients/details/preselect-payors-plan/helpers/createPayorPlanPromise', () => jest.fn())

describe.each([
  {
    testCase: "Create/delete/update payors/plans: scenario 1",
    facilityPayors: [
      //doing nothing
      {
        "cfgPayorId": 1,
        "clientFacilityId": 110347,
        "facilityPayorCode": "test",
        "facilityPayorId": 2022,
        "facilityPayorName": "test",
        "facilityPayorPlans": [
          {
            "cfgPayorPlanId": 1,
            "clientFacilityId": 110347,
            "facilityPayorId": 2022,
            "facilityPayorPlanCode": "test",
            "facilityPayorPlanId": 2750,
            "facilityPayorPlanName": "test"
          }
        ],
        "inNetwork": true
      },
      //creating
      {
        "action": "CREATE",
        "cfgPayorId": 76,
        "clientFacilityId": 110347,
        "facilityPayorCode": null,
        "facilityPayorName": null,
        "facilityPayorPlans": [
          {
            "action": "CREATE",
            "cfgPayorPlanId": 155,
            "clientFacilityId": 110347,
            "facilityPayorPlanCode": null,
            "facilityPayorPlanName": null
          }
        ],
        "inNetwork": false
      },
      //UPDATE
      {
        "action": "UPDATE",
        "cfgPayorId": 2,
        "clientFacilityId": 110347,
        "facilityPayorCode": "test",
        "facilityPayorId": 2023,
        "facilityPayorName": "test",
        "facilityPayorPlans": [
          {
            "action": "UPDATE",
            "cfgPayorPlanId": 1,
            "clientFacilityId": 110347,
            "facilityPayorId": 2023,
            "facilityPayorPlanCode": "test",
            "facilityPayorPlanId": 2751,
            "facilityPayorPlanName": "test"
          },
          {
            "cfgPayorPlanId": 2,
            "clientFacilityId": 110347,
            "facilityPayorId": 2023,
            "facilityPayorPlanCode": "test",
            "facilityPayorPlanId": 2753,
            "facilityPayorPlanName": "test"
          }
        ],
        "inNetwork": true
      },
      //Delete
      {
        "action": "DELETE",
        "cfgPayorId": 3,
        "clientFacilityId": 110347,
        "facilityPayorCode": "test",
        "facilityPayorId": 2024,
        "facilityPayorName": "test",
        "facilityPayorPlans": [
          {
            "action": "DELETE",
            "cfgPayorPlanId": 5,
            "clientFacilityId": 110347,
            "facilityPayorId": 2024,
            "facilityPayorPlanCode": "test",
            "facilityPayorPlanId": 2753,
            "facilityPayorPlanName": "test"
          }
        ],
        "inNetwork": true
      },

    ],
    expectedResult: {
        call:[
          //CREATE
          {
            "action": "CREATE",
            "cfgPayorId": 76,
            "clientFacilityId": 110347,
            "facilityPayorCode": null,
            "facilityPayorName": null,
            "facilityPayorPlans": [
              {
                "action": "CREATE",
                "cfgPayorPlanId": 155,
                "clientFacilityId": 110347,
                "facilityPayorPlanCode": null,
                "facilityPayorPlanName": null
              }
            ],
            "inNetwork": false
          },
          //UPDATE
          {
            "action": "UPDATE",
            "cfgPayorId": 2,
            "clientFacilityId": 110347,
            "facilityPayorCode": "test",
            "facilityPayorId": 2023,
            "facilityPayorName": "test",
            "facilityPayorPlans": [
              {
                "action": "UPDATE",
                "cfgPayorPlanId": 1,
                "clientFacilityId": 110347,
                "facilityPayorId": 2023,
                "facilityPayorPlanCode": "test",
                "facilityPayorPlanId": 2751,
                "facilityPayorPlanName": "test"
              }
            ],
            "inNetwork": true
          },
          //Delete
          {
            "action": "DELETE",
            "cfgPayorId": 3,
            "clientFacilityId": 110347,
            "facilityPayorCode": "test",
            "facilityPayorId": 2024,
            "facilityPayorName": "test",
            "facilityPayorPlans": [
              {
                "action": "DELETE",
                "cfgPayorPlanId": 5,
                "clientFacilityId": 110347,
                "facilityPayorId": 2024,
                "facilityPayorPlanCode": "test",
                "facilityPayorPlanId": 2753,
                "facilityPayorPlanName": "test"
              }
            ],
            "inNetwork": true
          },
        ],
    }
  },
  {
    testCase: "Create/delete/update payors/plans: scenario 2",
    facilityPayors: [
      {
        "action": "UPDATE",
        "cfgPayorId": 2,
        "clientFacilityId": 110347,
        "facilityPayorCode": "test",
        "facilityPayorId": 2023,
        "facilityPayorName": "test",
        "facilityPayorPlans": [
          {
            "action": "UPDATE",
            "cfgPayorPlanId": 1,
            "clientFacilityId": 110347,
            "facilityPayorId": 2023,
            "facilityPayorPlanCode": "test",
            "facilityPayorPlanId": 2751,
            "facilityPayorPlanName": "test"
          },
          {
            "action": "DELETE",
            "cfgPayorPlanId": 2,
            "clientFacilityId": 110347,
            "facilityPayorId": 2023,
            "facilityPayorPlanCode": "test",
            "facilityPayorPlanId": 2753,
            "facilityPayorPlanName": "test"
          },
          {
            "action": "CREATE",
            "cfgPayorPlanId": 3,
            "clientFacilityId": 110347,
            "facilityPayorId": 2023,
            "facilityPayorPlanCode": "test",
            "facilityPayorPlanName": "test"
          },
          {
            "cfgPayorPlanId": 4,
            "clientFacilityId": 110347,
            "facilityPayorId": 2023,
            "facilityPayorPlanId": 2757,
            "facilityPayorPlanCode": "test",
            "facilityPayorPlanName": "test"
          }

        ],
        "inNetwork": true
      },
    ],
    expectedResult: {
      call:[
        {
          "action": "UPDATE",
          "cfgPayorId": 2,
          "clientFacilityId": 110347,
          "facilityPayorCode": "test",
          "facilityPayorId": 2023,
          "facilityPayorName": "test",
          "facilityPayorPlans": [
            {
              "action": "UPDATE",
              "cfgPayorPlanId": 1,
              "clientFacilityId": 110347,
              "facilityPayorId": 2023,
              "facilityPayorPlanCode": "test",
              "facilityPayorPlanId": 2751,
              "facilityPayorPlanName": "test"
            },
            {
              "action": "DELETE",
              "cfgPayorPlanId": 2,
              "clientFacilityId": 110347,
              "facilityPayorId": 2023,
              "facilityPayorPlanCode": "test",
              "facilityPayorPlanId": 2753,
              "facilityPayorPlanName": "test"
            },
            {
              "action": "CREATE",
              "cfgPayorPlanId": 3,
              "clientFacilityId": 110347,
              "facilityPayorId": 2023,
              "facilityPayorPlanCode": "test",
              "facilityPayorPlanName": "test"
            },
          ],
          "inNetwork": true
        },
      ],
    }
  },
  {
    testCase: "Create/delete/update plans all at once",
    facilityPayors: [
      //doing nothing
      {
        "cfgPayorId": 1,
        "clientFacilityId": 110347,
        "facilityPayorCode": "test",
        "facilityPayorId": 2022,
        "facilityPayorName": "test",
        "facilityPayorPlans": [
          {
            "cfgPayorPlanId": 1,
            "clientFacilityId": 110347,
            "facilityPayorId": 2022,
            "facilityPayorPlanCode": "test",
            "facilityPayorPlanId": 2750,
            "facilityPayorPlanName": "test"
          }
        ],
        "inNetwork": true
      },
      //creating
      {
        "cfgPayorId": 76,
        "facilityPayorId": 2030,
        "clientFacilityId": 110347,
        "facilityPayorCode": null,
        "facilityPayorName": null,
        "facilityPayorPlans": [
          {
            "action": "CREATE",
            "cfgPayorPlanId": 155,
            "facilityPayorId": 2030,
            "clientFacilityId": 110347,
            "facilityPayorPlanCode": null,
            "facilityPayorPlanName": null
          },
          {
            "cfgPayorPlanId": 156,
            "facilityPayorId": 2030,
            "clientFacilityId": 110347,
            "facilityPayorPlanCode": null,
            "facilityPayorPlanName": null
          }
        ],
        "inNetwork": false
      },
      //UPDATE
      {
        "cfgPayorId": 2,
        "clientFacilityId": 110347,
        "facilityPayorCode": "test",
        "facilityPayorId": 2023,
        "facilityPayorName": "test",
        "facilityPayorPlans": [
          {
            "action": "UPDATE",
            "cfgPayorPlanId": 1,
            "clientFacilityId": 110347,
            "facilityPayorId": 2023,
            "facilityPayorPlanCode": "test",
            "facilityPayorPlanId": 2751,
            "facilityPayorPlanName": "test"
          },
          {
            "cfgPayorPlanId": 2,
            "clientFacilityId": 110347,
            "facilityPayorId": 2023,
            "facilityPayorPlanCode": "test",
            "facilityPayorPlanId": 2753,
            "facilityPayorPlanName": "test"
          }
        ],
        "inNetwork": true
      },
      //Delete
      {
        "cfgPayorId": 3,
        "clientFacilityId": 110347,
        "facilityPayorCode": "test",
        "facilityPayorId": 2024,
        "facilityPayorName": "test",
        "facilityPayorPlans": [
          {
            "action": "DELETE",
            "cfgPayorPlanId": 5,
            "clientFacilityId": 110347,
            "facilityPayorId": 2024,
            "facilityPayorPlanCode": "test",
            "facilityPayorPlanId": 2753,
            "facilityPayorPlanName": "test"
          }
        ],
        "inNetwork": true
      },
    ],
    expectedResult: {
      call:[
        //creating
        {
          "cfgPayorId": 76,
          "facilityPayorId": 2030,
          "clientFacilityId": 110347,
          "facilityPayorCode": null,
          "facilityPayorName": null,
          "facilityPayorPlans": [
            {
              "action": "CREATE",
              "cfgPayorPlanId": 155,
              "facilityPayorId": 2030,
              "clientFacilityId": 110347,
              "facilityPayorPlanCode": null,
              "facilityPayorPlanName": null
            },
          ],
          "inNetwork": false
        },
        //UPDATE
        {
          "cfgPayorId": 2,
          "clientFacilityId": 110347,
          "facilityPayorCode": "test",
          "facilityPayorId": 2023,
          "facilityPayorName": "test",
          "facilityPayorPlans": [
            {
              "action": "UPDATE",
              "cfgPayorPlanId": 1,
              "clientFacilityId": 110347,
              "facilityPayorId": 2023,
              "facilityPayorPlanCode": "test",
              "facilityPayorPlanId": 2751,
              "facilityPayorPlanName": "test"
            },
          ],
          "inNetwork": true
        },
        //Delete
        {
          "cfgPayorId": 3,
          "clientFacilityId": 110347,
          "facilityPayorCode": "test",
          "facilityPayorId": 2024,
          "facilityPayorName": "test",
          "facilityPayorPlans": [
            {
              "action": "DELETE",
              "cfgPayorPlanId": 5,
              "clientFacilityId": 110347,
              "facilityPayorId": 2024,
              "facilityPayorPlanCode": "test",
              "facilityPayorPlanId": 2753,
              "facilityPayorPlanName": "test"
            }
          ],
          "inNetwork": true
        },
      ],
    },
  },
    ]

)("createPayorPlanPromises", ({
                                            testCase,
                                             facilityPayors,
                                             expectedResult
})=>{

  beforeEach(() => {
    jest.clearAllMocks();
  });


  test(testCase, async () =>{

    createPayorPlanPromises(facilityPayors as FacilityPayorFormObj[] )

    expectedResult.call.forEach((input) => {
      expect(createPayorPlanPromise).toHaveBeenCalledWith(input)
    })

    expect(createPayorPlanPromise).toHaveBeenCalledTimes(expectedResult.call.length)

  })

})
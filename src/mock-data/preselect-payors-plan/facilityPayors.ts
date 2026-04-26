
export const facilityPayors = {
  "clientFacilityId": 110343,
  "facilityName": "SMG ",
  "facilityLevelsOfCare": [],
  "facilityPayors": [
    {
      "facilityPayorId": 1,
      "clientFacilityId": 110343,
      "cfgPayorId": 1,
      "facilityPayorCode": null,
      "facilityPayorName": null,
      "inNetwork": true,
      "facilityPayorPlans": [
        {
          "facilityPayorPlanId": 1,
          "facilityPayorId": 1,
          "clientFacilityId": 110343,
          "cfgPayorPlanId": 1,
          "facilityPayorPlanCode": null,
          "facilityPayorPlanName": null,
          "facilityPayorLocRateLos": [
            {
              "facilityPayorLocRateLosId": 5930,
              "facilityLevelOfCareId": 5352,
              "facilityPayorPlanId": 1,
              "effectiveDate": "2023-01-01",
              "pdrRate": 0.03,
              "losDays": null,
              "entryType": "payer",
              "isCovered": false
            }
          ]
        }
      ]
    },
    {
      "facilityPayorId": 2,
      "clientFacilityId": 110343,
      "cfgPayorId": 2,
      "facilityPayorCode": null,
      "facilityPayorName": null,
      "inNetwork": false,
      "facilityPayorPlans": [
        {
          "facilityPayorPlanId": 3,
          "facilityPayorId": 2,
          "clientFacilityId": 110343,
          "cfgPayorPlanId": 3,
          "facilityPayorPlanCode": null,
          "facilityPayorPlanName": "Absolute Total Care - Medicaid MCO",
          "facilityPayorLocRateLos": []
        },
        {
          "facilityPayorPlanId": 4,
          "facilityPayorId": 2,
          "clientFacilityId": 110343,
          "cfgPayorPlanId": 4,
          "facilityPayorPlanCode": null,
          "facilityPayorPlanName": "Absolute Total Care - DUAL_SNP",
          "facilityPayorLocRateLos": [
            {
              "facilityPayorLocRateLosId": 13,
              "facilityLevelOfCareId": 3,
              "facilityPayorPlanId": 4,
              "effectiveDate": "2023-01-01",
              "pdrRate": 500,
              "losDays": 30,
              "entryType": "payer",
              "isCovered": true
            }
          ]
        },
      ]
    },
  ]
}

export const oneFacilityPayor = {
  "clientFacilityId": 110343,
  "facilityName": "SMG ",
  "facilityLevelsOfCare": [],
  "facilityPayors": [
    {
      "facilityPayorId": 1,
      "clientFacilityId": 110343,
      "cfgPayorId": 1,
      "facilityPayorCode": null,
      "facilityPayorName": null,
      "inNetwork": true,
      "facilityPayorPlans": [
        {
          "facilityPayorPlanId": 1,
          "facilityPayorId": 1,
          "clientFacilityId": 110343,
          "cfgPayorPlanId": 1,
          "facilityPayorPlanCode": null,
          "facilityPayorPlanName": null,
          "facilityPayorLocRateLos": [
            {
              "facilityPayorLocRateLosId": 5930,
              "facilityLevelOfCareId": 5352,
              "facilityPayorPlanId": 1,
              "effectiveDate": "2023-01-01",
              "pdrRate": 0.03,
              "losDays": null,
              "entryType": "payer",
              "isCovered": false
            }
          ]
        }
      ]
    },
  ]
}
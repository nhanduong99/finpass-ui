export const clientData = [
  {
    clientId: 99, // developer is set to log in as a client owner of 99
    clientName: 'Test client 1',
    clientDashboard: {
      downPayments: '28405688',
      transactions: '6000',
      facilityName: 'One Recovery Center, Inc.',
      converted: '6',
      fullPayments: '4',
      paidOff: '2',
      showCompleteSetupButton: true
    },
    facilityData: [
      {
        facilities: [
          {
            userFacilityScopeId: 123456,
            facilityId: 1234567890,
            facilityName: "Test Facility 1",
            payoutFreq: "daily",
            payOutDay: 2,
            addressId: 12424,
            facilityType: "Test Type",
            taxId: "123-245-2448",
            taxIdLast4: "2448",
            externalAccount: {
              externalAccountId: "12567",
              workflowId: 11346,
              workflowStatusId: 123456732,
              workflowSubStatusId: 159694,
            },
          },
        ],
        associatedFacilities: ["West Chester", "Media", "King of Prussia"],
        downPayments: '1000',
        transactions: '850',
        converted: '6',
        fullPayments: '4',
        paidOff: '2'
      },
      {
        facilities: [
          {
            userFacilityScopeId: 123456,
            facilityId: 1234567890,
            facilityName: "Test Facility 1",
            payoutFreq: "daily",
            payOutDay: 2,
            addressId: 12424,
            facilityType: "Test Type",
            taxId: "123-245-2448",
            taxIdLast4: "2448",
            externalAccount: {
              externalAccountId: "", // this is not valued so that we can toggle the 'extra details' portion of the facility card
              workflowId: 11346,
              workflowStatusId: 123456732,
              workflowSubStatusId: 159694,
            },
          }
        ],
        associatedFacilities: ["Malvern"],
      }
    ],
  }
]
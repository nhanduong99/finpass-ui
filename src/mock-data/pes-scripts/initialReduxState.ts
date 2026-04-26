import {
  initialState,
} from '../../implementation-specialist/state/pes-script/implementation-pesscript-slice';

export const fullState = {
  implementationContext: {
    implementationSpecialistClient: {
      client: {
        clientId: 100991,
        clientBusRules: {},
      },
      currentClientEntityDetails: {
        clientId: 100991,
      },
      allClientsWithFacillities: [
        {
          'clientId': 101008,
          'clientName': 'Green, Terry and Schiller Api',
          'websiteUrl': 'www.finpay.net',
          'isActive': true,
          'workflowId': 1,
          'responsiblePartyTypeId': null,
          'clientBusinessRuleId': null,
          'primaryContactId': 102592,
          'supportEmail': 'qa+wellness@finpay.net',
          'isMultiFacility': false,
          'clientContactUserName': null,
          'implSpecialistUserName': 'venkata.kandula@excellarate.com',
          'workflowName': 'Client On-boarding',
          'paymentProgramVersion': null,
          'finadvisorTakePayment': true,
          'parentEntity': {'parentEntityId': 862, 'entityName': null},
          'workflowStatus': {
            'workflowStatusId': 2,
            'workflowId': 1,
            'statusName': 'Active',
            'processOrder': 2,
            'priority': 1,
          },
          'workflowSubStatus': {
            'workflowSubStatusId': 4,
            'workflowId': 1,
            'subStatusName': 'Account Active',
            'processOrder': 4,
            'priority': 1,
          },
          'clientFacilities': [
            {
              'facilityId': 100991,
              'facilityName': 'Facility Balistreri and Sons Api',
            }],
          'clientCrm': [],
        },
        {
          'clientBusinessRuleId': null,
          'clientContactUserName': null,
          'clientCrm': [],
          'clientFacilities': [
            {
              'facilityId': 100983,
              'facilityName': 'Facility Zieme, Lehner and Nader Api',
            },
          ],
          'clientId': 100991,
          'clientName': 'Mann, Lang and Mann Api',
          'finadvisorTakePayment': true,
          'implSpecialistUserName': 'venkata.kandula@excellarate.com',
          'isActive': true,
          'isMultiFacility': false,
          'parentEntity': {
            'entityName': null,
            'parentEntityId': 839,
          },
          'paymentProgramVersion': null,
          'primaryContactId': 102592,
          'responsiblePartyTypeId': null,
          'supportEmail': 'qa+wellness@finpay.net',
          'websiteUrl': 'www.finpay.net',
          'workflowId': 1,
          'workflowName': 'Client On-boarding',
          'workflowStatus': {
            'priority': 1,
            'processOrder': 2,
            'statusName': 'Active',
            'workflowId': 1,
            'workflowStatusId': 2,
          },
          'workflowSubStatus': {
            'priority': 1,
            'processOrder': 4,
            'subStatusName': 'Account Active',
            'workflowId': 1,
            'workflowSubStatusId': 4,
          },
        },
      ],

    },
    implementationFacility: {
      errorMessage: '',
    },
  },
  pesScriptContext: {
    implementationPesScript: initialState,
  },
  userContext: {
    userProfile: {
      userRole: {
        roleName: 'Finpay Super User',
        userRolePages: [
          {
            'userRolePageId': 6,
            'isReadOnly': false,
            'isEnabled': true,
            'sysRolePage': {
              'sysRolePageId': 6,
              'rolePageName': 'Clients',
              'rolePageType': 'Navigate',
              'rolePageRoute': '/clients',
              'sortOrder': 6,
              'sysRolePageAction': null,
            },
            'userRolePageActions': [
              {
                'userPageActionId': 38330,
                'userRolePageId': 6,
                'isEnabled': true,
                'sysRolePageAction': {
                  'sysRolePageActionId': 5,
                  'actionName': 'Add New Client',
                  'sortOrder': 1,
                },
              },
              {
                'userPageActionId': 38331,
                'userRolePageId': 6,
                'isEnabled': true,
                'sysRolePageAction': {
                  'sysRolePageActionId': 6,
                  'actionName': 'Add Notes',
                  'sortOrder': 1,
                },
              },
              {
                'userPageActionId': 38335,
                'userRolePageId': 6,
                'isEnabled': true,
                'sysRolePageAction': {
                  'sysRolePageActionId': 27,
                  'actionName': 'Client Portal Admissions Advisor Settings',
                  'sortOrder': 1,
                },
              },
              {
                'userPageActionId': 38332,
                'userRolePageId': 6,
                'isEnabled': true,
                'sysRolePageAction': {
                  'sysRolePageActionId': 7,
                  'actionName': 'Change Primary Contact',
                  'sortOrder': 2,
                },
              },
              {
                'userPageActionId': 38333,
                'userRolePageId': 6,
                'isEnabled': true,
                'sysRolePageAction': {
                  'sysRolePageActionId': 8,
                  'actionName': 'Add New Facility',
                  'sortOrder': 3,
                },
              },
              {
                'userPageActionId': 38334,
                'userRolePageId': 6,
                'isEnabled': true,
                'sysRolePageAction': {
                  'sysRolePageActionId': 9,
                  'actionName': 'Add New Rule',
                  'sortOrder': 4,
                },
              },
              {
                'userPageActionId': 38336,
                'userRolePageId': 6,
                'isEnabled': true,
                'sysRolePageAction': {
                  'sysRolePageActionId': 66,
                  'actionName': 'CRM Configuration',
                  'sortOrder': 5,
                },
              }],
          },
         ],
      },
    },

  },

};
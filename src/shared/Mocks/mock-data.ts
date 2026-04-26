import { clientData } from "./mock-client";
import { rulesEngineData } from "./mock-rules-engine";
import { usersData } from "./mock-user";
import { userRolesMockData } from "./mock-user-roles";
import { logsData } from "./logsData";
import { reportsData } from "./reportsData";

const mockData = {
  users: usersData,
  clientOnboarding: clientData,
  rulesEngine: rulesEngineData,
  logs:logsData,
  reports:reportsData,
  userInfo: [
    {
      userId: 12345,
      email: "fptestuser2021@gmail.com",
      firstName: "Adam",
      lastName: "Jones",
      fullName: "Adam Jones",
      phoneNumber: "555-555-5555",
      isActive: true,
      domainAccess: "FinPay",
      hasFacilityLvlAccess: false,
      userRole: {
        roleId: 1,
        roleName: "Admin",
      },
      clients: [
        {
          clientId: 1,
          clientName: "Client #1",
          allowedFacilities: [
            {
              facilityId: 1,
              facilityName: "Facility 1",
            },
            {
              facilityId: 2,
              facilityName: "Facility 2",
            },
          ],
        },
      ],
    },
    {
      userId: 23456,
      email: "abigail@e-mail.com",
      firstName: "Abigail",
      lastName: "Anderson",
      fullName: "Abigail Anderson",
      phoneNumber: "233-456-3344",
      isActive: false,
      domainAccess: "FinPay",
      hasFacilityLvlAccess: false,
      userRole: {
        roleId: 2,
        roleName: "Payment Specialist",
      },
      clients: [
        {
          clientId: 1,
          clientName: "Client #1",
          allowedFacilities: [
            {
              facilityId: 1,
              facilityName: "Facility 1",
            },
            {
              facilityId: 2,
              facilityName: "Facility 2",
            },
          ],
        },
        {
          clientId: 2,
          clientName: "Client #2",
          allowedFacilities: [
            {
              facilityId: 1,
              facilityName: "Facility 1",
            },
            {
              facilityId: 3,
              facilityName: "Facility 3",
            },
          ],
        },
      ],
    },
    {
      userId: 34567,
      email: "jessica@e-mail.com",
      firstName: "Jessica",
      lastName: "Black",
      fullName: "Jessica Black",
      phoneNumber: "332-445-6632",
      isActive: true,
      domainAccess: "FinPay",
      hasFacilityLvlAccess: false,
      userRole: {
        roleId: 1,
        roleName: "Super User",
      },
      clients: [
        {
          clientId: 3,
          clientName: "Client #3",
          allowedFacilities: [
            {
              facilityId: 1,
              facilityName: "Facility 1",
            },
            {
              facilityId: 6,
              facilityName: "Facility 6",
            },
          ],
        },
      ],
    },
    {
      userId: 45678,
      email: "kyle@e-mail.com",
      firstName: "Kyle",
      lastName: "Donovan",
      fullName: "Kyle Donovan",
      phoneNumber: "234-554-5567",
      isActive: true,
      domainAccess: "FinPay",
      hasFacilityLvlAccess: false,
      userRole: {
        roleId: 1,
        roleName: "Admin",
      },
      clients: [
        {
          clientId: 2,
          clientName: "Client #2",
          allowedFacilities: [
            {
              facilityId: 1,
              facilityName: "Facility 1",
            },
            {
              facilityId: 3,
              facilityName: "Facility 3",
            },
          ],
        },
        {
          clientId: 4,
          clientName: "Client #4",
          allowedFacilities: [
            {
              facilityId: 2,
              facilityName: "Facility 2",
            },
            {
              facilityId: 3,
              facilityName: "Facility 3",
            },
          ],
        },
      ],
    },
    {
      userId: 56789,
      email: "jim@e-mail.com",
      firstName: "jim",
      lastName: "Buckley",
      fullName: "Jim Buckley",
      phoneNumber: "123-345-3456",
      isActive: true,
      domainAccess: "FinPay",
      hasFacilityLvlAccess: false,
      userRole: {
        roleId: 1,
        roleName: "Admin",
      },
      clients: [
        {
          clientId: 5,
          clientName: "Client #5",
          allowedFacilities: [
            {
              facilityId: 1,
              facilityName: "Facility 1",
            },
            {
              facilityId: 2,
              facilityName: "Facility 2",
            },
          ],
        },
        {
          clientId: 2,
          clientName: "Client #2",
          allowedFacilities: [
            {
              facilityId: 1,
              facilityName: "Facility 1",
            },
            {
              facilityId: 3,
              facilityName: "Facility 3",
            },
          ],
        },
        {
          clientId: 333,
          clientName: "Client 333",
          allowedFacilities: [
            {
              facilityId: 1,
              facilityName: "Facility 1",
            },
            {
              facilityId: 6,
              facilityName: "Facility 6",
            },
          ],
        },
        {
          clientId: 777,
          clientName: "Client 777",
          allowedFacilities: [
            {
              facilityId: 5,
              facilityName: "Facility 5",
            },
            {
              facilityId: 6,
              facilityName: "Facility 6",
            },
          ],
        },
      ],
    },
  ],
  clients: [
    {
      clientId: 1,
      clientName: "Client #1",
      allowedFacilities: [],
    },
    {
      clientId: 2,
      clientName: "Client #2",
      allowedFacilities: [],
    },
    {
      clientId: 3,
      clientName: "Client #3",
      allowedFacilities: [],
    },
    {
      clientId: 4,
      clientName: "Client #4",
      allowedFacilities: [],
    },
    {
      clientId: 5,
      clientName: "Client #5",
      allowedFacilities: [],
    },
    {
      clientId: 6,
      clientName: "Client #6",
      allowedFacilities: [],
    },
    {
      clientId: 7,
      clientName: "Client #7",
      allowedFacilities: [],
    },
    {
      clientId: 8,
      clientName: "Client #8",
      allowedFacilities: [],
    },
  ],
  roles: [
    {
      userRoleId: 1,
      roleName: "Admin",
      roleDesc: "Admin description...",
      isActive: true,
      userSysRoles: [],
    },
    {
      userRoleId: 2,
      roleName: "Payment Specialist",
      roleDesc: "Payment Specialist description",
      isActive: true,
      userSysRoles: [],
    },
    {
      userRoleId: 1,
      roleName: "Super User",
      roleEesc: "Super User description",
      isActive: true,
      userSysRoles: [],
    },
  ],
  Patients: [
    {
      id: 1,
      name: "Julee Fridley",
      email: "julee.fridley@finpay.com",
      phone: "530 513-7872",
    },
    {
      id: 2,
      name: "Broderick Corella",
      email: "broderick.corella@finpay.com",
      phone: "(738) 288-4576",
    },
  ],
  sysRolePages: [
    {
      sysRolePageId: 1,
      rolePageName: "Roles",
      rolePageRoute: "/admin/roles",
      sortOrder: 1,
      sysRolePageAction: [
        {
          sysRolePageActionId: 1,
          actionName: "Add New Role",
          sortOrder: 1,
        },
      ],
    },
    {
      sysRolePageId: 2,
      rolePageName: "Configuration",
      rolePageRoute: "/admin/configuration",
      sortOrder: 2,
      sysRolePageAction: [
        {
          sysRolePageActionId: 2,
          actionName: "Add New Rule",
          sortOrder: 1,
        },
        {
          sysRolePageActionId: 3,
          actionName: "Add New Formula",
          sortOrder: 2,
        },
      ],
    },
    {
      sysRolePageId: 3,
      rolePageName: "Users",
      rolePageRoute: "/admin/users",
      sortOrder: 3,
      sysRolePageAction: [
        {
          sysRolePageActionId: 4,
          actionName: "Add New User",
          sortOrder: 1,
        },
      ],
    },
    {
      sysRolePageId: 4,
      rolePageName: "Logs",
      rolePageRoute: "/admin/logs",
      sortOrder: 4,
      sysRolePageAction: [],
    },
    {
      sysRolePageId: 5,
      rolePageName: "Operations",
      rolePageRoute: "/admin/operations",
      sortOrder: 5,
      sysRolePageAction: [],
    },
    {
      sysRolePageId: 6,
      rolePageName: "Clients",
      rolePageRoute: "/clients",
      sortOrder: 6,
      sysRolePageAction: [
        {
          sysRolePageActionId: 5,
          actionName: "Add New Client",
          sortOrder: 1,
        },
        {
          sysRolePageActionId: 6,
          actionName: "Add Notes",
          sortOrder: 2,
        },
        {
          sysRolePageActionId: 7,
          actionName: "Change Primary Contact",
          sortOrder: 3,
        },
        {
          sysRolePageActionId: 8,
          actionName: "Add New Facility",
          sortOrder: 4,
        },
        {
          sysRolePageActionId: 9,
          actionName: "Add New Rule",
          sortOrder: 5,
        },
      ],
    },
    {
      sysRolePageId: 7,
      rolePageName: "Patient Records",
      rolePageRoute: "/specialist",
      sortOrder: 7,
      sysRolePageAction: [
        {
          sysRolePageActionId: 10,
          actionName: "Add New Account",
          sortOrder: 1,
        },
        {
          sysRolePageActionId: 11,
          actionName: "Add Notes",
          sortOrder: 2,
        },
        {
          sysRolePageActionId: 12,
          actionName: "Take Payment",
          sortOrder: 3,
        },
        {
          sysRolePageActionId: 13,
          actionName: "Send Ledger",
          sortOrder: 4,
        },
        {
          sysRolePageActionId: 14,
          actionName: "Change Status",
          sortOrder: 5,
        },
        {
          sysRolePageActionId: 15,
          actionName: "Convert Account",
          sortOrder: 6,
        },
        {
          sysRolePageActionId: 16,
          actionName: "Add Instance of Care",
          sortOrder: 7,
        },
        {
          sysRolePageActionId: 17,
          actionName: "Apply Payment Program",
          sortOrder: 8,
        },
        {
          sysRolePageActionId: 18,
          actionName: "Adjust Account Balance",
          sortOrder: 9,
        },
        {
          sysRolePageActionId: 19,
          actionName: "Issue Refund",
          sortOrder: 10,
        },
      ],
    },
  ],
  userRoles: userRolesMockData,
  userRolesOld: [
    [
      {
        userRoleId: 1,
        roleName: "Billing Specialist",
        roleDesc: "Custom Billing Specialist",
        isActive: true,
        userSysRoles: [
          {
            userSysRoleId: 1,
            sysRole: {
              sysRoleId: 3,
              sysRoleName: "Specialist",
              sysRoleScope: "Internal",
              sysRoleDesc:
                "Best for people who regularly need to manage patient or client data",
              sortOrder: 3,
            },
            userRolePages: [
              {
                userRolePageId: 1,
                sysRolePage: {
                  sysRolePageId: 12,
                  rolePageName: "Account Holder's Details",
                  rolePageType: "Account Access",
                  rolePageRoute: "/user/account/details",
                  sortOrder: 1,
                },
                userRolePageActions: [
                  {
                    userPageActionId: 1,
                    sysRolePageAction: {
                      sysRolePageActionId: 21,
                      actionName: "Add New User",
                      sortOrder: 1,
                    },
                    isEnabled: true,
                  },
                  {
                    userPageActionId: 2,
                    sysRolePageAction: {
                      sysRolePageActionId: 22,
                      actionName: "Add Notes",
                      sortOrder: 2,
                    },
                    isEnabled: true,
                  },
                  {
                    userPageActionId: 3,
                    sysRolePageAction: {
                      sysRolePageActionId: 23,
                      actionName: "Take Payment",
                      sortOrder: 3,
                    },
                    isEnabled: false,
                  },
                ],
                isReadOnly: false,
                isEnabled: true,
              },
            ],
            isEnabled: true,
          },
        ],
      },
      {
        userRoleId: 2,
        roleName: "Financial Analyst",
        roleDesc: "Custom FinPay Analyst",
        isActive: true,
        userSysRoles: [
          {
            userSysRoleId: 10,
            sysRole: {
              sysRoleId: 2,
              sysRoleName: "Analyst",
              sysRoleScope: "Internal",
              sysRoleDesc:
                "Best for people who need full access to Finpay and update some data ",
              sortOrder: 2,
            },
            userRolePages: [
              {
                userRolePageId: 10,
                sysRolePage: {
                  sysRolePageId: 5,
                  rolePageName: "Account Management Dashboard",
                  rolePageType: "Dashboards",
                  rolePageRoute: "/user/account/dashboard",
                  sortOrder: 1,
                },
                userRolePageActions: [],
                isReadOnly: false,
                isEnabled: true,
              },
              {
                userRolePageId: 11,
                sysRolePage: {
                  sysRolePageId: 6,
                  rolePageName: "Client On-boarding Dashboard",
                  rolePageType: "Dashboards",
                  rolePageRoute: "/user/implementation/dashboard",
                  sortOrder: 2,
                },
                userRolePageActions: [],
                isReadOnly: false,
                isEnabled: true,
              },
              {
                userRolePageId: 12,
                sysRolePage: {
                  sysRolePageId: 12,
                  rolePageName: "Account Holder's Details",
                  rolePageType: "Account Access",
                  rolePageRoute: "/user/account/details",
                  sortOrder: 1,
                },
                userRolePageActions: [
                  {
                    userPageActionId: 10,
                    sysRolePageAction: {
                      sysRolePageActionId: 21,
                      actionName: "Add New User",
                      sortOrder: 1,
                    },
                    isEnabled: true,
                  },
                  {
                    userPageActionId: 11,
                    sysRolePageAction: {
                      sysRolePageActionId: 17,
                      actionName: "Add Instance of Care",
                      sortOrder: 7,
                    },
                    isEnabled: true,
                  },
                  {
                    userPageActionId: 12,
                    sysRolePageAction: {
                      sysRolePageActionId: 20,
                      actionName: "Issue Refund",
                      sortOrder: 10,
                    },
                    isEnabled: false,
                  },
                ],
                isReadOnly: false,
                isEnabled: true,
              },
            ],
            isEnabled: true,
          },
        ],
      },
      {
        userRoleId: 3,
        roleName: "Dashboard Only",
        roleDesc: "Custom Client Role",
        isActive: true,
        userSysRoles: [
          {
            userSysRoleId: 10,
            sysRole: {
              sysRoleId: 2,
              sysRoleName: "Analyst",
              sysRoleScope: "Internal",
              sysRoleDesc:
                "Best for people who need full access to Finpay and update some data ",
              sortOrder: 2,
            },
            userRolePages: [
              {
                userRolePageId: 10,
                sysRolePage: {
                  sysRolePageId: 5,
                  rolePageName: "Account Management Dashboard",
                  rolePageType: "Dashboards",
                  rolePageRoute: "/user/account/dashboard",
                  sortOrder: 1,
                },
                userRolePageActions: [],
                isReadOnly: false,
                isEnabled: true,
              },
              {
                userRolePageId: 11,
                sysRolePage: {
                  sysRolePageId: 6,
                  rolePageName: "Client On-boarding Dashboard",
                  rolePageType: "Dashboards",
                  rolePageRoute: "/user/implementation/dashboard",
                  sortOrder: 2,
                },
                userRolePageActions: [],
                isReadOnly: false,
                isEnabled: true,
              },
              {
                userRolePageId: 12,
                sysRolePage: {
                  sysRolePageId: 12,
                  rolePageName: "Account Holder's Details",
                  rolePageType: "Account Access",
                  rolePageRoute: "/user/account/details",
                  sortOrder: 1,
                },
                userRolePageActions: [
                  {
                    userPageActionId: 10,
                    sysRolePageAction: {
                      sysRolePageActionId: 21,
                      actionName: "Add New User",
                      sortOrder: 1,
                    },
                    isEnabled: false,
                  },
                  {
                    userPageActionId: 11,
                    sysRolePageAction: {
                      sysRolePageActionId: 17,
                      actionName: "Add Instance of Care",
                      sortOrder: 7,
                    },
                    isEnabled: false,
                  },
                  {
                    userPageActionId: 12,
                    sysRolePageAction: {
                      sysRolePageActionId: 20,
                      actionName: "Issue Refund",
                      sortOrder: 10,
                    },
                    isEnabled: false,
                  },
                ],
                isReadOnly: true,
                isEnabled: false,
              },
            ],
            isEnabled: true,
          },
        ],
      },
    ],
  ],
  rules: [
    {
      ruleId: 12345,
      clientId: 12345,
      facilityId: 12345,
      ruleName: "Rule 1",
      timingRisk: { timingRiskId: 1, timingRiskName: "In Network" },
      payorRisk: { payorRiskId: 1, payorRiskName: "Precare" },
      ruleCriteria: [
        {
          ruleCriteriaId: 1234,
          param: {
            paramId: 1,
            paramName: "PFR",
            paramPropertyName: "pfrAmt",
            paramDataType: "Number",
            compareBy: "= &ne; &le; &ge;",
            isList: false,
          },
          comparator: "=",
          paramValue: "10000",
          sortOrder: 1,
        },
        {
          ruleCriteriaId: 2345,
          param: {
            paramId: 1,
            paramName: "PFR",
            paramPropertyName: "pfrAmt",
            paramDataType: "Number",
            compareBy: "= &ne; &le; &ge;",
            isList: false,
          },
          comparator: "<=",
          paramValue: "20000",
          sortOrder: 1,
        },
      ],
      minDownPmt: 20,
      minDownPmtType: "%",
      optimalDownPmt: "40",
      optimalDownPmtType: "%",
      availableTerms: "1,3,6,9,12",
      optimalTerm: "6",
      sortOrder: 2,
    },
    {
      ruleId: 23456,
      clientId: 23456,
      facilityId: 23456,
      ruleName: "Rule 2",
      timingRisk: { timingRiskId: 1, timingRiskName: "In Network" },
      payorRisk: { payorRiskId: 1, payorRiskName: "Precare" },
      ruleCriteria: [
        {
          ruleCriteriaId: 1234,
          param: {
            paramId: 1,
            paramName: "PFR",
            paramPropertyName: "pfrAmt",
            paramDataType: "Number",
            compareBy: "= &ne; &le; &ge;",
            isList: false,
          },
          comparator: "=",
          paramValue: "10000",
          sortOrder: 1,
        },
      ],
      minDownPmt: 30,
      minDownPmtType: "%",
      optimalDownPmt: "40",
      optimalDownPmtType: "%",
      availableTerms: "1,3,6,9",
      optimalTerm: "12",
      sortOrder: 1,
    },
    {
      ruleId: 55555,
      clientId: 55555,
      facilityId: 55555,
      ruleName: "Rule 2",
      timingRisk: { timingRiskId: 1, timingRiskName: "In Network" },
      payorRisk: { payorRiskId: 1, payorRiskName: "Precare" },
      ruleCriteria: [
        {
          ruleCriteriaId: 1234,
          param: {
            paramId: 1,
            paramName: "PFR",
            paramPropertyName: "pfrAmt",
            paramDataType: "Number",
            compareBy: "= &ne; &le; &ge;",
            isList: false,
          },
          comparator: "=",
          paramValue: "20000",
          sortOrder: 1,
        },
      ],
      minDownPmt: 30,
      minDownPmtType: "%",
      optimalDownPmt: "40",
      optimalDownPmtType: "%",
      availableTerms: "1,3,6,9",
      optimalTerm: "12",
      sortOrder: 3,
    },
    {
      ruleId: 34567,
      clientId: 34567,
      facilityId: 34567,
      ruleName: "Rule 3",
      timingRisk: { timingRiskId: 1, timingRiskName: "In Network" },
      payorRisk: { payorRiskId: 2, payorRiskName: "In Service" },
      ruleCriteria: [
        {
          ruleCriteriaId: 1234,
          param: {
            paramId: 1,
            paramName: "PFR",
            paramPropertyName: "pfrAmt",
            paramDataType: "Number",
            compareBy: "= &ne; &le; &ge;",
            isList: false,
          },
          comparator: "=",
          paramValue: "10000",
          sortOrder: 1,
        },
      ],
      minDownPmt: 10,
      minDownPmtType: "%",
      optimalDownPmt: "40",
      optimalDownPmtType: "%",
      availableTerms: "1,3,6,9",
      optimalTerm: "12",
      sortOrder: 1,
    },
    {
      ruleId: 45678,
      clientId: 45678,
      facilityId: 45678,
      ruleName: "Rule 4",
      timingRisk: { timingRiskId: 1, timingRiskName: "In Network" },
      payorRisk: { payorRiskId: 3, payorRiskName: "Discharged" },
      ruleCriteria: [
        {
          ruleCriteriaId: 1234,
          param: {
            paramId: 1,
            paramName: "PFR",
            paramPropertyName: "pfrAmt",
            paramDataType: "Number",
            compareBy: "= &ne; &le; &ge;",
            isList: false,
          },
          comparator: "<=",
          paramValue: "5000",
          sortOrder: 1,
        },
      ],
      minDownPmt: 20,
      minDownPmtType: "%",
      optimalDownPmt: "40",
      optimalDownPmtType: "%",
      availableTerms: "1,3,6,9",
      optimalTerm: "6",
      sortOrder: 1,
    },
  ],
  formulas: [
    {
      paramId: 1,
      paramName: "PFR",
      paramDataType: "Integer",
      compareBy: "= &ne; &lt; &gt; &le; &ge;",
      isList: false,
    },
  ],
};

export default mockData;

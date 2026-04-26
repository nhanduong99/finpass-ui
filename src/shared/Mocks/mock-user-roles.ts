// Temporary for developer user --- fptestuser2021@gmail.com --- 
// When logging in as the dev user this sub navigation 
// will override what is return from the API
export const localDevRoleNav = {
  subNav: [
    {
      "key": 1,
      "displayValue": "Roles",
      "route": "/admin/roles"
    },
    {
      "key": 2,
      "displayValue": "Configuration",
      "route": "/admin/configuration"
    },
    {
      "key": 3,
      "displayValue": "Users",
      "route": "/admin/users"
    },
    {
      "key": 4,
      "displayValue": "Logs",
      "route": "/admin/logs"
    },
    {
      "key": 5,
      "displayValue": "Operations",
      "route": "/admin/operations"
    },
    {
      "key": 6,
      "displayValue": "Clients",
      "route": "/clients"
    },
    {
      "key": 7,
      "displayValue": "Patient Records",
      "route": "/specialist"
    }
  ]
}

export const localPatientRoleNav = {
  subNav: [
    {
      "key": 1,
      "displayValue": " Active Programs",
      "route": "/patient/dashboard/active"
    },
    {
      "key": 2,
      "displayValue": "Completed Programs",
      "route": "/patient/dashboard/completed"
    }   ,
    {
      "key": 3,
      "displayValue": "Canceled Programs",
      "route": "/patient/dashboard/canceled"
    } 
  ]
}

export const userRolesMockData = [
    {
        userRoleId: 1,
        roleName: "Super User",
        roleDesc: "Quisque ornare ante sed rhoncus scelerisque. Aenean..",
        roleType: "S",
        userRolePages: [
          {
            userRolePageId: 1,
            sysRolePage: {
              sysRolePageId: 1,
              rolePageName: "Roles",
              rolePageRoute: "/admin/roles",
              sortOrder: 1,
              sysRolePageAction: [
                {
                  sysRolePageActionId: 1,
                  actionName: "Add New Role",
                  sortOrder: 1
                }
              ]
            },
            userRolePageActions: [
              {
                userPageActionId: 1,
                sysRolePageAction: {
                  sysRolePageActionId: 1,
                  actionName: "Add New Role",
                  sortOrder: 1
                },
                isEnabled: true
              }
            ],
            isReadOnly: false,
            isEnabled: true
          },
          {
            userRolePageId: 2,
            sysRolePage: {
              sysRolePageId: 2,
              rolePageName: "Configuration",
              rolePageRoute: "/admin/configuration",
              sortOrder: 1,
              sysRolePageAction: [
                {
                  sysRolePageActionId: 2,
                  actionName: "Add New Rule",
                  sortOrder: 1
                },
                {
                  sysRolePageActionId: 3,
                  actionName: "Add New Formula",
                  sortOrder: 2
                }
              ]
            },
            userRolePageActions: [
              {
                userPageActionId: 2,
                sysRolePageAction: {
                  sysRolePageActionId: 2,
                  actionName: "Add New Rule",
                  sortOrder: 1
                },
                isEnabled: true
              },
              {
                userPageActionId: 3,
                sysRolePageAction: {
                  sysRolePageActionId: 3,
                  actionName: "Add New Formula",
                  sortOrder: 2
                },
                isEnabled: true
              }
            ],
            isReadOnly: false,
            isEnabled: true
          },
          {
            userRolePageId: 3,
            sysRolePage: {
              sysRolePageId: 3,
              rolePageName: "Users",
              rolePageRoute: "/admin/users",
              sortOrder: 3,
              sysRolePageAction: [
                {
                  sysRolePageActionId: 4,
                  actionName: "Add New User",
                  sortOrder: 1
                }
              ]
            },
            userRolePageActions: [
              {
                userPageActionId: 3,
                sysRolePageAction: {
                  sysRolePageActionId: 4,
                  actionName: "Add New User",
                  sortOrder: 1
                },
                isEnabled: true
              }
            ],
            isReadOnly: false,
            isEnabled: true
          },
          {
            userRolePageId: 4,
            sysRolePage: {
              sysRolePageId: 4,
              rolePageName: "Logs",
              rolePageRoute: "/admin/logs",
              sortOrder: 4,
              sysRolePageAction: []
            },
            userRolePageActions: [],
            isReadOnly: false,
            isEnabled: true
          },
          {
            userRolePageId: 5,
            sysRolePage: {
              sysRolePageId: 5,
              rolePageName: "Operations",
              rolePageRoute: "/admin/operations",
              sortOrder: 5,
              sysRolePageAction: []
            },
            userRolePageActions: [],
            isReadOnly: false,
            isEnabled: true
          },
          {
            userRolePageId: 6,
            sysRolePage: {
              sysRolePageId: 6,
              rolePageName: "Clients",
              rolePageRoute: "/clients",
              sortOrder: 1,
              sysRolePageAction: [
                {
                  sysRolePageActionId: 5,
                  actionName: "Add New Client",
                  sortOrder: 1
                },
                {
                  sysRolePageActionId: 6,
                  actionName: "Add Notes",
                  sortOrder: 2
                },
                {
                  sysRolePageActionId: 7,
                  actionName: "Change Primary Contact",
                  sortOrder: 3
                },
                {
                  sysRolePageActionId: 8,
                  actionName: "Add New Facility",
                  sortOrder: 4
                },
                {
                  sysRolePageActionId: 9,
                  actionName: "Add New Rule",
                  sortOrder: 5
                }
              ]
            },
            userRolePageActions: [
              {
                userPageActionId: 4,
                sysRolePageAction: {
                  sysRolePageActionId: 5,
                  actionName: "Add New Client",
                  sortOrder: 1
                },
                isEnabled: true
              },
              {
                userPageActionId: 5,
                sysRolePageAction: {
                  sysRolePageActionId: 6,
                  actionName: "Add Notes",
                  sortOrder: 2
                },
                isEnabled: true
              },
              {
                userPageActionId: 6,
                sysRolePageAction: {
                  sysRolePageActionId: 7,
                  actionName: "Change Primary Contact",
                  sortOrder: 3
                },
                isEnabled: true
              },
              {
                userPageActionId: 7,
                sysRolePageAction: {
                  sysRolePageActionId: 8,
                  actionName: "Add New Facility",
                  sortOrder: 4
                },
                isEnabled: true
              },
              {
                userPageActionId: 8,
                sysRolePageAction: {
                  sysRolePageActionId: 9,
                  actionName: "Add New Rule",
                  sortOrder: 5
                },
                isEnabled: true
              }
            ],
            isReadOnly: false,
            isEnabled: true
          },
          {
            userRolePageId: 7,
            sysRolePage: {
              sysRolePageId: 7,
              rolePageName: "Patient Records",
              rolePageRoute: "/patient",
              sortOrder: 7,
              sysRolePageAction: [
                {
                  sysRolePageActionId: 10,
                  actionName: "Add New Patient",
                  sortOrder: 1
                },
                {
                  sysRolePageActionId: 11,
                  actionName: "Add Notes",
                  sortOrder: 2
                },
                {
                  sysRolePageActionId: 12,
                  actionName: "Take Payment",
                  sortOrder: 3
                },
                {
                  sysRolePageActionId: 13,
                  actionName: "Send Ledger",
                  sortOrder: 4
                },
                {
                  sysRolePageActionId: 14,
                  actionName: "Change Status",
                  sortOrder: 5
                },
                {
                  sysRolePageActionId: 15,
                  actionName: "Convert Account",
                  sortOrder: 6
                },
                {
                  sysRolePageActionId: 16,
                  actionName: "Add Instance of Care",
                  sortOrder: 7
                },
                {
                  sysRolePageActionId: 17,
                  actionName: "Apply Payment Program",
                  sortOrder: 8
                },
                {
                  sysRolePageActionId: 18,
                  actionName: "Adjust Account Balance",
                  sortOrder: 9
                },
                {
                  sysRolePageActionId: 19,
                  actionName: "Issue Refund",
                  sortOrder: 10
                }
              ]
            },
            userRolePageActions: [
              {
                userPageActionId: 9,
                sysRolePageAction: {
                  sysRolePageActionId: 10,
                  actionName: "Add New Patient",
                  sortOrder: 1
                },
                isEnabled: true
              },
              {
                userPageActionId: 10,
                sysRolePageAction: {
                  sysRolePageActionId: 11,
                  actionName: "Add Notes",
                  sortOrder: 2
                },
                isEnabled: true
              },
              {
                userPageActionId: 11,
                sysRolePageAction: {
                  sysRolePageActionId: 12,
                  actionName: "Take Payment",
                  sortOrder: 3
                },
                isEnabled: true
              },
              {
                userPageActionId: 12,
                sysRolePageAction: {
                  sysRolePageActionId: 13,
                  actionName: "Send Ledger",
                  sortOrder: 4
                },
                isEnabled: true
              },
              {
                userPageActionId: 13,
                sysRolePageAction: {
                  sysRolePageActionId: 14,
                  actionName: "Change Status",
                  sortOrder: 5
                },
                isEnabled: true
              },
              {
                userPageActionId: 14,
                sysRolePageAction: {
                  sysRolePageActionId: 15,
                  actionName: "Convert Account",
                  sortOrder: 6
                },
                isEnabled: true
              },
              {
                userPageActionId: 15,
                sysRolePageAction: {
                  sysRolePageActionId: 16,
                  actionName: "Add Instance of Care",
                  sortOrder: 7
                },
                isEnabled: true
              },
              {
                userPageActionId: 16,
                sysRolePageAction: {
                  sysRolePageActionId: 17,
                  actionName: "Apply Payment Program",
                  sortOrder: 8
                },
                isEnabled: true
              },
              {
                userPageActionId: 17,
                sysRolePageAction: {
                  sysRolePageActionId: 18,
                  actionName: "Adjust Account Balance",
                  sortOrder: 9
                },
                isEnabled: true
              },
              {
                userPageActionId: 18,
                sysRolePageAction: {
                  sysRolePageActionId: 19,
                  actionName: "Issue Refund",
                  sortOrder: 10
                },
                isEnabled: true
              }
            ],
            isReadOnly: false,
            isEnabled: true
          }
        ]
      },
    {
      userRoleId: 141,
      roleName: "Custom Admin Role",
      roleDesc: "User handling Admin tasks like creating users and user roles.",
      roleType: "I",
      userRolePages: [
        {
          userRolePageId: 76,
          sysRolePage: {
              sysRolePageId: 1,
              rolePageName: "Roles",
              rolePageRoute: "/admin/roles",
              sortOrder: 1,
              sysRolePageAction: [
                  {
                    sysRolePageActionId: 1,
                    actionName: "Add New Role",
                    sortOrder: 1
                  }
                ]
          },
          userRolePageActions: [
            {
              userPageActionId: 21,
              userRolePageId: null,
              sysRolePageAction: {
                sysRolePageActionId: 1,
                actionName: "Add New Role",
                sortOrder: 1
              },
              isEnabled: true
            }
          ],
          isReadOnly: false,
          isEnabled: true
        },
        {
          userRolePageId: 82,
          sysRolePage: {
              sysRolePageId: 2,
              rolePageName: "Configuration",
              rolePageRoute: "/admin/configuration",
              sortOrder: 2,
              sysRolePageAction: [
                {
                  sysRolePageActionId: 2,
                  actionName: "Add New Rule",
                  sortOrder: 1
                },
                {
                  sysRolePageActionId: 3,
                  actionName: "Add New Formula",
                  sortOrder: 2
                }
              ]
          },
          userRolePageActions: [
            {
              userPageActionId: 21,
              sysRolePageAction: {
                sysRolePageActionId: 2,
                actionName: "Add New Rule",
                sortOrder: 1
              },
              isEnabled: true
            },
            {
              userPageActionId: 22,
              sysRolePageAction: {
                sysRolePageActionId: 3,
                  actionName: "Add New Formula",
                  sortOrder: 2
              },
              isEnabled: true
            }
          ],
          isReadOnly: false,
          isEnabled: true
        }
      ]
    },
    {
      userRoleId: 242,
      roleName: "Payment Specialist",
      roleDesc: "Orci varius natoque penatibus et magnis dis parturient.",
      roleType: "I",
      userRolePages: [
        {
          userRolePageId: 176,
          sysRolePage: {
            sysRolePageId: 6,
            rolePageName: "Clients",
            rolePageRoute: "/clients",
            sortOrder: 1,
            sysRolePageAction: [
              {
                sysRolePageActionId: 5,
                actionName: "Add New Client",
                sortOrder: 1
              },
              {
                sysRolePageActionId: 6,
                actionName: "Add Notes",
                sortOrder: 2
              },
              {
                sysRolePageActionId: 7,
                actionName: "Change Primary Contact",
                sortOrder: 3
              },
              {
                sysRolePageActionId: 8,
                actionName: "Add New Facility",
                sortOrder: 4
              },
              {
                sysRolePageActionId: 9,
                actionName: "Add New Rule",
                sortOrder: 5
              }
            ]
          },
          userRolePageActions: [
            {
              userPageActionId: 221,
              sysRolePageAction: {
                sysRolePageActionId: 5,
                actionName: "Add New Client",
                sortOrder: 1
              },
              isEnabled: true
            },
            {
              userPageActionId: 222,
              sysRolePageAction: {
                sysRolePageActionId: 7,
                actionName: "Change Primary Contact",
                sortOrder: 3
              },
              isEnabled: true
            },
            {
              userPageActionId: 223,
              sysRolePageAction: {
                sysRolePageActionId: 8,
                actionName: "Add New Facility",
                sortOrder: 4
              },
              isEnabled: true
            },
            {
              userPageActionId: 224,
              sysRolePageAction: {
                sysRolePageActionId: 9,
                actionName: "Add New Rule",
                sortOrder: 5
              },
              isEnabled: true
            }
          ],
          isReadOnly: false,
          isEnabled: true
        },
        {
          userRolePageId: 177,
          sysRolePage: {
            sysRolePageId: 7,
            rolePageName: "Patient Records",
            rolePageRoute: "/patient",
            sortOrder: 7,
            sysRolePageAction: [
              {
                sysRolePageActionId: 10,
                actionName: "Add New Patient",
                sortOrder: 1
              },
              {
                sysRolePageActionId: 11,
                actionName: "Add Notes",
                sortOrder: 2
              },
              {
                sysRolePageActionId: 12,
                actionName: "Take Payment",
                sortOrder: 3
              },
              {
                sysRolePageActionId: 13,
                actionName: "Send Ledger",
                sortOrder: 4
              },
              {
                sysRolePageActionId: 14,
                actionName: "Change Status",
                sortOrder: 5
              },
              {
                sysRolePageActionId: 15,
                actionName: "Convert Account",
                sortOrder: 6
              },
              {
                sysRolePageActionId: 16,
                actionName: "Add Instance of Care",
                sortOrder: 7
              },
              {
                sysRolePageActionId: 17,
                actionName: "Apply Payment Program",
                sortOrder: 8
              },
              {
                sysRolePageActionId: 18,
                actionName: "Adjust Account Balance",
                sortOrder: 9
              },
              {
                sysRolePageActionId: 19,
                actionName: "Issue Refund",
                sortOrder: 10
              }
            ]
          },
          userRolePageActions: [
            {
              userPageActionId: 225,
              sysRolePageAction: {
                sysRolePageActionId: 10,
                actionName: "Add New Patient",
                sortOrder: 1
              },
              isEnabled: true
            },
            {
              userPageActionId: 226,
              sysRolePageAction: {
                sysRolePageActionId: 11,
                actionName: "Add Notes",
                sortOrder: 2
              },
              isEnabled: true
            },
            {
              userPageActionId: 227,
              sysRolePageAction: {
                sysRolePageActionId: 12,
                actionName: "Take Payment",
                sortOrder: 3
              },
              isEnabled: true
            },
            {
              userPageActionId: 228,
              sysRolePageAction: {
                sysRolePageActionId: 13,
                actionName: "Send Ledger",
                sortOrder: 4
              },
              isEnabled: true
            },
            {
              userPageActionId: 229,
              sysRolePageAction: {
                sysRolePageActionId: 14,
                actionName: "Change Status",
                sortOrder: 5
              },
              isEnabled: true
            },
            {
              userPageActionId: 230,
              sysRolePageAction: {
                sysRolePageActionId: 16,
                actionName: "Add Instance of Care",
                sortOrder: 7
              },
              isEnabled: true
            },
            {
              userPageActionId: 231,
              sysRolePageAction: {
                sysRolePageActionId: 17,
                actionName: "Apply Payment Program",
                sortOrder: 8
              },
              isEnabled: true
            }
          ],
          isReadOnly: false,
          isEnabled: true
        }
      ]
    },
    {
        userRoleId: 500,
        roleName: "Client Owner",
        roleDesc: "Maecenas pulvinar justo eu enim bibendum, ac auctor lacus malesuada",
        roleType: "E",
        userRolePages: [
          {
            userRolePageId: 476,
            sysRolePage: {
                sysRolePageId: 70,
                rolePageName: "Dashboards",
                rolePageRoute: "/client/dashboard",
                sortOrder: 1,
                sysRolePageAction: []
            },
            userRolePageActions: [],
            isReadOnly: false,
            isEnabled: true
          },
          {
            userRolePageId: 477,
            sysRolePage: {
                sysRolePageId: 71,
                rolePageName: "Facilities",
                rolePageRoute: "/client/facility",
                sortOrder: 2,
                sysRolePageAction: [
                  {
                    sysRolePageActionId: 200,
                    actionName: "Complete Pay To",
                    sortOrder: 1
                  }
                ]
            },
            userRolePageActions: [
              {
                userPageActionId: 421,
                sysRolePageAction: {
                    sysRolePageActionId: 200,
                    actionName: "Complete Pay To",
                    sortOrder: 1
                },
                isEnabled: true
              }
            ],
            isReadOnly: false,
            isEnabled: true
          },
          {
            userRolePageId: 478,
            sysRolePage: {
                sysRolePageId: 72,
                rolePageName: "Transactions",
                rolePageRoute: "/client/transactions",
                sortOrder: 1,
                sysRolePageAction: []
            },
            userRolePageActions: [],
            isReadOnly: false,
            isEnabled: true
          },
        ]
      },
      {
        userRoleId: 501,
        roleName: "Client Analyst",
        roleDesc: "Maecenas pulvinar justo eu enim bibendum, ac auctor lacus malesuada",
        roleType: "E",
        userRolePages: [
          {
            userRolePageId: 490,
            sysRolePage: {
                sysRolePageId: 70,
                rolePageName: "Dashboards",
                rolePageRoute: "/client/dashboard",
                sortOrder: 1,
                sysRolePageAction: []
            },
            userRolePageActions: [],
            isReadOnly: false,
            isEnabled: true
          },
          {
            userRolePageId: 491,
            sysRolePage: {
                sysRolePageId: 71,
                rolePageName: "Facilities",
                rolePageRoute: "/client/facility",
                sortOrder: 2,
                sysRolePageAction: [
                  {
                    sysRolePageActionId: 200,
                    actionName: "Complete Pay To",
                    sortOrder: 1
                  }
                ]
            },
            userRolePageActions: [
              {
                userPageActionId: 492,
                sysRolePageAction: {
                    sysRolePageActionId: 200,
                    actionName: "Complete Pay To",
                    sortOrder: 1
                },
                isEnabled: false
              }
            ],
            isReadOnly: true,
            isEnabled: true
          },
          {
            userRolePageId: 493,
            sysRolePage: {
                sysRolePageId: 72,
                rolePageName: "Transactions",
                rolePageRoute: "/client/transactions",
                sortOrder: 1,
                sysRolePageAction: []
            },
            userRolePageActions: [],
            isReadOnly: false,
            isEnabled: true
          },
        ]
      },

      {
        userRoleId: 600,
        roleName: "Account Holder",
        roleDesc: "Maecenas pulvinar justo eu enim bibendum, ac auctor lacus malesuada",
        roleType: "E",
        userRolePages: [
            {
            userRolePageId: 510,
            sysRolePage: {
                sysRolePageId: 91,
                rolePageName: "Active Program",
                rolePageRoute: "/patient/program",
                sortOrder: 2,
                sysRolePageAction: [
                  {
                    sysRolePageActionId: 300,
                    actionName: "Make Payment",
                    sortOrder: 1
                  }
                ]
            },
            userRolePageActions: [
              {
                userPageActionId: 500,
                sysRolePageAction: {
                    sysRolePageActionId: 300,
                    actionName: "Make Payment",
                    sortOrder: 1
                },
                isEnabled: true
              }
            ],
            isReadOnly: false,
            isEnabled: true
          },
          {
            userRolePageId: 511,
            sysRolePage: {
                sysRolePageId: 92,
                rolePageName: "Completed Programs",
                rolePageRoute: "/patient/complete",
                sortOrder: 1,
                sysRolePageAction: []
            },
            userRolePageActions: [],
            isReadOnly: false,
            isEnabled: true
          },
          {
            userRolePageId: 512,
            sysRolePage: {
                sysRolePageId: 93,
                rolePageName: "Canceled Programs",
                rolePageRoute: "/patient/cancel",
                sortOrder: 1,
                sysRolePageAction: []
            },
            userRolePageActions: [],
            isReadOnly: false,
            isEnabled: true
          },
        ]
      }

  ]
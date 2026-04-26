export const usersData = [
  {
    userId: 12345,
    userName: "fptestuser2021@gmail.com",
    firstName: "Adam",
    lastName: "Jones",
    allowedClients: [
      {
        userClientScopeId: 1,
        clientId: 1,
        clientName: "Client 1",
        allowedFacilities: []
    },
      {
          userClientScopeId: 1,
          clientId: 2,
          clientName: "Client 2",
          allowedFacilities: []
      },
      {
        userClientScopeId: 3,
        clientId: 3,
        clientName: "Client 3",
        allowedFacilities: []
    }
    ],
    userRole: {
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
    }
  },
  {
      userId: 25353,
      userName: "fptestuser2021+101@gmail.com", // todo: revert back to "fptestuser2021+100@gmail.com"
      firstName: "John",
      lastName: "Adams",
      userRole: {
        userRoleId: 1,
        roleName: "Client User",
        roleDesc: "scelerisque Aenean..",
        roleType: "I",
        userRolePages: [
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
      }
    },
    {
      userId: 25353,
      userName: "fptestuser2021+1000@gmail.com",
      firstName: "John",
      lastName: "Adams",
      userRole: {
        userRoleId: 1,
        roleName: "Client User",
        roleDesc: "scelerisque Aenean..",
        roleType: "I",
        userRolePages: [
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
      }
    },
    {
      userId: 62345,
      userName: "fptestuser2021+100@gmail.com", // todo: revert to "gg.an.finpay@gmail.com"
      firstName: "Greg",
      lastName: "Grunwald",
      userRole: {
        userRoleId: 1,
        roleName: "Client Owner",
        roleDesc: "Quisque ornare ante sed rhoncus scelerisque. Aenean..",
        roleType: "E",
        userRolePages: [
          {
            userRolePageId: 2000,
            sysRolePage: {
              sysRolePageId: 2000,
              rolePageName: "Dashboard",
              rolePageRoute: "/client/dashboard",
              sortOrder: 1,
              sysRolePageAction: []
            },
            userRolePageActions: [],
            isReadOnly: false,
            isEnabled: true
          },
          {
            userRolePageId: 2001,
            sysRolePage: {
              sysRolePageId: 2001,
              rolePageName: "Facilities",
              rolePageRoute: "/client/facilities",
              sortOrder: 1,
              sysRolePageAction: []
            },
            userRolePageActions: [],
            isReadOnly: false,
            isEnabled: true
          },
          {
            userRolePageId: 2002,
            sysRolePage: {
              sysRolePageId: 2002,
              rolePageName: "Transactions",
              rolePageRoute: "/client/transactions",
              sortOrder: 1,
              sysRolePageAction: []
            },
            userRolePageActions: [],
            isReadOnly: false,
            isEnabled: true
          }
        ]
      }
    },
    {
      userId: 72345,
      userName: "dianyrob78@gmail.com",
      firstName: "Diana",
      lastName: "Hernandez",
      userRole: {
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
      }
    },
    {
      userId: 82345,
      userName: "angelica.garcia.tapia2@gmail.com ",
      firstName: "Angie",
      lastName: "Garcia",
      userRole: {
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
      }
    },

    {
      userId: 77777,
      userName: "donotuse@finpay.net",
      firstName: "David",
      lastName: "Brown",
      mobilePhone: "3023339000",
      externalId: null,
      userRole: {
        userRoleId: 1,
        roleName: "Finpay Super User",
        roleDesc: "Role will access to every page and role",
        roleType: "S",
        userRolePages: [
          {
            userRolePageId: 83,
            sysRolePage: {
              sysRolePageId: 7,
              rolePageName: "Patient Records",
              rolePageType: "Navigate",
              rolePageRoute: "/user/client/dashboard",
              sortOrder: 7,
              sysRolePageAction: null
            },
            userRolePageActions: [
              {
                userPageActionId: 80,
                userRolePageId: null,
                sysRolePageAction: {
                  sysRolePageActionId: 19,
                  actionName: "Issue Refund",
                  sortOrder: 10
                },
                isEnabled: true
              }
            ],
            isReadOnly: true,
            isEnabled: true
          },
          {
            userRolePageId: 83,
            sysRolePage: {
              sysRolePageId: 7,
              rolePageName: "Patient Records",
              rolePageType: "Navigate",
              rolePageRoute: "/user/client/dashboard",
              sortOrder: 7,
              sysRolePageAction: null
            },
            userRolePageActions: [
              {
                userPageActionId: 80,
                userRolePageId: null,
                sysRolePageAction: {
                  sysRolePageActionId: 19,
                  actionName: "Issue Refund",
                  sortOrder: 10
                },
                isEnabled: true
              }
            ],
            isReadOnly: true,
            isEnabled: true
          },
          {
            userRolePageId: 83,
            sysRolePage: {
              sysRolePageId: 7,
              rolePageName: "Patient Records",
              rolePageType: "Navigate",
              rolePageRoute: "/user/client/dashboard",
              sortOrder: 7,
              sysRolePageAction: null
            },
            userRolePageActions: [
              {
                userPageActionId: 80,
                userRolePageId: null,
                sysRolePageAction: {
                  sysRolePageActionId: 19,
                  actionName: "Issue Refund",
                  sortOrder: 10
                },
                isEnabled: true
              }
            ],
            isReadOnly: true,
            isEnabled: true
          },
          {
            userRolePageId: 83,
            sysRolePage: {
              sysRolePageId: 7,
              rolePageName: "Patient Records",
              rolePageType: "Navigate",
              rolePageRoute: "/user/client/dashboard",
              sortOrder: 7,
              sysRolePageAction: null
            },
            userRolePageActions: [
              {
                userPageActionId: 80,
                userRolePageId: null,
                sysRolePageAction: {
                  sysRolePageActionId: 19,
                  actionName: "Issue Refund",
                  sortOrder: 10
                },
                isEnabled: true
              }
            ],
            isReadOnly: true,
            isEnabled: true
          },
          {
            userRolePageId: 83,
            sysRolePage: {
              sysRolePageId: 7,
              rolePageName: "Patient Records",
              rolePageType: "Navigate",
              rolePageRoute: "/user/client/dashboard",
              sortOrder: 7,
              sysRolePageAction: null
            },
            userRolePageActions: [
              {
                userPageActionId: 80,
                userRolePageId: null,
                sysRolePageAction: {
                  sysRolePageActionId: 19,
                  actionName: "Issue Refund",
                  sortOrder: 10
                },
                isEnabled: true
              }
            ],
            isReadOnly: true,
            isEnabled: true
          },
          {
            userRolePageId: 83,
            sysRolePage: {
              sysRolePageId: 7,
              rolePageName: "Patient Records",
              rolePageType: "Navigate",
              rolePageRoute: "/user/client/dashboard",
              sortOrder: 7,
              sysRolePageAction: null
            },
            userRolePageActions: [
              {
                userPageActionId: 80,
                userRolePageId: null,
                sysRolePageAction: {
                  sysRolePageActionId: 19,
                  actionName: "Issue Refund",
                  sortOrder: 10
                },
                isEnabled: true
              }
            ],
            isReadOnly: true,
            isEnabled: true
          },
          {
            userRolePageId: 83,
            sysRolePage: {
              sysRolePageId: 7,
              rolePageName: "Patient Records",
              rolePageType: "Navigate",
              rolePageRoute: "/user/client/dashboard",
              sortOrder: 7,
              sysRolePageAction: null
            },
            userRolePageActions: [
              {
                userPageActionId: 80,
                userRolePageId: null,
                sysRolePageAction: {
                  sysRolePageActionId: 19,
                  actionName: "Issue Refund",
                  sortOrder: 10
                },
                isEnabled: true
              }
            ],
            isReadOnly: true,
            isEnabled: true
          },
          {
            userRolePageId: 83,
            sysRolePage: {
              sysRolePageId: 7,
              rolePageName: "Patient Records",
              rolePageType: "Navigate",
              rolePageRoute: "/user/client/dashboard",
              sortOrder: 7,
              sysRolePageAction: null
            },
            userRolePageActions: [
              {
                userPageActionId: 80,
                userRolePageId: null,
                sysRolePageAction: {
                  sysRolePageActionId: 19,
                  actionName: "Issue Refund",
                  sortOrder: 10
                },
                isEnabled: true
              }
            ],
            isReadOnly: true,
            isEnabled: true
          },
          {
            userRolePageId: 83,
            sysRolePage: {
              sysRolePageId: 7,
              rolePageName: "Patient Records",
              rolePageType: "Navigate",
              rolePageRoute: "/user/client/dashboard",
              sortOrder: 7,
              sysRolePageAction: null
            },
            userRolePageActions: [
              {
                userPageActionId: 80,
                userRolePageId: null,
                sysRolePageAction: {
                  sysRolePageActionId: 19,
                  actionName: "Issue Refund",
                  sortOrder: 10
                },
                isEnabled: true
              }
            ],
            isReadOnly: true,
            isEnabled: true
          },
          {
            userRolePageId: 83,
            sysRolePage: {
              sysRolePageId: 7,
              rolePageName: "Patient Records",
              rolePageType: "Navigate",
              rolePageRoute: "/user/client/dashboard",
              sortOrder: 7,
              sysRolePageAction: null
            },
            userRolePageActions: [
              {
                userPageActionId: 80,
                userRolePageId: null,
                sysRolePageAction: {
                  sysRolePageActionId: 19,
                  actionName: "Issue Refund",
                  sortOrder: 10
                },
                isEnabled: true
              }
            ],
            isReadOnly: true,
            isEnabled: true
          }
        ],
        isActive: true
      },
      userScope: "Client/Entity/FINPAY",
      scopeClientId: 0,
      scopeEntityId: 0,
      landingPageRoute: "Client Contact",
      hasAgreedToTc: true,
      hasFacilityLvlAccess: null,
      allowedClients: [
        {
          userClientScopeId: 2,
          clientId: 0,
          clientName: "Client 0 -> FINPAY",
          allowedFacilities: [
            {
              userFacilityScopeId: 6,
              facilityId: 0,
              facilityName: null
            }
          ]
        }
      ],
      isActive: true
    }
]
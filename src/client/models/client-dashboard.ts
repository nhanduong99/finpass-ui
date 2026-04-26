export interface ClientDashboard {
  downPayments: string,
  transactions: string,
  facilityName: string,
  converted: string,
  fullPayments: string,
  paidOff: string,
  showCompleteSetupButton?: boolean
}

export const emptyClientDashboard: ClientDashboard = {
  downPayments: "",
  transactions: "",
  facilityName: "",
  converted: "",
  fullPayments: "",
  paidOff: "",
  showCompleteSetupButton: true,
}


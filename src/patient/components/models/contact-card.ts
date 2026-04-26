export interface ContactCard {
  contactId: number;
  title: string;
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  primPhoneNumber?: string;
}

export const emptyContactCard: ContactCard = {
  contactId: 0,
  title: "",
  firstName: "",
  middleName: "",
  lastName: "",
  email: "",
  primPhoneNumber: "",
};

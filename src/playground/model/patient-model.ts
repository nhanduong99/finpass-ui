export interface IPatient {
    id: number,
    name: string,
    email: string,
    phone: string
}
 
 
 export class Patient implements IPatient { 
    id!: number;
    name!: string;
    email!: string;
    phone!: string;
}

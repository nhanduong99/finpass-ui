export class recentlyViewed {
    clients!: Array<number>;
    convertedPatients!: Array<recentlyViewedPatientsObj>;
    preConvertedPatients!: Array<recentlyViewedPatientsObj>;
}

export const emtpyRecentlyViewed: recentlyViewed = {
    clients: [],
    convertedPatients: [],
    preConvertedPatients: [],
};


export interface recentlyViewedPatientsObj {
    patientId:number,
    encounterId:number
}

export class UsersCookiesList {
    usersCookiesList!: Array<RecentlyViewedUser>
}

export interface RecentlyViewedUser {
    userName?: string;
    clients?: Array<number> ;
    convertedPatients?: Array<recentlyViewedPatientsObj>;
    preConvertedPatients?: Array<recentlyViewedPatientsObj>;
}

export interface UserList {
    userLlist: RecentlyViewedUser[]
}

import {
    vobClassificationsItem
  } from "../admissions-advisor/models/vob";
 
export const vobClassificationsMock: vobClassificationsItem[] = [
    {
        "vobClassificationId": 1,
        "vobClassificationName": "Substance Abuse Facility - Inpatient",
        "vobClassificationDesc": "Substance Abuse Facility - Inpatient",
        "ormVersion": 0,
        "createUserId": "finpay",
        "createDt": "2023-02-16T00:00:00.000Z",
        "lastUpdateUserId": "finpay",
        "lastUpdateDt": "2023-02-16T00:00:00.000Z",
        "isInpatient": true
    },
    {
        "vobClassificationId": 2,
        "vobClassificationName": "Substance Abuse Facility - Outpatient",
        "vobClassificationDesc": "Substance Abuse Facility - Outpatient",
        "ormVersion": 0,
        "createUserId": "finpay",
        "createDt": "2023-02-16T00:00:00.000Z",
        "lastUpdateUserId": "finpay",
        "lastUpdateDt": "2023-02-16T00:00:00.000Z",
        "isInpatient": false
    },
    {
        "vobClassificationId": 3,
        "vobClassificationName": "Mental Health Facility - Inpatient",
        "vobClassificationDesc": "Mental Health Facility - Inpatient",
        "ormVersion": 0,
        "createUserId": "finpay",
        "createDt": "2023-02-16T00:00:00.000Z",
        "lastUpdateUserId": "finpay",
        "lastUpdateDt": "2023-02-16T00:00:00.000Z",
        "isInpatient": true
    },
    {
        "vobClassificationId": 4,
        "vobClassificationName": "Mental Health Facility - Outpatient",
        "vobClassificationDesc": "Mental Health Facility - Outpatient",
        "ormVersion": 0,
        "createUserId": "finpay",
        "createDt": "2023-02-16T00:00:00.000Z",
        "lastUpdateUserId": "finpay",
        "lastUpdateDt": "2023-02-16T00:00:00.000Z",
        "isInpatient": false
    },
    {
        "vobClassificationId": 5,
        "vobClassificationName": "Home Health Care",
        "vobClassificationDesc": "Home Health Care",
        "ormVersion": 0,
        "createUserId": "finpay",
        "createDt": "2023-02-16T00:00:00.000Z",
        "lastUpdateUserId": "finpay",
        "lastUpdateDt": "2023-02-16T00:00:00.000Z",
        "isInpatient": false
    },
    {
        "vobClassificationId": 6,
        "vobClassificationName": "Hospital - Inpatient",
        "vobClassificationDesc": "Hospital - Inpatient",
        "ormVersion": 0,
        "createUserId": "finpay",
        "createDt": "2023-02-16T00:00:00.000Z",
        "lastUpdateUserId": "finpay",
        "lastUpdateDt": "2023-02-16T00:00:00.000Z",
        "isInpatient": true
    }
]

export const allVobClassifications = [
    {
      "id": 0.6243895941730091,
      "inNetwork": true,
      "selectedClassification": {
        "vobClassificationId": 1,
        "vobClassificationName": "Substance Abuse Facility - Inpatient",
        "vobClassificationDesc": "Substance Abuse Facility - Inpatient",
        "ormVersion": 0,
        "createUserId": "finpay",
        "createDt": "2023-02-16T00:00:00.000Z",
        "lastUpdateUserId": "finpay",
        "lastUpdateDt": "2023-02-16T00:00:00.000Z",
        "isInpatient": true
      },
      "coPaySelection": "n",
      "coInsurance": 10,
      "coPay": null,
      "maxDays": null
    },
    {
      "id": 0.7699558856089865,
      "inNetwork": true,
      "selectedClassification": {
        "vobClassificationId": 2,
        "vobClassificationName": "Substance Abuse Facility - Outpatient",
        "vobClassificationDesc": "Substance Abuse Facility - Outpatient",
        "ormVersion": 0,
        "createUserId": "finpay",
        "createDt": "2023-02-16T00:00:00.000Z",
        "lastUpdateUserId": "finpay",
        "lastUpdateDt": "2023-02-16T00:00:00.000Z",
        "isInpatient": false
      },
      "coPaySelection": "y",
      "coInsurance": 20,
      "coPay": 40,
      "maxDays": 30
    },
    {
      "id": 0.933798309604873,
      "inNetwork": true,
      "selectedClassification": {
        "vobClassificationId": 3,
        "vobClassificationName": "Mental Health Facility - Inpatient",
        "vobClassificationDesc": "Mental Health Facility - Inpatient",
        "ormVersion": 0,
        "createUserId": "finpay",
        "createDt": "2023-02-16T00:00:00.000Z",
        "lastUpdateUserId": "finpay",
        "lastUpdateDt": "2023-02-16T00:00:00.000Z",
        "isInpatient": true
      },
      "coPaySelection": "n",
      "coInsurance": 10,
      "coPay": null,
      "maxDays": null
    },
    {
      "id": 0.15382587740610254,
      "inNetwork": true,
      "selectedClassification": {
        "vobClassificationId": 4,
        "vobClassificationName": "Mental Health Facility - Outpatient",
        "vobClassificationDesc": "Mental Health Facility - Outpatient",
        "ormVersion": 0,
        "createUserId": "finpay",
        "createDt": "2023-02-16T00:00:00.000Z",
        "lastUpdateUserId": "finpay",
        "lastUpdateDt": "2023-02-16T00:00:00.000Z",
        "isInpatient": false
      },
      "coPaySelection": "n",
      "coInsurance": 40,
      "coPay": null,
      "maxDays": null
    },
    {
      "id": 0.8848146400106627,
      "inNetwork": true,
      "selectedClassification": {
        "vobClassificationId": 5,
        "vobClassificationName": "Home Health Care",
        "vobClassificationDesc": "Home Health Care",
        "ormVersion": 0,
        "createUserId": "finpay",
        "createDt": "2023-02-16T00:00:00.000Z",
        "lastUpdateUserId": "finpay",
        "lastUpdateDt": "2023-02-16T00:00:00.000Z",
        "isInpatient": false
      },
      "coPaySelection": "copayonly",
      "coInsurance": 22,
      "coPay": 20,
      "maxDays": 9
    },
    {
      "id": 0.011542532167417408,
      "inNetwork": true,
      "selectedClassification": {
        "vobClassificationId": 6,
        "vobClassificationName": "Hospital - Inpatient",
        "vobClassificationDesc": "Hospital - Inpatient",
        "ormVersion": 0,
        "createUserId": "finpay",
        "createDt": "2023-02-16T00:00:00.000Z",
        "lastUpdateUserId": "finpay",
        "lastUpdateDt": "2023-02-16T00:00:00.000Z",
        "isInpatient": true
      },
      "coPaySelection": "n",
      "coInsurance": 20,
      "coPay": null,
      "maxDays": null
    }
  ]
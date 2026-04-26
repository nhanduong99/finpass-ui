export const reportsData= [
{
	"filters": {
		"reportType": "All Instance of Care",
		"clients": [
			{
			"clientId": 1,
			"clientName": 'Client A',
			"facilities": [{
					"facilityId": 1,
					"facilityName": 'facility 1'
				},
				{
					"facilityId": 2,
					"facilityName": 'facility 2'
				}
				]
			},
			{
			"clientId": 2,
			"clientName": 'Client B',
			"facilities": [{
					"facilityId": 3,
					"facilityName": 'facility 3'
				},
				]
			},
			{
			"clientId": 3,
			"clientName": 'Client C',
			"facilities": [{
					"facilityId": 4,
					"facilityName": 'facility 4'
				},
				{
					"facilityId": 5,
					"facilityName": 'facility 5'
				},
				{
					"facilityId": 6,
					"facilityName": 'facility 6'
				}
				]
			}
		],
		"startDate": "date with timezone",
		"endDate": "date with timezone"
	},
	"headers": [{
		"columnName": "Patient Name",
		"dataType": "string"
	}, {
		"columnName": "Payor Name",
		"dataType": "number"
	}, {
		"columnName": "DOB",
		"dataType": "boolean"
    }, {
		"columnName": "Patient Mobile",
		"dataType": "boolean"
    }, {
		"columnName": "Payor Mobile",
		"dataType": "boolean"
    }, {
		"columnName": "Receive SMS",
		"dataType": "boolean"
	},
	{
		"columnName": "Debtor",
		"dataType": "string"
    },
	],
	"data": [
		["Rebecca Arch", "Rebecca Arch", "12/22/2020", "215-555-1233", "215-555-1212", "YES","John Snow"],
		["Amir Dahan", "Paulino Esparza Avila", "12/22/2020", "215-235-1212", "215-555-1212", "YES","John Nieves"],
		["Darcie Harrison", "Axelai Vorobyrov", "12/22/2020", "215-235-1212", "215-555-1212", "YES","John Rain"],
		["David Frankenstein", "Rosa Zuccaro", "12/22/2020", "215-235-1212", "215-555-1212", "YES","John Sun"],
	]
},
{
	"filters": {
		"reportType": "Patient Financial Clearance",
		"clients": [
			{
			"clientId": 1,
			"clientName": 'Client A',
			"facilities": [{
					"facilityId": 1,
					"facilityName": 'facility 1'
				},
				{
					"facilityId": 2,
					"facilityName": 'facility 2'
				}
				]
			},
			{
			"clientId": 2,
			"clientName": 'Client B',
			"facilities": [{
					"facilityId": 3,
					"facilityName": 'facility 3'
				},
				]
			},
			{
			"clientId": 3,
			"clientName": 'Client C',
			"facilities": [{
					"facilityId": 4,
					"facilityName": 'facility 4'
				},
				{
					"facilityId": 5,
					"facilityName": 'facility 5'
				},
				{
					"facilityId": 6,
					"facilityName": 'facility 6'
				}
				]
			}
		],
		"startDate": "date with timezone",
		"endDate": "date with timezone"
	},
	"headers": [{
		"columnName": "Patient Name",
		"dataType": "string"
	}, {
		"columnName": "Payor Name",
		"dataType": "number"
	}, {
		"columnName": "DOB",
		"dataType": "boolean"
    }, {
		"columnName": "Patient Mobile",
		"dataType": "boolean"
    }, {
		"columnName": "Payor Mobile",
		"dataType": "boolean"
    }, {
		"columnName": "Receive SMS",
		"dataType": "boolean"
    },],
	"data": [
		["Rebecca Arch", "Rebecca Arch", "12/22/2020", "215-555-1233", "215-555-1212", "YES"],
		["Amir Dahan", "Paulino Esparza Avila", "12/22/2020", "215-235-1212", "215-555-1212", "YES"],
		["Darcie Harrison", "Axelai Vorobyrov", "12/22/2020", "215-235-1212", "215-555-1212", "YES"],
		["David Frankenstein", "Rosa Zuccaro", "12/22/2020", "215-235-1212", "215-555-1212", "YES"],
	]
},
{
	"filters": {
		"reportType": "Transactions Report",
		"clients": [
			{
			"clientId": 1,
			"clientName": 'Client A',
			"facilities": [{
					"facilityId": 1,
					"facilityName": 'facility 1'
				},
				{
					"facilityId": 2,
					"facilityName": 'facility 2'
				}
				]
			},
			{
			"clientId": 2,
			"clientName": 'Client B',
			"facilities": [{
					"facilityId": 3,
					"facilityName": 'facility 3'
				},
				]
			},
			{
			"clientId": 3,
			"clientName": 'Client C',
			"facilities": [{
					"facilityId": 4,
					"facilityName": 'facility 4'
				},
				{
					"facilityId": 5,
					"facilityName": 'facility 5'
				},
				{
					"facilityId": 6,
					"facilityName": 'facility 6'
				}
				]
			}
		],
		"startDate": "date with timezone",
		"endDate": "date with timezone"
	},
	"headers": [{
		"columnName": "Patient Name",
		"dataType": "string"
	}, {
		"columnName": "Payor Name",
		"dataType": "number"
	}, {
		"columnName": "DOB",
		"dataType": "boolean"
    }, {
		"columnName": "Patient Mobile",
		"dataType": "boolean"
    }, {
		"columnName": "Payor Mobile",
		"dataType": "boolean"
    }, {
		"columnName": "Receive SMS",
		"dataType": "boolean"
    },],
	"data": [
		["Rebecca Arch", "Rebecca Arch", "12/22/2020", "215-555-1233", "215-555-1212", "YES"],
		["Amir Dahan", "Paulino Esparza Avila", "12/22/2020", "215-235-1212", "215-555-1212", "YES"],
		["Darcie Harrison", "Axelai Vorobyrov", "12/22/2020", "215-235-1212", "215-555-1212", "YES"],
		["David Frankenstein", "Rosa Zuccaro", "12/22/2020", "215-235-1212", "215-555-1212", "YES"],
	]
},
{
	"filters": {
		"reportType": "Settlement Reports",
		"clients": [
			{
			"clientId": 1,
			"clientName": 'Client A',
			"facilities": [{
					"facilityId": 1,
					"facilityName": 'facility 1'
				},
				{
					"facilityId": 2,
					"facilityName": 'facility 2'
				}
				]
			},
			{
			"clientId": 2,
			"clientName": 'Client B',
			"facilities": [{
					"facilityId": 3,
					"facilityName": 'facility 3'
				},
				]
			},
			{
			"clientId": 3,
			"clientName": 'Client C',
			"facilities": [{
					"facilityId": 4,
					"facilityName": 'facility 4'
				},
				{
					"facilityId": 5,
					"facilityName": 'facility 5'
				},
				{
					"facilityId": 6,
					"facilityName": 'facility 6'
				}
				]
			}
		],
		"startDate": "date with timezone",
		"endDate": "date with timezone"
	},
	"headers": [{
		"columnName": "Patient Name",
		"dataType": "string"
	}, {
		"columnName": "Payor Name",
		"dataType": "number"
	}, {
		"columnName": "DOB",
		"dataType": "boolean"
    }, {
		"columnName": "Patient Mobile",
		"dataType": "boolean"
    }, {
		"columnName": "Payor Mobile",
		"dataType": "boolean"
    }, {
		"columnName": "Receive SMS",
		"dataType": "boolean"
    },],
	"data": [
		["Rebecca Arch", "Rebecca Arch", "12/22/2020", "215-555-1233", "215-555-1212", "YES"],
		["Amir Dahan", "Paulino Esparza Avila", "12/22/2020", "215-235-1212", "215-555-1212", "YES"],
		["Darcie Harrison", "Axelai Vorobyrov", "12/22/2020", "215-235-1212", "215-555-1212", "YES"],
		["David Frankenstein", "Rosa Zuccaro", "12/22/2020", "215-235-1212", "215-555-1212", "YES"],
	]
},

] 
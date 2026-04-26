import {buildClientsArr} from '../../../admin/components/admin-users/edit-user-modal';

describe('buildClientsArr', ()=>{
    describe('accessAllClients argument is true', ()=>{
      it('returns an array with an object indicating the user has access to all clients and facilities', ()=>{

        const clientsArr = buildClientsArr(true, {})
        expect(clientsArr).toEqual( [{
          clientId: 0,
          clientName: "All Clients",
          isFacilityLevel: true,
          allowedFacilities: []
        }])
      })
    })
    describe('accessAllClients argument is false', ()=>{
      describe('isFacilityLevel property is null (FPS-7436)', ()=>{
        it('Sets isFacilityLevel property to false if the allowedFacilities array length is greater than 0', ()=>{
          const clientsObj = buildClientsArr(
              false,
              {
                100002: {
                  clientId: 100002,
                  clientName: 'client',
                  allowedFacilities: [
                      {
                        facilityId: 100014,
                        facilityName: "facility"
                      }],
                  isFacilityLevel: null
            }
          })

          expect(clientsObj).toEqual([{
            clientId: 100002,
            clientName: 'client',
            allowedFacilities: [
              {
                facilityId: 100014,
                facilityName: "facility"
              }],
            isFacilityLevel: false
          }])

        })
        it('Sets isFacilityLevel property to true if the allowedFacilities array length is 0', ()=>{
          const clientsObj = buildClientsArr(
              false,
              {
                100002: {
                  clientId: 100002,
                  clientName: 'client',
                  allowedFacilities: [],
                  isFacilityLevel: null
                }
              })

          expect(clientsObj).toEqual([{
            clientId: 100002,
            clientName: 'client',
            allowedFacilities: [],
            isFacilityLevel: true
          }])

        })
      })
      describe('isFacilityLevel property is true', ()=>{
        it('Sets the allowedFacilities to an empty array', ()=>{

          const clientsArr = buildClientsArr(false, {
            100093: {
              allowedFacilities: [
                {
                  facilityId: 100121,
                  facilityName: "facility"
                },
                {
                  facilityId: 104055,
                  facilityName: "facility"
                },
                {
                  facilityId: 104056,
                  facilityName: "facility"
                },
                {
                  facilityId: 104057,
                  facilityName: "facility"
                }
              ],
              clientId: 100093,
              clientName: "Square Medical Group",
              isFacilityLevel: true
            }
          })
          expect(clientsArr).toEqual( [{
            clientId: 100093,
            clientName: "Square Medical Group",
            isFacilityLevel: true,
            allowedFacilities: []
          }])
        })
      })
    })
})
import {
  facilityPayors, oneFacilityPayor,
} from '../../../../../../mock-data/preselect-payors-plan/facilityPayors';

jest.mock('../../../../../../shared/service/axios-read-helper', ()=> (
    {
      'axiosReadHelper': jest.fn()
    }))
jest.mock('../../../../../../implementation-specialist/components/implementation-clients/details/preselect-payors-plan/helpers/createPayorPlanPromises', ()=> jest.fn())

import {
  cleanup,
  render,
  waitFor,
  screen,
} from '@testing-library/react';
import {Provider} from 'react-redux';
import {setupStore} from '../../../../../../shared/state/store';
import React from 'react';
import {
  FACILITY_PAYOR_PLAN_CREATION_SUCCESS_MSG,
  FACILITY_PAYOR_PLAN_LOADING_FAILURE_ERR_MSG,
  NO_FACILITY_PAYOR_PLAN_TO_SAVE_MSG,
  NO_FACILITY_SET_UP_ERR_MSG,
  PreselectPayorsPlan,
} from '../../../../../../implementation-specialist/components/implementation-clients/details/preselect-payors-plan/preselect-payors-plan';
import userEvent from '@testing-library/user-event';
import * as initialReduxState from '../../../../../../mock-data/preselect-payors-plan/initialReduxState'

const props = {
  handleFormOnChange : () => {}
}

jest.setTimeout(50000)

describe('PreselectPayorsPlan', ()=>{

  const axiosReadHelperModule = require('../../../../../../shared/service/axios-read-helper')

  beforeEach(() => {
    axiosReadHelperModule.axiosReadHelper.mockClear();
  });

  afterEach(()=>{
    cleanup();
  })

  describe("Sunny Day", ()=>{

    it("Should include an input text field to filter the selected list", async ()=>{

      axiosReadHelperModule.axiosReadHelper.mockResolvedValueOnce(
          Promise.resolve({
            entity: facilityPayors,
            hasErrors: false
          }));

      render(
          // @ts-ignore
          <Provider store={setupStore(initialReduxState.fullState)}>
            <PreselectPayorsPlan {...props} />
          </Provider>
      );

      const user = userEvent.setup();

      const searchInput = await screen.findByTestId("preselect-payors-plan-search")
      await waitFor(() => expect(searchInput).toBeInTheDocument(), {timeout: 20000})
      await user.type(searchInput, "6 degrees health")

      await waitFor(async () => {
        const payorPlanGroup = await screen.getAllByTestId('payor-plan-group')
        for(const payorPlan of payorPlanGroup){
        expect(payorPlan).toHaveTextContent(/6 Degrees Health/i)
        }
      }, {timeout: 20000})
    })

    describe("Save", ()=>{

      const createPayorPlanPromises = require('../../../../../../implementation-specialist/components/implementation-clients/details/preselect-payors-plan/helpers/createPayorPlanPromises')

      it("Calls createPayorPlanPromises with the right argument and displays success message", async ()=>{

        axiosReadHelperModule.axiosReadHelper.mockResolvedValueOnce(
            Promise.resolve({
              entity: [],
              hasErrors: false
            }));

        render(
            // @ts-ignore
            <Provider store={setupStore(initialReduxState.fullState)}>
              <PreselectPayorsPlan {...props} />
            </Provider>
        );

        const payor = initialReduxState.fullState.adminContext.adminConfigurationContext.payers[6];
        const planId = payor.payorPlans[0].payorPlanId;
        const user = userEvent.setup();

        createPayorPlanPromises.mockReturnValueOnce([
              Promise.resolve(
                  {
                    hasErrors: false,
                    cfgPayorId: payor.payorId,
                    facilityPayorId: 1
                  }
              )
            ]
        )

        //Open Modal
        const addPayorsPlansBtn = await screen.findByTestId("preselect-payors-plan-add-btn");
        await user.click(addPayorsPlansBtn);

        //Select Payor/Plan From Master List
        let inputField: any;
        await waitFor(async ()=>{
          inputField = await screen.findByTestId('modal-payors-plans-search')
          expect(inputField).toBeInTheDocument();
        }, {timeout: 20000})

        await userEvent.type(inputField!, 'American Behavioral');

        await waitFor(async ()=>{

          const planCheckbox = await screen.findByLabelText('ALL')
          expect(planCheckbox).toBeInTheDocument()

          await user.click(planCheckbox!);
          expect(planCheckbox).toBeChecked();

        }, {timeout: 30000})

        const exitBtn = await screen.findByTestId("modal-payor-plan-exit-btn");
        expect(exitBtn).toBeInTheDocument();
        await user.click(exitBtn);

        //Save Payor/Plan
        await waitFor(async()=>{
          expect(inputField).not.toBeInTheDocument();
          const addedPayorText = await screen.findByText('American Behavioral');
          expect(addedPayorText).toBeInTheDocument()
          const saveBtn = await screen.findByRole('button', {name: "Save"});
          expect(saveBtn).toBeInTheDocument();
          await user.click(saveBtn);
        }, {timeout: 20000})

        // Assert
        await waitFor(()=>{
          expect(createPayorPlanPromises).toHaveBeenCalledWith([
            {
              "cfgPayorId": payor.payorId,
              "clientFacilityId": 110343,
              "facilityPayorCode": null,
              "facilityPayorName": null,
              "facilityPayorPlans": [
                {
                  "action": "CREATE",
                  "cfgPayorPlanId": planId,
                  "clientFacilityId": 110343,
                  "facilityPayorPlanCode": null,
                  "facilityPayorPlanName": null
                }
              ],
              "inNetwork": false,
              "action": "CREATE",
            }
          ])
          expect(screen.getByText(FACILITY_PAYOR_PLAN_CREATION_SUCCESS_MSG)).toBeInTheDocument()
        })
      }, 40000)

      it("Displays appropriate message if user attempts to save nothing", async ()=>{

        axiosReadHelperModule.axiosReadHelper.mockResolvedValueOnce(
            Promise.resolve({
              entity: [],
              hasErrors: false
            }));

        render(
            // @ts-ignore
            <Provider store={setupStore(initialReduxState.fullState)}>
              <PreselectPayorsPlan {...props} />
            </Provider>
        );

        const user = userEvent.setup();
        createPayorPlanPromises.mockReturnValueOnce([Promise.resolve(undefined)])

        await waitFor(async () => {

          //click save button
          const saveBtn = await screen.findByRole('button', {name: "Save"});
          expect(saveBtn).toBeInTheDocument();
          await user.click(saveBtn);

          //assert
          expect(createPayorPlanPromises).toHaveBeenCalledWith([])
          expect(screen.getByText(NO_FACILITY_PAYOR_PLAN_TO_SAVE_MSG)).toBeInTheDocument()

        }, {timeout: 20000})

      })
    })

    describe("Delete", ()=>{

      it("Displays warning message if plan with an active rate associated with it is unchecked for deletion", async ()=>{

        axiosReadHelperModule.axiosReadHelper.mockResolvedValueOnce(
            Promise.resolve({
              entity: facilityPayors,
              hasErrors: false
            }));

        render(
            // @ts-ignore
            <Provider store={setupStore(initialReduxState.fullState)}>
              <PreselectPayorsPlan {...props} />
            </Provider>
        );

        const user = userEvent.setup();
        const planCheckbox = await screen.findByLabelText('ALL');
        expect(planCheckbox).toBeInTheDocument();
        expect(planCheckbox).toBeChecked();
        const activeRateIndicator = await screen.findByTestId(`plan-1-active-rates`);
        expect(activeRateIndicator).toBeInTheDocument();
        await user.click(planCheckbox!);
        expect(planCheckbox).not.toBeChecked();
        const activeRatesWarning = await screen.findByTestId(`plan-1-active-rates-warning`);
        expect(activeRatesWarning).toBeInTheDocument();

      })
    })

    describe("Update", ()=>{

      const createPayorPlanPromises = require('../../../../../../implementation-specialist/components/implementation-clients/details/preselect-payors-plan/helpers/createPayorPlanPromises')

      it("Does not attempt to update/save anything if user updates inputs then changes back to what they were initially", async ()=>{

        createPayorPlanPromises.mockReturnValueOnce([Promise.resolve(undefined)])

        axiosReadHelperModule.axiosReadHelper.mockResolvedValueOnce(
            Promise.resolve({
              entity: oneFacilityPayor,
              hasErrors: false
            }));

        render(
            // @ts-ignore
            <Provider store={setupStore(initialReduxState.fullState)}>
              <PreselectPayorsPlan {...props} />
            </Provider>
        );

        const user = userEvent.setup();

        const payorOverrideName = await screen.findByTestId(`payor-1-override-name`);
        expect(payorOverrideName).toBeInTheDocument();
        await user.type(payorOverrideName, "test");
        await user.clear(payorOverrideName);

        const payorOverrideCode = await screen.findByTestId(`payor-1-override-code`);
        expect(payorOverrideCode).toBeInTheDocument();
        await user.type(payorOverrideCode, "test");
        await user.clear(payorOverrideCode);

        const planOverrideName = await screen.findByTestId(`plan-1-override-name`);
        expect(planOverrideName).toBeInTheDocument();
        await user.type(planOverrideName, "test");
        await user.clear(planOverrideName);

        const planOverrideCode = await screen.findByTestId(`plan-1-override-code`);
        expect(planOverrideCode).toBeInTheDocument();
        await user.type(planOverrideCode, "test");
        await user.clear(planOverrideCode);

        await waitFor(async () => {

          const saveBtn = await screen.findByTestId('payor-plan-save-btn');
          expect(saveBtn).toBeInTheDocument();
          await user.click(saveBtn);

          expect(createPayorPlanPromises).toHaveBeenCalledWith([
                {
                  "cfgPayorId": 1,
                  "cfgPayorName": "6 Degrees Health",
                  "clientFacilityId": 110343,
                  "facilityPayorCode": "",
                  "facilityPayorId": 1,
                  "facilityPayorName": "",
                  "facilityPayorPlans": [
                    {
                      "cfgPayorPlanId": 1,
                      "cfgPayorPlanName": "ALL",
                      "clientFacilityId": 110343,
                      "facilityPayorId": 1,
                      "facilityPayorLocRateLos": [
                        {
                          "effectiveDate": "2023-01-01",
                          "entryType": "payer",
                          "facilityLevelOfCareId": 5352,
                          "facilityPayorLocRateLosId": 5930,
                          "facilityPayorPlanId": 1,
                          "isCovered": false,
                          "losDays": null,
                          "pdrRate": 0.03
                        }
                      ],
                      "facilityPayorPlanCode": "",
                      "facilityPayorPlanId": 1,
                      "facilityPayorPlanName": ""
                    }
                  ],
                  "inNetwork": true
                },
              ]
          )
          expect(screen.getByText(NO_FACILITY_PAYOR_PLAN_TO_SAVE_MSG)).toBeInTheDocument()

        }, {timeout: 30000})


      })

    })

  })

  describe("Rainy Day", ()=>{

    describe("Error/warning messages", ()=>{

      test("No facilities set up for client", async ()=>{

        axiosReadHelperModule.axiosReadHelper.mockResolvedValueOnce(
            Promise.resolve({
              entity:{
                facilityPayors: []
              },
              hasErrors: false
            }));

        render(
            // @ts-ignore
            <Provider store={setupStore(initialReduxState.noFacilities)}>
              <PreselectPayorsPlan {...props} />
            </Provider>
        );

        await waitFor(()=>{
          expect(screen.getByText(NO_FACILITY_SET_UP_ERR_MSG)).toBeInTheDocument();
        }, {timeout: 20000})

      })

      test("Facility Payors and Plans HTTP GET Request Failure", async ()=>{

        const httpReqErrMsg = "Some Error Message"

        axiosReadHelperModule.axiosReadHelper.mockResolvedValueOnce(
            Promise.resolve({
              entity:{
                facilityPayors: []
              },
              hasErrors: true,
              errorMessage: httpReqErrMsg
            }));

        render(
            // @ts-ignore
            <Provider store={setupStore(initialReduxState.fullState)}>
              <PreselectPayorsPlan {...props} />
            </Provider>
        );

        await waitFor(()=>{
          expect(screen.getByText(FACILITY_PAYOR_PLAN_LOADING_FAILURE_ERR_MSG)).toBeInTheDocument();
        }, {timeout: 20000})

      })

    })
  })
})

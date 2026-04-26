import {Provider} from 'react-redux';
import { cleanup, fireEvent, render, waitFor} from '@testing-library/react';

import {setupStore} from '../../../../../../shared/state/store';
import OperatingCosts from 'src/implementation-specialist/components/implementation-clients/details/operating-costs/operating-costs-view';
import { singleRiskAssessmentConfigurationResponse } from 'src/mock-data/risk-assessment/operating-costs-mock-responses';
import { initialState } from 'src/mock-data/risk-assessment/operating-costs-state';

jest.setTimeout(50000)

jest.mock('../../../../../../shared/service/axios-read-helper', ()=> (
    {
      'axiosReadHelper': jest.fn()
    }))
jest.mock('../../../../../../implementation-specialist/components/implementation-clients/details/preselect-payors-plan/helpers/createPayorPlanPromises', ()=> jest.fn())
  
describe('Risk Assessment Operating Costs', ()=>{

    const axiosReadHelperModule = require('../../../../../../shared/service/axios-read-helper')

    beforeEach(() => {
        axiosReadHelperModule.axiosReadHelper.mockClear();
    });

    afterEach(()=>{
        cleanup();
    })

    describe("Loads client default", ()=>{

    it("Should have client default displayed Client Default selection", async ()=>{

        axiosReadHelperModule.axiosReadHelper.mockResolvedValueOnce(
            Promise.resolve({
                entity: singleRiskAssessmentConfigurationResponse,
                hasErrors: false
            }));

        const screen = render(
            // @ts-ignore
            <Provider store={setupStore(initialState)}>
                <OperatingCosts />
            </Provider>
        );

        const searchInput = await screen.findByTestId("operating-cost-facility-select")
        const buttons = await screen.findAllByRole("button")

        const ipBedCapacity = await screen.findByTestId("ip-bed-capacity")
        const opBedCapacity = await screen.findByTestId("op-bed-capacity")

        const ipMonthlyCost = await screen.findByTestId("ip-monthly-cost")
        const opMonthlyCost = await screen.findByTestId("op-monthly-cost")

        const ipCostPerBed = await screen.findByTestId("ip-cost-per-unit")
        const opCostPerBed = await screen.findByTestId("op-cost-per-unit")

        const variableCostPct = await screen.findByTestId("variable-cost-pct")

        await waitFor(async () => {
                expect(searchInput).toHaveValue("1000")
                expect(buttons[0]).toHaveTextContent("Client Default")

                expect(ipBedCapacity.textContent).toEqual("100")
                expect(opBedCapacity.textContent).toEqual("100")

                expect(ipMonthlyCost.textContent).toEqual("10000")
                expect(opMonthlyCost.textContent).toEqual("10000")

                expect(ipCostPerBed.textContent).toEqual("3.33")
                expect(opCostPerBed.textContent).toEqual("3.33")

                expect(variableCostPct.textContent).toEqual("33")
            }, {timeout: 20000})
        })
    })
})
  
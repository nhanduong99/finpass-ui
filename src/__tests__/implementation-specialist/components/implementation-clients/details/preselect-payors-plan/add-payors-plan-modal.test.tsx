import {cleanup, render, screen, waitFor} from '@testing-library/react';
import * as initialReduxState
  from '../../../../../../mock-data/preselect-payors-plan/initialReduxState';
import {Provider} from 'react-redux';
import {setupStore} from '../../../../../../shared/state/store';
import React from 'react';
import {
  AddPayorsPlanModal
} from '../../../../../../implementation-specialist/components/implementation-clients/details/preselect-payors-plan/add-payors-plan-modal';
import formik from 'formik';

describe('AddPayorsPlanModal', ()=>{

  beforeEach(()=>{
    jest.clearAllMocks();
  })
  afterEach(()=>{
    cleanup();
  })

  it("Displays neither payors nor plans initially", async ()=>{

    jest.mock('formik', ()=>({
      useFormik: jest.fn()
    }));

    const formik = require('formik');

    formik.useFormik.mockImplementation(()=>({
      values: {}
    }))

    render(
        // @ts-ignore
        <Provider store={setupStore(initialReduxState.fullState)}>
          <AddPayorsPlanModal
              open={true}
              currentFacilityId={1}
              preselectPayorPlanFormik={formik.useFormik()}
              initFacilityPayorAndPlans={{}}
              handleModalActionButtonOnClick={()=>{}}
          />
        </Provider>
    );

    await waitFor(()=>{
      expect(screen.queryByTestId("modal-payor-plan-group")).not.toBeInTheDocument()
    })

  })

})
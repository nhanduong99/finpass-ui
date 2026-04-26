import {cleanup, render, screen} from '@testing-library/react';
import {Provider} from 'react-redux';
import {setupStore} from '../../../../../../shared/state/store';
import React from 'react';
import PESScriptView
  from '../../../../../../implementation-specialist/components/implementation-clients/details/pes-script/pes-script-view';
import * as initialReduxState
  from '../../../../../../mock-data/pes-scripts/initialReduxState';
import userEvent from '@testing-library/user-event';

jest.mock('../../../../../../shared/service/axios-read-helper', () => (
    {
      'axiosReadHelper': jest.fn(),
    }));
jest.mock('../../../../../../shared/service/axios-save-helper', () => (
    {
      'axiosSaveHelper': jest.fn(),
    }));
jest.setTimeout(50000);

describe('PESScriptView', () => {

  const axiosReadHelperModule = require(
      '../../../../../../shared/service/axios-read-helper');
  const axiosSaveHelperModule = require(
      '../../../../../../shared/service/axios-save-helper');

  beforeEach(() => {
    axiosReadHelperModule.axiosReadHelper.mockClear();
  });

  afterEach(() => {
    cleanup();
  });

  describe("Save PES Script", ()=>{

    it('Saves PES script config to the correct client/facility : FPS-7975', async () => {

      /**
       * Using mockResolvedValue to cover all axiosReadHelper mock responses
       * causes a weird state issue. So we are mocking the resolved values
       * separately as a workaround.
       * */

      axiosReadHelperModule.axiosReadHelper.mockResolvedValueOnce(
          Promise.resolve({
            entity: [],
            hasErrors: false,
          })).mockResolvedValueOnce(Promise.resolve({
        entity: [],
        hasErrors: false,
      })).mockResolvedValueOnce(Promise.resolve({
        entity: [],
        hasErrors: false,
      })).mockResolvedValue(Promise.resolve({
        entity: [],
        hasErrors: false,
      }));

      axiosSaveHelperModule.axiosSaveHelper.mockResolvedValueOnce(
          Promise.resolve({
            entity: {
              'pesScriptId': 1,
              'clientId': 100991,
              'facilityId': null,
              'scriptUrl': 'www.test.com',
              'createUserId': 'finpay-qa-admin@finpay.net',
              'createDt': '2024-06-19T06:34:52.406Z',
              'lastUpdateUserId': 'finpay-qa-admin@finpay.net',
              'lastUpdateDt': '2024-06-19T06:34:52.406Z',
              'riskClassId': 1,
              'clientFacility': null,
              'client': {
                'clientId': 100991,
                'clientName': 'Mann, Lang and Mann Api',
              },
              'riskClass': {
                'riskClassId': 1,
                'riskClassName': 'Risk Class 1: Self Pay',
              },
            },
            hasErrors: false,
          }),
      );

      render(
          // @ts-ignore
          <Provider store={setupStore(initialReduxState.fullState)}>
            <PESScriptView/>
          </Provider>,
      );

      const user = userEvent.setup();

      //Click dropdown
      const clientFacilityDropDown = await screen.findByLabelText(
          'Mann, Lang and Mann Api');
      expect(clientFacilityDropDown).toBeInTheDocument();
      await user.click(clientFacilityDropDown);

      //Select facility option
      const facilityListOption = await screen.findByTestId('facility-100983');
      expect(facilityListOption).toBeInTheDocument();
      await user.click(facilityListOption);

      expect(clientFacilityDropDown).toBeInTheDocument();
      await user.click(clientFacilityDropDown);

      //Select client option
      const clientListOption = await screen.findByTestId('client-100991');
      expect(clientListOption).toBeInTheDocument();
      await user.click(clientListOption);

      //Make sure the component state is correct by checking get request url
      expect(axiosReadHelperModule.axiosReadHelper).toHaveBeenLastCalledWith({
        dataId: -2,
        url: `clients/v2/client/100991/pes-script?facilityId=null`,
      });

      //Add new pes script
      const addScriptBtn = await screen.findByRole('button',
          {name: 'Add New PES Script'});
      expect(addScriptBtn).toBeInTheDocument();
      expect(addScriptBtn).toBeEnabled();
      await user.click(addScriptBtn);

      const urlInput = await screen.findByPlaceholderText('Script URL');
      expect(urlInput).toBeInTheDocument();
      await user.type(urlInput, 'www.test.com');

      const riskClassInput = await screen.findByText("Select Risk Class")
      expect(riskClassInput).toBeInTheDocument();
      await user.click(riskClassInput)

      const riskClassOption = await screen.findByTestId(
          `risk-class-drop-down-risk-class-1`)
      expect(riskClassOption).toBeInTheDocument();
      await user.click(riskClassOption)

      const addBtn = await screen.findByRole('button', {name: 'Add'});
      expect(addBtn).toBeInTheDocument();
      expect(addBtn).toBeEnabled();
      await user.click(addBtn);

      expect(axiosSaveHelperModule.axiosSaveHelper).toHaveBeenCalledWith({
        dataId: -2,
        url: `clients/v2/client/100991/pes-script`,
        dataToSave: {
          'riskClassId': 1,
          'scriptUrl': 'www.test.com',
          'facilityId': null,
        },
        isPatch: false,
      });

    });
  })

});
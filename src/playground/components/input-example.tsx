import { TextField } from '@finpay-development/shared-components';
import { AccountCircle } from '@mui/icons-material';
import { Grid, MenuItem } from '@mui/material';
import React from 'react';

import { useInputState } from '../../shared/Hooks/use-input-state';

const symptoms = [
  {
    value: 'Headache',
    label: 'Headache',
  },
  {
    value: 'Numbness',
    label: 'Numbness',
  },
  {
    value: 'Short of breath',
    label: 'Short of breath',
  },
  {
    value: 'Stomach pain',
    label: 'Stomach pain',
  },
];

function InputExammples() {
    const [firstName, setFirstName] = useInputState('');
    const [lastName, setLastName] = useInputState('');
    const [symptom, setSymptom] = useInputState('');

    function validate(value: any) {
      return value !== '';
    }

    return  (
      <div>
        <Grid container spacing={3}>
          <Grid xs={12} sm={6} md={3} item>
            <TextField
              error={'This field has an error'}
              label="First Name"
              name="firstName"
              onChange={setFirstName}
              onBlur={() => validate(firstName)}
              placeholder="e.g. John"
              helperText="Enter your first name"
              startAdornment={<AccountCircle />}
              />
          </Grid>
          <Grid xs={12} sm={6} md={3} item>
            <TextField
              error={false}
              label="Last Name"
              name="lastName"
              onChange={setLastName}
              onBlur={() => validate(lastName)}
              placeholder="e.g. Smith"
              helperText="Enter your last name"
              />
          </Grid>
          <Grid xs={12} sm={6} md={3} item>
            <TextField
              select={true}
              required={true}
              error={false}
              label="Symptom"
              name="symptom"
              onChange={setSymptom}
              onBlur={() => validate(symptom)}
              helperText="Choose a symptom">

            {symptoms.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
          ))}
              </TextField>
          </Grid>
        </Grid>

      </div>)
}

export default InputExammples;

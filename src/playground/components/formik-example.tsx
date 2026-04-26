import { Button, RadioGroup, TextField } from '@finpay-development/shared-components';
import { AccountCircle } from '@mui/icons-material';
import { Grid } from '@mui/material';
import { Form, Formik } from 'formik';
import React, { useState } from 'react';
import * as Yup from 'yup';
import CheckboxGroup from '../../shared/components/checkbox-group';

import { checkboxData, radioButtonData } from './../component-examples-data';

function TestForm() {
  const [direction, setDirection] = useState<"row" | "column">("row");

  const initialValues = {
    firstName: "",
    lastName: "bbb",
    email: "aaa@bbb.com",
    toggle: true,
    jsFrameworks: ["React", "Angular"],
    mood: "happy",
  };

  // Schema Based Validation
  const validationSchema = Yup.object({
    firstName: Yup.string()
      .max(15, "Must be 15 characters or less")
      .required("Required"),
    lastName: Yup.string()
      .max(20, "Must be 20 characters or less")
      .required("Required"),
    email: Yup.string().required("Required").email("Invalid email address"),
  });

  function setError(formik: any, fieldName: string) {
    return formik.touched[fieldName] && formik.errors[fieldName]
      ? formik.errors[fieldName]
      : "";
  }

  return (
    <>
      <h1>Friend List</h1>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values) => alert(JSON.stringify(values, null, 2))}
      >
        {(formik) => (
          <Form>
            <Grid container spacing={3}>
              <Grid xs={12} sm={6} md={3} item>
                <TextField
                  error={setError(formik, "firstName")}
                  label="First Name"
                  name="firstName"
                  value={formik.values.firstName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  // {...formik.getFieldProps('firstName')} // 👆 or use this and remove 'name', 'value, 'onChange' and 'onBlur' above, as a shortcut
                  placeholder="e.g. John"
                  helperText="Enter your first name"
                  startAdornment={<AccountCircle />}
                />
              </Grid>
              <Grid xs={12} sm={6} md={3} item>
                <TextField
                  error={setError(formik, "lastName")}
                  label="Last Name"
                  name="lastName"
                  value={formik.values.lastName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  // {...formik.getFieldProps('lastName')} // 👆 or use this and remove 'name', 'value, 'onChange' and 'onBlur' above, as a shortcut
                  placeholder="e.g. Smith"
                  helperText="Enter your last name"
                  startAdornment={<AccountCircle />}
                />

              </Grid>
              <Grid xs={12} sm={6} md={3} item>
                <TextField
                  error={setError(formik, "email")}
                  label="Email"
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  // {...formik.getFieldProps('email')} // 👆 or use this and remove 'name', 'value, 'onChange' and 'onBlur' above, as a shortcut
                  placeholder="e.g. John.Smith@finpay.net"
                  helperText="Enter Email"
                  startAdornment={<AccountCircle />}
                />
              </Grid>
            </Grid>

            <h3>Is Formik Awesome?</h3>

            <div className="mt-6">
              <CheckboxGroup
                name="jsFrameworks"
                idField="id"
                labelField="name"
                data={checkboxData}
                direction={direction}
                formik={formik}
              />
              <RadioGroup
                data={radioButtonData}
                name="mood"
                direction={direction}
                formik={formik}
              />
              <p>
                <span onClick={() => setDirection("row")}>Horizontal</span> |{" "}
                <span onClick={() => setDirection("column")}>Vertical</span>
              </p>
            </div>

            <div>
              <Button
                type="primary"
                isSubmitButton
                marginRight={2}
                marginTop={8}
                disabled={!formik.isValid}
              >
                Submit
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
}

export default TestForm;

import React from "react";
import { Grid, Paper } from "@mui/material";
import { Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { Hub } from "@aws-amplify/core";
import FppHeader from "../../shared/components/header";
import "./login.scss";

function InitUser() {
  function handleBacktoLogin() {
    Hub.dispatch("UI Auth", {
      event: "AuthStateChange",
      message: "signin",
    });
  }

  return (
    <div className="page-container login-container" slot="require-new-password">
      <FppHeader showLinks={false} />
      <main>
        <div className="content fullwidth loginflow">
          <Grid container alignContent="center" justifyContent="center">
            <Paper>
              <Grid
                container
                direction="column"
                alignContent="center"
                justifyContent="center"
                spacing={2}
              >
                <Grid item>
                  <Typography className="mb-6" variant="h1">
                    Create New Password
                  </Typography>
                </Grid>
                <Grid item>
                  <span> Init User Experience</span>
                </Grid>
                <Grid item>
                  <Link
                    to=""
                    onClick={handleBacktoLogin}
                    className="forgot-password"
                  >
                    Back to Login
                  </Link>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </div>
      </main>
    </div>
  );
}

export default InitUser;

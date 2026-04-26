import React from "react";
import { Grid, Paper, Box, Typography } from "@mui/material";


function LOSReimbRates() {

  return (
      <Paper>
          <Grid container justifyContent="space-between">
              <Grid>
                  <Box style={{padding: "1.5em"}}>
                      <Typography variant="subtitle2">LOS and Reimbursement Rates</Typography>
                  </Box>
              </Grid>
              <Grid item>
              </Grid>
          </Grid>
      </Paper>
  );
}

export default LOSReimbRates;
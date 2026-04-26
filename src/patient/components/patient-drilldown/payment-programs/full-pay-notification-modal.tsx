import { DialogActionButton, saveCallbackStatus } from '@finpay-development/shared-components';
import NotificationImportantIcon from '@mui/icons-material/NotificationImportant';
import { Dialog, DialogActions, DialogContent, DialogTitle, Grid, Typography } from '@mui/material';
import React from 'react';

interface fullPayDiscountModalProps {
  isOpen: boolean,
  handleCloseCallback: () => void;
}

// this modal displays upon selecting a discount that is > 0% in the 'full pay' tab.
const FullPayDiscountNotificationModal = (props: fullPayDiscountModalProps) => {
  const { isOpen, handleCloseCallback } = props;

  return (
    <Dialog
      className="modal notify-modal"
      scroll="body"
      open={isOpen}
      fullWidth={true}
      maxWidth="md"
      color="error"
    >
      <DialogTitle>
        <span className="title">PFR Discount Reminder</span>
      </DialogTitle>
      <DialogContent >
        <Grid container direction="column" alignItems="center">
          <Grid xs={12} item className="mb-4 mt-2">
            <NotificationImportantIcon color="error" />
          </Grid>
          <Grid xs={12} item className="mb-2">
            <Typography variant="subtitle1">
              Action Needed
            </Typography>
          </Grid>
          <Grid xs={12} item>
            <Typography variant="body1">
              The discount for a full pay is not automatically calculated in the payment charge. Remember to adjust the PFR to account for the full pay discount.
            </Typography>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <DialogActionButton
          isEnabled={true}
          savebuttonText={"Ok"}
          saveStatus={saveCallbackStatus.none}
          executeSave={handleCloseCallback}
          showCancelButton={false}
        />
      </DialogActions>
    </Dialog>
  )
}

export default FullPayDiscountNotificationModal;

import { Button, IconLabel } from '@finpay-development/shared-components';
import AddIcon from '@mui/icons-material/Add';
import MailIcon from '@mui/icons-material/Mail';
import { Divider, Typography } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import React, { useState } from 'react';

import StatusCard from '../../shared/components/cards/status-card';
import SectionCompleteStatus from '../../shared/components/section-complete-status';
import { StatusColors } from '../../shared/enums';
import InputExammples from './input-example';
import ModalExample from './modal-example';
import SnackbarExample from './snackbar-example';

function ComponentExamples() {
  // Portal in general doesn't utilize the makeStyles() function for styling
  // But does here since it's only a temporary component to showcase available components
  // No need to have a separate CSS file just for this.
  const useStyles = makeStyles(() => ({
    root: {},
    components: {
      background: "#F7F7F7",
      padding: "2rem",
    },
    component: {
      marginBottom: "2rem",
      marginTop: "2rem",
    },
    statusCard: {
      maxWidth: "300px",
    },
  }));

  const [isSectionComplete, setIsSectionComplete] = useState(false);

  function handleButtonClick(message: string) {
    alert(message);
  }

  function handleToggleChange(e: Event): void {
    // do something on toggle
  }

  const classes = useStyles();

  return (
    <div className={classes.components}>
      <div className={classes.component}>
        <Typography className="mb-6" variant="h1">
          Snackbar
        </Typography>
        <SnackbarExample />
      </div>

      <Divider />

      <div className={classes.component}>
        <ModalExample />
      </div>

      <Divider />

      <div className={classes.component}>
        <Typography className="mb-6" variant="h1">
          Section 'Completed' status
        </Typography>
        <SectionCompleteStatus
          label="Demographics"
          isComplete={isSectionComplete}
        />
        <Button
          onClick={() => setIsSectionComplete(!isSectionComplete)}
          marginTop={2}
        >
          Toggle Complete
        </Button>
      </div>

      <Divider />

      <div className={classes.component}>
        <InputExammples />
      </div>

      <Divider />

      <div className={classes.component}>
        <Typography className="mb-6" variant="h1">
          Toggle
        </Typography>
      </div>

      <Divider />

      <div className={classes.component}>
        <Typography className="mb-6" variant="h1">
          Buttons
        </Typography>
        <div className="mb-4">
          <Button
            type="primary"
            onClick={() => handleButtonClick("primary button clicked")}
            marginRight={2}
          >
            Primary Button
          </Button>
          <Button
            type="secondary"
            onClick={() => handleButtonClick("secondary button clicked")}
            marginLeft={2}
            marginRight={2}
          >
            Secondary Button
          </Button>
          <Button
            type="danger"
            onClick={() => handleButtonClick("cancel button clicked")}
            marginLeft={2}
            marginRight={2}
          >
            Cancel Button
          </Button>
          <Button
            type="text"
            onClick={() => handleButtonClick("text button clicked")}
            marginLeft={2}
            marginRight={2}
            icon={<AddIcon />}
          >
            Text Button
          </Button>
        </div>
        <div>
          <Button
            type="primary"
            onClick={() => handleButtonClick("primary button clicked")}
            marginRight={2}
            disabled={true}
          >
            Primary Button
          </Button>
          <Button
            type="secondary"
            onClick={() => handleButtonClick("secondary button clicked")}
            marginLeft={2}
            marginRight={2}
            disabled={true}
          >
            Secondary Button
          </Button>
          <Button
            type="danger"
            onClick={() => handleButtonClick("cancel button clicked")}
            marginLeft={2}
            marginRight={2}
            disabled={true}
          >
            Cancel Button
          </Button>
          <Button
            type="text"
            onClick={() => handleButtonClick("text button clicked")}
            marginLeft={2}
            marginRight={2}
            icon={<AddIcon />}
            disabled={true}
          >
            Text Button
          </Button>
        </div>
      </div>

      <Divider />

      <div className={classes.component}>
        <Typography className="mb-6" variant="h1">
          Icon Label
        </Typography>
        <IconLabel icon={<MailIcon />} label="john.doe@finpay.com" />
      </div>

      <Divider />

      <div className={classes.component}>
        <Typography className="mb-6" variant="h1">
          Status Card
        </Typography>
        <div className={classes.statusCard}>
          <StatusCard
            statusText="Status Text"
            statusColor={StatusColors.success}
            title="This is the title"
            subtitle="subitle"
          />
        </div>
      </div>
    </div>
  );
}

export default ComponentExamples;

import { Button } from '@finpay-development/shared-components';
import LockIcon from '@mui/icons-material/Lock';
import WarningRoundedIcon from '@mui/icons-material/WarningRounded';
import { useState } from 'react';

import LockModal from './lock-modal';



export function LocksView() {
  const [inUseModal, setInUseModal] = useState(false);
  const [careRequested, setCareRequested] = useState(false);
  const [requestDenied, setRequestDenied] = useState(false);

  const countdownSeconds = 30;

  const handleInstanceOfCareInUseOk = () => {
    setInUseModal(false);
    setCareRequested(true);
  }

  const handleCareRequestedOk = () => {
    setCareRequested(false);
  }

  const handleDenyRequest = () => {
    setRequestDenied(true);
    setCareRequested(false);
  }

  const handleRequestDeniedClose = () => {
    setRequestDenied(false);
  }

  return (
    <>
      <h2 className="mt-6 ml-6">Test page to open "Instance of Care in use" modal</h2>
      <Button onClick={() => setInUseModal(true)} marginLeft={6} marginTop={6}>Instance of Care In use</Button>

      {inUseModal && <LockModal
        open={inUseModal}
        title="Instance of Care In Use"
        subTitle1="A release request will be sent to [User Name]"
        subTitle2={`Access will be granted in ${countdownSeconds} seconds or less`}
        hasCountdown
        countdownSeconds={countdownSeconds}
        primaryButtonType="primary"
        primaryButtonText="Request Release"
        handlePrimaryButton={handleInstanceOfCareInUseOk}
        secondaryButtonType="secondary"
        secondaryButtonText="Cancel"
        handleSecondaryButton={() => setInUseModal(false)}
        icon={<LockIcon />}
        modalType="info"
        justifyButtons="flex-end"
      />}

      {careRequested && <LockModal
        open={careRequested}
        title="Instance of Care Requested"
        subTitle1="[User Name] requested this record"
        subTitle2={`Access will be granted in ${countdownSeconds} seconds or less`}
        hasCountdown
        countdownSeconds={countdownSeconds}
        primaryButtonType="primary"
        primaryButtonText="Release Record"
        handlePrimaryButton={handleCareRequestedOk}
        secondaryButtonType="danger"
        secondaryButtonText="Deny Request"
        handleSecondaryButton={handleDenyRequest}
        icon={<WarningRoundedIcon />}
        modalType="warning"
        justifyButtons="space-between"
      />}

      <LockModal
        open={requestDenied}
        title="Request Denied"
        subTitle1="[User Name] will retain access to this record"
        primaryButtonType="secondary"
        primaryButtonText="Close"
        handlePrimaryButton={handleRequestDeniedClose}
        icon={<LockIcon />}
        modalType="error"
        justifyButtons="flex-end"
      />
    </>
  );
}

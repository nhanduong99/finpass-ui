import React, { useState } from 'react';
import { Button, Snackbar } from "@finpay-development/shared-components";

function SnackbarExample() {
    const [ snackbarOneOpen, setSnackbarOneOpen ] = useState(false);
    const [ snackbarTwoOpen, setSnackbarTwoOpen ] = useState(false);

    function handleClick(type: string) {
        if (type === 'success') {
            setSnackbarOneOpen(true);
        } else if (type === 'error') {
            setSnackbarTwoOpen(true);
        }
    }

    function handleCloseSnackbar() {
        setSnackbarOneOpen(false);
        setSnackbarTwoOpen(false);
    }

    return (
        <div>
            <Snackbar open={snackbarOneOpen} message="Woohoo, success!" type="success" onClose={handleCloseSnackbar} />
            <Snackbar open={snackbarTwoOpen} message="Oops, an error occurred" type="error" onClose={handleCloseSnackbar} />

            <Button type="secondary" onClick={() => handleClick('success')} marginTop={4} marginRight={4}>Success Snackbar</Button>
            <Button type="secondary" onClick={() => handleClick('error')} marginTop={4}>Error Snackbar</Button>
        </div>
    )
}

export default SnackbarExample;

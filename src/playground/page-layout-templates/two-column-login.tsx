import React from 'react';
import { Grid } from '@mui/material';

import FppFooter from '../../shared/components/footer';
import FppHeader from '../../shared/components/header';

function TwoColumnLogIn() {

    return (
        <div className="page-container">
            <FppHeader showLinks={false} />
            <main className="no-padding">
                <div className="content fullwidth">
                    {/* Note: do proper CSS in external file when creating actual login/sign-up components */}
                    <Grid container style={{ height: '100%', backgroundColor: '#ebebeb' }}>
                        <Grid item container alignContent="center" justifyContent="center" xs={4}>
                            {/* Log in form start */}
                            <div>
                                [Login/Sign up form here]
                            </div>
                            {/* Log in form end */}
                        </Grid>
                        {/* Image to go probably as a background */}
                        <Grid item container alignContent="center" justifyContent="center" xs={8} style={{ backgroundColor: 'silver' }}>Background Image here</Grid>
                    </Grid>
                </div>
            </main>
            <FppFooter />
        </div>
    );
}

export default TwoColumnLogIn;
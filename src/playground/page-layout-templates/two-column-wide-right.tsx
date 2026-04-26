import React from 'react';
import { Grid, Paper } from '@mui/material';

import FppFooter from '../../shared/components/footer';
import FppHeader from '../../shared/components/header';

function TwoColumnWideRight() {

    return (
        <div className="page-container">
            <FppHeader />
            <nav>
                <div className="content">
                    {/* Start Nav Content */}
                    <h3>Menu | Section | Goes | Here</h3>
                    {/* End Nav Content */}
                </div>
            </nav>
            <main>
                <div className="content">
                    <Grid container spacing={2}>
                        <Grid item xs={4}>
                            {/* Start left side */}
                            <Paper>
                                <div className="px-4 py-4">
                                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, dolorem cum quia non iure sint quo vel totam ipsum perspiciatis consequuntur? Eius cumque necessitatibus tempora aspernatur quos, obcaecati quo nihil tenetur sit? Possimus ex molestias accusantium alias! Quae repudiandae ut similique porro reiciendis
                                </div>
                            </Paper>
                            {/* End left side */}
                        </Grid>  
                        <Grid item xs={8}>
                            {/* Start right side */}
                            <Paper>
                                <div className="px-4 py-4">
                                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, dolorem cum quia non iure sint quo vel totam ipsum perspiciatis consequuntur? Eius cumque necessitatibus tempora aspernatur quos, obcaecati quo nihil tenetur sit? Possimus ex molestias accusantium alias! Quae repudiandae ut similique porro reiciendis provident obcaecati facilis animi aliquam fugit recusandae eum facere iusto ea, odio eligendi aliquid quo illum est! Temporibus animi fugiat, incidunt, harum quidem deserunt repellendus inventore Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, dolorem cum quia non iure sint quo vel totam ipsum perspiciatis consequuntur? Eius cumque necessitatibus tempora aspernatur quos, obcaecati quo nihil tenetur sit? Possimus ex molestias accusantium alias! Quae repudiandae ut similique porro reiciendis provident obcaecati facilis animi aliquam fugit recusandae eum facere iusto ea, odio eligendi aliquid quo illum est! Temporibus animi fugiat, incidunt, harum quidem deserunt repellendus inventore
                                </div>
                            </Paper>
                            {/* End right side */}
                        </Grid>   
                    </Grid>    
                    {/* Start Main Content */}
                    {/* <div style={{backgroundColor: 'silver', width: '100%', height: '100%', padding: '2rem', minHeight: '300px'}}></div> */}
                    {/* End Main Content */}
                </div>
            </main>
            <FppFooter />
        </div>
    )
}

export default TwoColumnWideRight;
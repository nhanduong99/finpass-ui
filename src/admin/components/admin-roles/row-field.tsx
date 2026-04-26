import React from 'react';
import { Grid } from '@mui/material';
import { UserRoleAction } from '../../../security/model/user-role';

export interface RowFieldProps {
    items: UserRoleAction[];
}

function RowField(props: RowFieldProps) {

    return (
        <Grid item xs={4}>
            <ul className="data-list">
                {props.items.map((item: UserRoleAction, index) => (
                     <li key={index} className="data-item">
                        {item.value}
                    </li>
                ))}
            </ul>
        </Grid>
  );
}

export default RowField;


import './../../scss/components/_modals.scss';

import { Button } from '@finpay-development/shared-components';
import { Typography } from '@mui/material';
import React, { useState } from 'react';

import FppModal from '../../shared/components/modal';

function ModalExample() {
    const [ open, setOpen ] = useState(false)

    function handleOk() {
        setOpen(false);
    }

    function handleCancel() {
        setOpen(false);
    }

    function handleOpenModal() {
        setOpen(true);
    }

    return  (
      <div>
        <FppModal
            title="Hello World"
            isOpen={open}
            buttons={
                <>
                    <Button type="primary" onClick={handleOk}>Ok</Button>
                    <Button type="secondary" onClick={handleCancel}>Cancel</Button>
                </>
            }>
            <Typography variant="body1" className="mb-6">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt laudantium sapiente at deleniti vel in exercitationem expedita ipsum ea omnis aliquam iste accusantium doloremque est unde, quisquam ex totam culpa aperiam architecto facilis adipisci quo recusandae? Temporibus delectus fugit aut unde debitis, nesciunt harum deserunt, voluptatum est repellendus explicabo? Dicta in id vel deleniti consectetur? Rem doloremque enim labore incidunt provident reprehenderit nostrum quidem similique illo necessitatibus repellendus natus ullam, quam nihil, vel eaque magnam consequuntur nobis odit molestias? A vitae reprehenderit ratione necessitatibus fugiat libero expedita, explicabo veritatis vero aliquid esse hic enim, porro minima sequi autem quod nam!
            </Typography>
        </FppModal>

        <Button type="primary" onClick={handleOpenModal} marginTop={2}>Open Modal</Button>
      </div>)
}

export default ModalExample;

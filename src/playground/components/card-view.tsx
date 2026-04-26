import React from 'react';
import '../../App.scss';
import logo from '../../logo.svg';
import Button from '@mui/material/Button';


function CardView() {
  return (
    <div className="App">
      <h3>Scss Test</h3>
      <div className="img-card">
        <img className="img" src={logo} alt="logo"/>
        <div className="card-body">
          <div className="card-title">Next Steps</div>
          <div className="card-text">
            <p>If you see this, then everything is set up</p>
           
            <p>Next steps will set up the component library</p>
          </div>
        </div>
      </div>
      <h3>Material Test</h3>
      <Button color="primary">Test material</Button>
    </div>
 );
}

export default CardView;

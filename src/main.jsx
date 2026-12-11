import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import './app.css';
import Navigation from '../components/Nav';
import Foot from '../components/Foot';

ReactDOM.createRoot(document.getElementById('nav')).render(
  <StrictMode>
    <Navigation />
  </StrictMode>,
);

ReactDOM.createRoot(document.getElementById('main')).render(
  <StrictMode>

  </StrictMode>,
);

ReactDOM.createRoot(document.getElementById('footer')).render(
  <StrictMode>
    <Foot />
  </StrictMode>,
);

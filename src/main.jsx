import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import './app.css';
import Navigation from '../components/Nav';
import Foot from '../components/Foot';
import Home from '../components/Home';
// import Projects from '../components/Projects';
// import { createRoot } from 'react-dom/client';
import Friends from '../components/Peeps';


ReactDOM.createRoot(document.getElementById('nav')).render(
  <StrictMode>
    <Navigation />
  </StrictMode>,
);

ReactDOM.createRoot(document.getElementById('main')).render(
  <StrictMode>
   <Friends />
  </StrictMode>
);

ReactDOM.createRoot(document.getElementById('footer')).render(
  <StrictMode>
    <Foot />
  </StrictMode>,
);

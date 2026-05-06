import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate
} from 'react-router-dom';

import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Makepayment from './components/Makepayment';
import Viewdetails from './components/Viewdetails';
import AboutUs from './components/Aboutus';
import ContactMe from './components/Contact';
import FinancingForm from './components/Financing';

function App() {
  const navigate = useNavigate();

  return (
    <div className="App body">
      <header className="App-header">
       
      </header>

      <Routes>
        <Route path="/" element={<Getproduct />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/Signin" element={<Signin />} />
        <Route path="/addproduct" element={<Addproduct />} />
        <Route path="/makepayment" element={<Makepayment />} />
        <Route path="/Viewdetails" element={<Viewdetails />} />
        <Route path='/Aboutus' element= {<AboutUs/>} />
        <Route path='/Contactus' element ={<ContactMe/>} />
        <Route path='/Financing' element={<FinancingForm/>}/>
      </Routes>
    </div>
  );
}

function MainApp() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}

export default MainApp;
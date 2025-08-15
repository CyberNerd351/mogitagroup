import { useState, useEffect } from 'react';
import './App.css';
import SignUp from './components/SignUp';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import SignIn from './components/SignIn';
import AddProducts from './components/AddProducts';
import GetProducts from './components/GetProducts';
import MakePayments from './components/MakePayments';
import { Carousel, Navbar } from 'react-bootstrap';
import AboutUs from './components/AboutUs';
import { FaQ } from 'react-icons/fa6';
import FAQ from './components/FAQ';
import ContactSupport from './components/ContactSupport';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import SiteMap from './components/SiteMap';
import MogitaChatAssistant from './components/MogitaChatAssistant';
import MogitaCarousel from './components/MogitaCarousel';
import Mission from './components/Mission';
import ReturnsPolicy from './components/ReturnsPolicy';
import ShippingInfo from './components/ShippingInfo';


function App() {
  
  return (
    <div className="App">
      
      <Router>
        <header className={`App-header `}>
          {/* <h1 className="logo-title">Mogita Group</h1> */}
        </header>

        <Routes>
          <Route path='/signup' element={<SignUp/>}/>
          <Route path='/signin' element={<SignIn/>}/>
          <Route path='/addproducts' element={<AddProducts/>}/>
          <Route path='/' element={<GetProducts/>}/>
          <Route path='/makepayments' element={<MakePayments/>}/>
          <Route path='/navbar' element={<Navbar/>}/>
          <Route path='/aboutus' element={<AboutUs/>}/>
          <Route path='/faqs' element={<FAQ/>}/>
          <Route path='/contactsupport' element={<ContactSupport/>}/>
          <Route path='/footer' element={<Footer/>}/>
          <Route path='/privacypolicy' element={<PrivacyPolicy/>}/>
          <Route path='/termsofservice' element={<TermsOfService/>}/>
          <Route path='/sitemap' element={<SiteMap/>}/>
          <Route path='/chatassistant' element={<MogitaChatAssistant/>}/>
          <Route path='/carousel' element={<MogitaCarousel/>}/>
          <Route path='/mission' element={<Mission/>}/>
          <Route path='/returnspolicy' element={<ReturnsPolicy/>}/>
          <Route path='/shippinginfo' element={<ShippingInfo/>}/>

        </Routes>
      </Router>
    </div>
  );
}

export default App;
import { Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import GuestLayout from './components/guestLayout/GuestLayout';
import Home from './components/guestLayout/Home';
import About from './components/guestLayout/About';
import Services from './components/guestLayout/Services';
import Contact from './components/guestLayout/Contact';
import Register from './components/guestLayout/Register';
import Login from './components/guestLayout/Login';
import AdminLayout from './components/adminLayout/AdminLayout';
import Items from './components/adminLayout/Items';
import UserLayout from './components/userLayout/UserLayout';
import ViewItem from './components/userLayout/ViewItem';
import Profile from './components/userLayout/Profile';
import ChangePassword from './components/guestLayout/ChangePassword';
import ForgotPassword from './components/guestLayout/ForgotPassword';




function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/' element={<GuestLayout />}>
          <Route index element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register" element={<Register/>} />
          <Route path="/login" element={<Login/>}/>
        </Route>

        

        <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Items />} />
        <Route path="/admin/items" element={<Items/>} />
       </Route>


       <Route path="/user" element={<UserLayout/>}>
       <Route index element={<ViewItem/>} />
       <Route path="/user/viewitem" element={<ViewItem/>} />
       
       
       </Route>
        <Route path="/changepassword" element={<ChangePassword/>} />
        <Route path="/forgotpassword" element={<ForgotPassword/>} />
        <Route path="/profile" element={<Profile/>} />

        
        

      </Routes>
    </div>
  );
}

export default App;
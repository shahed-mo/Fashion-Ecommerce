import { Route, Routes} from "react-router-dom";

import Home from "./Component/Home/Home"
import Products from "./Component/Products/Products"
import './App.css';
import BasicExample from "./Component/Navbar/Navbar";
import Cart from "./Component/Cart/Cart";
import Checkout from "./Component/Checkout/Checkout";
import Wishlist from "./Component/wishlist/Wishlist";
import Profile from "./Component/profile/Profile";
import ProductDetails from "./Component/Products/ProductDetails";
import About from "./Component/about/About"
import Contact from "./Component/contact/Contact";
import Requister from "./Component/Authntication/Requister";
import Login from "./Component/Authntication/Login";
import RequiredLogin from "./Component/Authntication/RequiredLogin";
import Notification from "./Component/Notification/Notification";
const App = () => {
  return (
    <div className="app ">
    <Routes>
      <Route path="/" element={<BasicExample />} >
        <Route index element={<Home />} />
        <Route path="home" element={<Home />} />
        <Route path="products" element={<RequiredLogin><Products /></RequiredLogin>} />
        <Route path="products/:id" element={<RequiredLogin><ProductDetails/></RequiredLogin>}/>
        <Route path="cart" element={<RequiredLogin><Cart/></RequiredLogin>} />
        <Route path="checkout" element = {<RequiredLogin><Checkout/></RequiredLogin>}/>
        <Route path="profile" element={<RequiredLogin><Profile/></RequiredLogin>}/>
        <Route path="favorite" element={<RequiredLogin><Wishlist/></RequiredLogin>}/>
        <Route path="about" element={<About/>}/>
        <Route path="contact" element={<Contact/>}/>
        <Route path="login" element={<Login/>}/>
        <Route path="register" element={<Requister/>}/>
        <Route path="*" element={<h1 className="text-center text-3xl text-border-2 font-bold py-10
          mt-20 text-on-surface ">404 Not Found <span>🥲</span></h1>} />
      </Route>
    </Routes>  
    <Notification/>
    </div>
  )
}

export default App
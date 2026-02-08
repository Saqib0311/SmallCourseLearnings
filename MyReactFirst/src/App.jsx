import {BrowserRouter} from "react-router-dom"
import {Routes,Route} from "react-router-dom"
import MyNavbar from "./components/Navbar";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Payment from "./pages/Payment";
function App(){
return ( <> 
<MyNavbar />
<BrowserRouter>
<Routes>
    <Route path="/navbar" element={<MyNavbar/>}/>
    <Route path="/home" element={<Home/>} />
    <Route path="/about" element={<About/>} />
    <Route path="/contact" element={<Contact/>} />
    <Route path="/services" element={<Sevices/>} />
    <Route path="/payment" element={<Payment/>} />
    </Routes>
</BrowserRouter>
    </> )
}
export default App;
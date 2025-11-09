import {BrowserRouter,Route,Routes} from "react-router-dom"
import Header from "./components/Header"
import BlogsList from "./components/BlogsList"
import About from "./components/About"
import Contact from "./components/Contact"
import BlogItemDetailsWrapper from "./components/BlogItemDetailsWrapper"
import NotFound from "./components/NotFound"
import "./App.css"

const App=()=>{
    return(
        <div className="app-container">
            <BrowserRouter>
                <Header/>
                <Routes>
                    <Route exact path="/" element={<BlogsList/>}/>
                    <Route exact path="/about" element={<About/>}/>
                    <Route exact path="/contact" element={<Contact/>}/>
                    <Route exact path="/blogs/:id" element={<BlogItemDetailsWrapper/>}/>
                    <Route  path="*" element={<NotFound/>}/>
                </Routes>
            </BrowserRouter>
        </div>
    )
}

export default App
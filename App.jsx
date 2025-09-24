import React from "react";
import Header from './components/Header';
import Footer from './components/Footer';
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Login from "./pages/Login";
import Aws from "./pages/Aws";
import Cloud from "./pages/Cloud";
import { BrowserRouter as Router, Routes,  Route} from "react-router-dom";
function App() {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login/:userId" element={<Login />} />
          <Route path="/courses" element={<Courses />} >
          <Route path="aws" element={<Aws />}/>
          <Route path="cloud" element={<Cloud />} />
        </Route>
        </Routes>
        <Footer />
      </Router>
    </>
  );
}
export default App;
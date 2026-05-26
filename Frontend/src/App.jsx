import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home.jsx';
import Navbar from './Navbar.jsx';
import Footer from './footer.jsx';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App;
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Historia from './pages/Historia';
import Cultura from './pages/Cultura';
import Territorio from './pages/Territorio';
import Resistencia from './pages/Resistencia';
import Referencias from './pages/Referencias';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/historia" element={<Historia />} />
            <Route path="/cultura" element={<Cultura />} />
            <Route path="/territorio" element={<Territorio />} />
            <Route path="/resistencia" element={<Resistencia />} />
            <Route path="/referencias" element={<Referencias />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

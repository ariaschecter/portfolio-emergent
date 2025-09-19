import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import Header from './components/Header';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import HomeIntegrated from './pages/HomeIntegrated';
import Portfolio from './pages/Portfolio';
import Awards from './pages/Awards';
import Blog from './pages/Blog';
import ContactIntegrated from './pages/ContactIntegrated';
import { Toaster } from './components/ui/toaster';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const testBackendConnection = async () => {
    try {
      const response = await axios.get(`${API}/`);
      console.log('✅ Backend connected:', response.data.message);
    } catch (e) {
      console.error('❌ Backend connection failed:', e.message);
    }
  };

  useEffect(() => {
    testBackendConnection();
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomeIntegrated />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/awards" element={<Awards />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<ContactIntegrated />} />
            </Routes>
          </main>
          <Footer />
          <BackToTop />
          <Toaster />
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
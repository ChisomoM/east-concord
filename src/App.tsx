import LandingPage from './(public)/landing/LandingPage'
import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop'
import { Toaster } from 'sonner';


function App() {
  return (
    <>
    <ScrollToTop/>
    <Routes>
      <Route path="/" element={<LandingPage />} />
    </Routes>
    <Toaster position="top-right" richColors />
    </>
  );
}

export default App

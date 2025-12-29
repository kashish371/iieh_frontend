import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

// Shared Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import axios from 'axios';

// Page Components
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import CourseDetail from './pages/CourseDetail';

// 1. Scroll Restoration: Important for multi-page feel
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// 2. Your specific Enquiry Modal with Form Logic



const EnquiryModal = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobileno:'',
    email: '',
    course: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      // In MERN, your backend usually runs on port 5000
      const response = await axios.post('https://iieh-backend.onrender.com/api/enquiry', formData);
      
      if (response.status === 200) {
        setStatus('success');
        setTimeout(() => {
          document.getElementById('enquiry_modal').close();
          setStatus('idle');
          setFormData({ name: '', mobileno:'', email: '', course: '', message: '' }); // Reset form
        }, 2000);
      }
    } catch (error) {
      console.error("Connection to backend failed:", error);
      setStatus('error');
      // For now, let's simulate success so you can see the UI feedback
      // Remove this timeout once your backend is ready!
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <dialog id="enquiry_modal" className="modal modal-bottom sm:modal-middle">
      <div className="modal-box border border-primary/20 bg-base-200">
        <h3 className="font-bold text-2xl mb-4 text-primary">Course Enquiry</h3>
        
        {status === 'success' ? (
          <div className="alert alert-success">
            <span>Enquiry sent successfully! Our team will contact you.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="form-control">
              <input 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                type="text" 
                placeholder="Your Name" 
                className="input input-bordered" 
                required 
              />
            </div>
            <div className="form-control">
              <input 
                name="mobileno" 
                value={formData.mobileno} 
                onChange={handleChange} 
                type="number" 
                placeholder="Mobile no." 
                className="input input-bordered" 
                required 
              />
            </div>
            <div className="form-control">
              <input 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                type="email" 
                placeholder="Email Address" 
                className="input input-bordered" 
                required 
              />
            </div>
            <div className="form-control">
              <select 
                name="course" 
                value={formData.course} 
                onChange={handleChange} 
                className="select select-bordered w-full" 
                required
              >
                <option value="" disabled>Interested Course?</option>
                <option value="CEH">CEH (Certified Ethical Hacker)</option>
                <option value="Security+">Security+ (CompTIA)</option>
              </select>
            </div>
            <div className="form-control">
              <textarea 
                name="message" 
                value={formData.message} 
                onChange={handleChange} 
                className="textarea textarea-bordered h-24" 
                placeholder="Your message..."
              ></textarea>
            </div>
            <div className="modal-action">
              <button className="btn btn-ghost" type="button" onClick={() => document.getElementById('enquiry_modal').close()}>Cancel</button>
              <button 
                type="submit" 
                className={`btn btn-primary px-10 ${status === 'loading' ? 'loading' : ''}`}
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Sending...' : 'Send Enquiry'}
              </button>
            </div>
            {status === 'error' && (
              <p className="text-error text-xs mt-2">Server connection failed. (Backend not found)</p>
            )}
          </form>
        )}
      </div>
    </dialog>
  );
};
// 3. Main Application Component
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-base-300 transition-all duration-500" data-theme="night">
        <ScrollToTop />
        
        {/* Navigation - Enquire button inside triggers the modal below */}
        <Navbar />
        
        <main className="min-h-[80vh]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Dynamic Route: handles /course/ceh and /course/security-plus */}
            <Route path="/course/:id" element={<CourseDetail />} />
            
            {/* 404 Route */}
            <Route path="*" element={
              <div className="flex flex-col items-center justify-center min-h-[70vh]">
                <h1 className="text-9xl font-black text-primary/10">404</h1>
                <p className="text-xl -mt-10 mb-8 italic">Unauthorized Access to this Endpoint.</p>
                <button className="btn btn-primary btn-outline" onClick={() => window.location.href="/"}>Return Home</button>
              </div>
            } />
          </Routes>
        </main>

        <Footer />
        
        {/* Global Components placed at bottom for layer management */}
        <EnquiryModal />
      </div>
    </Router>
  );
}

export default App;
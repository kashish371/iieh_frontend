import { useState } from 'react';
import axios from 'axios';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    subject: '',
    mobileno:'',
    email:'',
    message: ''
  });

  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await axios.post('https://iieh-backend.onrender.com/api/contact', formData);
      if (response.status === 200 || response.status === 201) {
        setStatus('success');
        setFormData({ firstName: '', lastName: '', mobileno:'', email:'', subject: '', message: '' });
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <div className="bg-base-300 py-20 min-h-screen">
      <div className="container mx-auto px-6">
        {/* Main Grid: Left side for Content, Right side for Map */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* LEFT COLUMN: Info + Form Stacked */}
          <div className="space-y-12">
            {/* Info Section */}
            <div>
              <h1 className="text-5xl font-black mb-6 uppercase italic tracking-tighter">
                Get in <span className="text-primary underline decoration-primary/30">Touch</span>
              </h1>
              <p className="text-lg opacity-70 mb-10 max-w-md">
                Have questions about our certifications, corporate training, or fee structure? Our cyber experts are ready to assist you.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-4 group">
                  <div className="bg-primary/10 p-4 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold">Visit Us</h4>
                    <p className="opacity-70 text-sm">204/2 Bhawarkua Main Road,<br/>Indore, MP 452001</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="bg-primary/10 p-4 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold">Call Us</h4>
                    <p className="opacity-70 text-sm font-mono">+91 7000700324</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="bg-base-100 p-8 rounded-[2rem] border border-white/10 shadow-2xl relative overflow-hidden">
              {status === 'success' && (
                <div className="absolute inset-0 bg-base-100/90 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-6">
                  <Send className="w-10 h-10 text-success mb-4" />
                  <h3 className="text-2xl font-bold">Message Sent!</h3>
                  <button onClick={() => setStatus('idle')} className="btn btn-primary btn-sm mt-6">Send Another</button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label"><span className="label-text font-semibold">First Name</span></label>
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="input input-bordered focus:border-primary" required />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text font-semibold">Last Name</span></label>
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="input input-bordered focus:border-primary" required />
                </div>

                <div className="form-control">
                  <label className="label"><span className="label-text font-semibold">Mobile no.</span></label>
                  <input type="number" name="mobileno" value={formData.mobileno} onChange={handleChange} className="input input-bordered focus:border-primary" required />
                </div>

                <div className="form-control">
                  <label className="label"><span className="label-text font-semibold">Email</span></label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className="input input-bordered focus:border-primary" required />
                </div>

                <div className="form-control col-span-2">
                  <label className="label"><span className="label-text font-semibold">Subject</span></label>
                  <input type="text" name="subject" value={formData.subject} onChange={handleChange} className="input input-bordered focus:border-primary" required />
                </div>
                <div className="form-control col-span-2">
                  <label className="label"><span className="label-text font-semibold">Message</span></label>
                  <textarea name="message" value={formData.message} onChange={handleChange} className="textarea textarea-bordered h-32 focus:border-primary" required></textarea>
                </div>
                <button type="submit" disabled={status === 'loading'} className="btn btn-primary col-span-2 mt-4">
                  {status === 'loading' ? <Loader2 className="animate-spin" /> : "Transmit Message"}
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT COLUMN: The Map */}
          <div className="h-full min-h-[400px] lg:min-h-[600px] sticky top-10">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.854163093853!2d75.86307337508151!3d22.696472279403697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd22b4286659%3A0xfb68f55456b7119d!2sIndore%20Institute%20of%20Ethical%20Hacking!5e0!3m2!1sen!2sin!4v1766746096888!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, borderRadius: '2rem' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
              title="Office Location"
            ></iframe>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
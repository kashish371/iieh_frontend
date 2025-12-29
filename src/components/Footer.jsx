import { ShieldCheck, Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content border-t border-primary/10">
      {/* Main Footer Content */}
      <div className="footer p-10 container mx-auto flex flex-col md:flex-row justify-between gap-10">
        
        {/* Brand Section */}
        <aside className="max-w-xs">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-primary p-2 rounded-lg text-white">
              <ShieldCheck size={28} />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase italic">
              IIEH<span className="text-primary">.</span>
            </span>
          </div>
          <p className="opacity-70 leading-relaxed">
            Indore Institute of Ethical Hacking is Central India's leading cybersecurity hub. Empowering the next generation of cyber warriors since 2015.
          </p>
          <div className="flex gap-4 mt-6">
            <a className="hover:text-primary transition-colors cursor-pointer"><Facebook size={20}/></a>
            <a className="hover:text-primary transition-colors cursor-pointer"><Instagram size={20}/></a>
            <a className="hover:text-primary transition-colors cursor-pointer"><Linkedin size={20}/></a>
          </div>
        </aside>

        {/* Links Sections */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10 w-full md:w-auto">
          <nav className="flex flex-col gap-2">
            <h6 className="footer-title text-primary opacity-100">Services</h6>
            <Link to="/course/ceh" className="link link-hover opacity-70 hover:opacity-100">Corporate Training</Link>
            <Link to="/vapt" className="link link-hover opacity-70 hover:opacity-100">VAPT</Link>
            <Link to="/audit" className="link link-hover opacity-70 hover:opacity-100">Cyber Audit</Link>
            <Link to="/awareness" className="link link-hover opacity-70 hover:opacity-100">Awareness</Link>
          </nav>

          <nav className="flex flex-col gap-2">
            <h6 className="footer-title text-primary opacity-100">Company</h6>
            <Link to="/about" className="link link-hover opacity-70 hover:opacity-100">About us</Link>
            <Link to="/courses" className="link link-hover opacity-70 hover:opacity-100">Certifications</Link>
            <Link to="/contact" className="link link-hover opacity-70 hover:opacity-100">Contact</Link>
            <Link to="/careers" className="link link-hover opacity-70 hover:opacity-100">Careers</Link>
          </nav>

          <nav className="flex flex-col gap-2 col-span-2 md:col-span-1">
            <h6 className="footer-title text-primary opacity-100">Support</h6>
            <div className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
              <Phone size={14} className="text-primary" />
              <span className="text-sm font-mono">+91 70007 00324</span>
            </div>
            <div className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
              <Mail size={14} className="text-primary" />
              <span className="text-sm font-mono">iieh2612@gmail.com</span>
            </div>
            <div className="flex items-start gap-2 opacity-70 hover:opacity-100 transition-opacity mt-2">
              <MapPin size={14} className="text-primary mt-1 shrink-0" />
              <span className="text-sm">Bhawarkua, Indore, MP</span>
            </div>
          </nav>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-base-300 bg-base-300/50 px-10 py-6">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-60">
          <p>© {new Date().getFullYear()} IIEH - All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
            <Link to="/terms" className="hover:underline">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
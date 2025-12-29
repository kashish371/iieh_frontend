import { Link } from 'react-router-dom';
import { ShieldCheck, Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <div className="navbar bg-base-100/80 backdrop-blur-md sticky top-0 z-[100] border-b border-primary/10 px-4 md:px-10">
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <Menu className="w-6 h-6" />
          </label>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-2xl bg-base-200 rounded-box w-64 border border-white/10">
            <li><Link to="/">Home</Link></li>
            <li>
              <a>Training Programs</a>
              <ul className="p-2">
                <li><Link to="/course/ceh">Certified Ethical Hacker (CEH)</Link></li>
                <li><Link to="/course/security-plus">CompTIA Security+</Link></li>
              </ul>
            </li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-2 rounded-lg group-hover:rotate-12 transition-transform">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase italic">
            IIEH <span className="text-primary">Indore</span>
          </span>
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2 font-medium">
          <li><Link to="/">Home</Link></li>
          <li className="dropdown dropdown-hover">
            <div tabIndex={0} role="button">Training Programs</div>
            <ul tabIndex={0} className="dropdown-content z-[1] menu p-4 shadow-2xl bg-base-200 rounded-xl w-64 border border-primary/20">
              <li><Link to="/course/ceh">Certified Ethical Hacker (CEH)</Link></li>
              <li><Link to="/course/security-plus">CompTIA Security+</Link></li>
            </ul>
          </li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
        </ul>
      </div>

      <div className="navbar-end">
        {/* Enquire Now triggers the daisyUI Modal */}
        <button 
          className="btn btn-primary shadow-[0_0_15px_rgba(0,123,255,0.4)]"
          onClick={() => document.getElementById('enquiry_modal').showModal()}
        >
          Enquire Now
        </button>
      </div>
    </div>
  );
};

export default Navbar;
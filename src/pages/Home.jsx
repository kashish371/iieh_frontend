import { Cpu, Lock, Search, Users, Award, Zap, Terminal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate=useNavigate()
  return (
    <div className="bg-base-300 text-base-content overflow-hidden" data-theme="night">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-16">
        <div className="absolute inset-0 z-0 overflow-hidden">
            {/* Animated Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
            <div className="absolute inset-0 bg-radial-gradient from-primary/10 via-transparent to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <div className="badge badge-outline badge-primary mb-4 py-3 px-4 gap-2">
                <Zap className="w-4 h-4 fill-primary" /> Enrollment Open for 2026
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Defend the <span className="text-primary italic">Digital</span> Frontier.
            </h1>
            <p className="text-lg md:text-xl opacity-80 mb-8 max-w-xl">
                Become a certified cybersecurity expert with hands-on training from the Indore Institute of Ethical Hacking. Real-world labs, real-world skills.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="btn btn-primary btn-lg px-8 shadow-lg shadow-primary/30" onClick={() => document.getElementById('enquiry_modal').showModal()}>Start Learning</button>
              
            </div>
          </div>
          
          <div className="hidden lg:block relative">
            <div className="w-full h-96 bg-gradient-to-br from-primary/20 to-base-100 rounded-3xl border border-white/10 flex items-center justify-center relative overflow-hidden group">
                <Terminal className="w-48 h-48 text-primary/30 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute bottom-4 left-4 right-4 bg-base-100/80 backdrop-blur p-4 rounded-xl border border-white/5">
                    <p className="text-xs font-mono text-success"> {'>'} root@iieh:~$ systemctl status defense </p>
                    <p className="text-xs font-mono">Status: Active (Training in progress...)</p>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES/FEATURES GRID (Like Appin Indore) */}
      <section className="py-24 bg-base-200">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose IIEH?</h2>
            <div className="h-1 w-24 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Cpu />} 
              title="Modern Labs" 
              desc="Access to high-end infrastructure and cloud-based hacking environments." 
            />
            <FeatureCard 
              icon={<Lock />} 
              title="Global Certification" 
              desc="We prepare you for CEH, CISSP, and CompTIA+ certifications." 
            />
            <FeatureCard 
              icon={<Users />} 
              title="Expert Mentors" 
              desc="Learn from hackers who have secured Fortune 500 companies." 
            />
          </div>
        </div>
      </section>

      {/* 3. BIG CTA SECTION */}
      <section className="py-20 container mx-auto px-6">
        <div className="bg-primary rounded-[3rem] p-12 text-primary-content flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
                <Search className="w-64 h-64 -mr-10 -mt-10" />
            </div>
            <div>
                <h2 className="text-4xl font-black mb-2">Ready to hack your career?</h2>
                <p className="text-lg opacity-90">Join 5,000+ alumni working in top tech firms globally.</p>
            </div>
            <button className="btn btn-neutral btn-lg rounded-full px-12" onClick={()=>navigate("/contact")}>Contact Us Today</button>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="card bg-base-100 p-8 hover:-translate-y-2 transition-all duration-300 border border-white/5 shadow-xl">
    <div className="text-primary mb-4 italic">
        {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="opacity-70 leading-relaxed">{desc}</p>
  </div>
);

export default Home;
const About = () => {
  return (
    <div className="bg-base-300">
      <div className="hero bg-base-200 py-20 border-b border-primary/10">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-black mb-6">Securing the <span className="text-primary">Future</span> of Indore</h1>
            <p className="text-lg opacity-70">Indore Institute of Ethical Hacking (IIEH) is a premier training hub dedicated to producing the next generation of cybersecurity warriors.</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg opacity-80 mb-6 leading-relaxed">
              In a world where digital threats evolve every second, our mission is to provide hands-on, industry-aligned training that empowers students to protect critical infrastructure. We don't just teach tools; we teach the <strong>hacker mindset</strong>.
            </p>
            <div className="stats stats-vertical lg:stats-horizontal shadow bg-base-100 border border-white/5 w-full">
              <div className="stat">
                <div className="stat-title">Experience</div>
                <div className="stat-value text-primary">10+ Yrs</div>
              </div>
              <div className="stat">
                <div className="stat-title">Alumni</div>
                <div className="stat-value text-secondary">5000+</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="h-64 bg-primary/20 rounded-2xl border border-primary/30 flex items-center justify-center">
               <span className="font-bold text-primary">CERTIFIED LABS</span>
            </div>
            <div className="h-64 bg-base-100 rounded-2xl border border-white/10 mt-12 flex items-center justify-center">
               <span className="font-bold">24/7 SUPPORT</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default About;
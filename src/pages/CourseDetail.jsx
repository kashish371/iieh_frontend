import { useParams } from 'react-router-dom';
import { Shield, Lock, CheckCircle } from 'lucide-react';

const courseData = {
  ceh: {
    title: "Certified Ethical Hacker (CEH v12)",
    subtitle: "Master the 5 Phases of Ethical Hacking",
    description: "The world's most advanced certified ethical hacking course. Learn to identify, scan, and secure networks like a pro.",
    points: ["Reconnaissance", "Vulnerability Analysis", "System Hacking", "Cloud Security"],
    color: "text-primary"
  },
  "security-plus": {
    title: "CompTIA Security+",
    subtitle: "The Benchmark for Cybersecurity Careers",
    description: "Establish the core knowledge required of any cybersecurity role and provide a springboard to intermediate-level jobs.",
    points: ["Threats & Attacks", "Architecture & Design", "Implementation", "Governance & Compliance"],
    color: "text-secondary"
  }
};

const CourseDetail = () => {
  const { id } = useParams();
  const course = courseData[id];

  if (!course) return <div className="p-20 text-center">Course not found.</div>;

  return (
    <div className="min-h-screen bg-base-300 py-16 px-6">
      <div className="max-w-4xl mx-auto card bg-base-100 shadow-2xl border border-white/5">
        <div className="card-body">
          <div className={`mb-4 ${course.color}`}><Shield className="w-12 h-12" /></div>
          <h1 className="text-4xl font-black italic">{course.title}</h1>
          <h3 className="text-xl opacity-70 mb-6">{course.subtitle}</h3>
          <p className="text-lg leading-relaxed mb-8">{course.description}</p>
          
          <div className="grid md:grid-cols-2 gap-4">
            {course.points.map(point => (
              <div key={point} className="flex items-center gap-3 bg-base-200 p-4 rounded-xl">
                <CheckCircle className="text-success w-5 h-5" />
                <span className="font-bold">{point}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 bg-primary/10 rounded-2xl border border-primary/20 text-center">
            <p className="mb-4 font-medium">Ready to start your journey in {course.title}?</p>
            <button 
               className="btn btn-primary px-12"
               onClick={() => document.getElementById('enquiry_modal').showModal()}
            >
              Enquire for this Course
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
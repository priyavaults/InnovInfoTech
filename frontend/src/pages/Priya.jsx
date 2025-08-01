import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Award, CheckCircle, Phone, Mail, Globe, Linkedin, Target, Users, Zap, Code, Camera } from 'lucide-react';

const Priya = () => {
  const certifications = [
    "Project Management Professional (PMP)",
    "Certified SAFe® 6 Agilist", 
    "Certified Scrum Product Owner (CSPO)",
    "Certified ScrumMaster (CSM)",
    "ICAgile Certified Professional – Agile Team Facilitation (ICP-ATF)",
    "ICAgile Certified Professional – Coaching Agile Transformations (ICP-CAT)",
    "ICAgile Certified Professional – Agile Coaching",
    "Certificate of Attendance – Regional Scrum Gathering, Chennai"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-cyan-50 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <Link
            to="/about"
            className="inline-flex items-center space-x-2 text-cyan-600 hover:text-cyan-700 font-semibold mb-8"
          >
            <ArrowLeft size={20} />
            <span>Back to About</span>
          </Link>
          
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                About Priya—Accelerating Growth with Purpose
              </h1>
              <p className="text-xl text-gray-700 leading-relaxed mb-4">
                I'm Priya—a passionate <strong>Strategic Delivery Coach</strong> and accomplished leader in <strong>digital innovation</strong> and <strong>digital transformation</strong>.
              </p>
              <p className="text-lg text-gray-600">
                I help <strong>entrepreneurs, startups, MSMEs, and visionary leaders</strong> streamline operations, unlock productivity, and achieve sustainable growth.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="w-48 h-48 bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center shadow-lg">
                <div className="text-center text-gray-500">
                  <Camera size={32} className="mx-auto mb-2" />
                  <span className="text-sm">Professional Photo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              After <strong>20+ years in tech</strong>, my mission is to empower teams and leaders to move beyond stagnation and friction—transforming barriers into momentum for measurable results.
            </p>
            <h2 className="text-3xl font-bold text-cyan-700">
              Coaching is my passion. Digital innovation is my profession.
            </h2>
          </div>
        </div>
      </section>

      {/* My Journey - Compact */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">My Journey: From Friction to Flow</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Early in my career, I saw high-potential teams held back by delivery overload—meetings, setbacks, and endless troubleshooting. The real challenge wasn't skills; it was the <strong>absence of strategic clarity and scalable systems</strong>.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                My turning point came when I realized true impact comes from a <strong>people-first approach, structured feedback, and proactive delivery mindset</strong>. I transitioned from reactive problem-solving to <strong>empowering intentional growth</strong>.
              </p>
            </div>
            <div>
              <div className="w-full h-64 bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center shadow-lg">
                <div className="text-center text-gray-500">
                  <Camera size={40} className="mx-auto mb-3" />
                  <span className="text-sm">Journey Story Photo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach & Philosophy - Visual */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">My Approach & Philosophy</h2>
            <p className="text-lg text-gray-600">
              I believe breakthrough achievement starts with empowered people and streamlined systems—not just adopting new tools, but shaping the right habits, frameworks, and growth-oriented strategies.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Users,
                title: "Feedforward Coaching",
                description: "Focusing on future improvement, building psychological safety and high performance."
              },
              {
                icon: Target,
                title: "Shift-Left Thinking", 
                description: "Embedding clarity, feedback, and proactive planning from the start."
              },
              {
                icon: Zap,
                title: "AI-Powered Solutions",
                description: "Lean MVPs and digital platforms that accelerate workflows and optimize resources."
              },
              {
                icon: Code,
                title: "Pattern-First Delivery",
                description: "Deploying repeatable frameworks for reliability and scalability."
              }
            ].map((approach, index) => {
              const Icon = approach.icon;
              return (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-cyan-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-white" size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{approach.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{approach.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievements - Condensed */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Expertise & Achievements</h2>
              <div className="space-y-4">
                {[
                  "200+ professionals coached, 10+ product teams transformed",
                  "10+ digital products delivered, including ProInspec (40% time reduction)",
                  "Up to 40% cost savings for clients through process optimization",
                  "2023 Client Enabling Award winner, IEEE/PMI mentor"
                ].map((achievement, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-cyan-500 text-white rounded-full flex items-center justify-center mr-3 text-xs font-bold mt-1">
                      ✓
                    </div>
                    <span className="text-gray-700 leading-relaxed">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Client Transformations</h3>
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <p className="text-gray-700 leading-relaxed mb-4">
                  I've helped <strong>startups and MSMEs</strong> automate processes, align strategy with execution, and rebuild trust among stakeholders.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  My startup clients move from friction and delays to <strong>rapid, successful product launches</strong>—often completing complex projects in just <strong>4 months with small, agile teams</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What I Offer - Visual Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">What I Offer</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Strategic Delivery & Performance Coaching",
              "Feedforward Team Development", 
              "Digital Transformation Consulting",
              "AI Powered SaaS Solutions for Startups and MSMEs"
            ].map((service, index) => (
              <div key={index} className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-6 border-l-4 border-cyan-500">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-cyan-500 rounded-full mr-4"></div>
                  <span className="font-semibold text-gray-900">{service}</span>
                </div>
              </div>
            ))}
          </div>
          
          <p className="text-center text-gray-600 mt-8 text-lg italic">
            Each engagement is tailored to drive growth, boost productivity, and create sustainable business impact.
          </p>
        </div>
      </section>

      {/* Ready for Growth - Compact CTA */}
      <section className="py-16 bg-gradient-to-r from-cyan-500 to-blue-500">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready for Your Growth Breakthrough?
          </h2>
          <p className="text-xl text-cyan-100 mb-6">
            Transform delivery friction into measurable momentum, scale with AI-enabled innovation, or cultivate high-performing teams.
          </p>
          <p className="text-lg text-white font-semibold mb-8">
            Let's accelerate your success together. <strong>Claim your complimentary 60-minute strategy session.</strong>
          </p>
          
          <div className="grid md:grid-cols-4 gap-4">
            <a href="tel:+919840408480" className="bg-white bg-opacity-20 rounded-lg p-4 hover:bg-opacity-30 transition-all duration-200">
              <Phone className="text-white mx-auto mb-2" size={20} />
              <span className="text-white text-sm block">+91 98-4040-8480</span>
            </a>
            <a href="mailto:priyab@innovinfo.com" className="bg-white bg-opacity-20 rounded-lg p-4 hover:bg-opacity-30 transition-all duration-200">
              <Mail className="text-white mx-auto mb-2" size={20} />
              <span className="text-white text-sm block">priyab@innovinfo.com</span>
            </a>
            <a href="https://www.linkedin.com/company/innovinfotech/" target="_blank" rel="noopener noreferrer" className="bg-white bg-opacity-20 rounded-lg p-4 hover:bg-opacity-30 transition-all duration-200">
              <Linkedin className="text-white mx-auto mb-2" size={20} />
              <span className="text-white text-sm block">InnovInfo</span>
            </a>
            <a href="https://www.linkedin.com/company/nexbyteiq/" target="_blank" rel="noopener noreferrer" className="bg-white bg-opacity-20 rounded-lg p-4 hover:bg-opacity-30 transition-all duration-200">
              <Linkedin className="text-white mx-auto mb-2" size={20} />
              <span className="text-white text-sm block">NexByte Solutions</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Priya;
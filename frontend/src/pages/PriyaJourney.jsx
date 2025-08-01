import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Award, CheckCircle, Phone, Mail, Globe, Linkedin, Target, Users, Zap, Code } from 'lucide-react';

const PriyaJourney = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-cyan-50 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/about"
            className="inline-flex items-center space-x-2 text-cyan-600 hover:text-cyan-700 font-semibold mb-8"
          >
            <ArrowLeft size={20} />
            <span>Back to About</span>
          </Link>
          
          <div className="text-center">
            <div className="w-32 h-32 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mx-auto mb-6 flex items-center justify-center">
              <span className="text-4xl font-bold text-white">P</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              About Priya—Accelerating Growth with Purpose
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              A passionate Strategic Delivery Coach and accomplished leader in digital innovation and digital transformation
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              I'm Priya—a passionate <strong>Strategic Delivery Coach</strong> and an accomplished leader in <strong>digital innovation</strong> and <strong>digital transformation</strong>. I help <strong>entrepreneurs</strong>, <strong>startups, MSMEs, and visionary leaders</strong> who are looking to streamline operations, unlock productivity, and achieve sustainable growth.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              After 20+ years in tech, my mission is to empower teams and leaders to move beyond stagnation and friction—transforming barriers into momentum for measurable results.
            </p>
          </div>
        </div>
      </section>

      {/* My Journey */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">My Journey: From Friction to Flow</h2>
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Early in my career, I saw high-potential teams held back by delivery overload—meetings, setbacks, and endless troubleshooting. The real challenge wasn't skills; it was the absence of strategic clarity and scalable systems.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              My turning point came when I realized true impact comes from a people-first approach, structured feedback, and a proactive delivery mindset. With this, I transitioned my focus from reactive problem-solving to <strong>empowering intentional growth</strong> for teams and organizations.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Philosophy */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Mission & Philosophy</h2>
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-cyan-700 mb-6">
              Coaching is my passion. Digital innovation is my profession.
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              I believe that breakthrough achievement starts with empowered people and streamlined systems. My approach is to enable businesses to achieve excellence—not just by adopting new tools, but by shaping the right habits, frameworks, and growth-oriented strategies.
            </p>
          </div>
        </div>
      </section>

      {/* Unique Approach */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Unique Approach & Methodology</h2>
          <p className="text-lg text-gray-600 text-center mb-12">
            I guide clients with a practical, proven system rooted in:
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Users,
                title: "Feedforward Coaching",
                description: "Focusing on future improvement rather than past mistakes, building psychological safety and high performance."
              },
              {
                icon: Target,
                title: "Shift-Left Thinking", 
                description: "Embedding clarity, feedback, and proactive planning from the start."
              },
              {
                icon: Zap,
                title: "AI-Powered Solutions",
                description: "Delivering lean MVPs and digital platforms that accelerate workflows, automate reporting, and optimize resource use."
              },
              {
                icon: Code,
                title: "Pattern-First Delivery",
                description: "Deploying repeatable frameworks for reliability and scalability."
              }
            ].map((approach, index) => {
              const Icon = approach.icon;
              return (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{approach.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{approach.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expertise & Achievements */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Expertise & Achievements</h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <ul className="space-y-6">
                {[
                  "200+ professionals coached and 10+ product teams transformed for high-velocity growth",
                  "10+ digital products delivered, including SaaS like ProInspec that reduced UK field inspection reporting time by 40%",
                  "Up to 40% cost savings for clients through process optimization and digital adoption",
                  "2023 Client Enabling Award winner, IEEE and PMI mentor, and recognized leader in women's tech empowerment"
                ].map((achievement, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="text-cyan-500 mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-gray-700 leading-relaxed">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-gray-50 to-cyan-50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Client Transformations</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                I've helped Startup, MSMEs automate processes, align strategy with execution, and rebuild trust among stakeholders.
              </p>
              <p className="text-gray-700 leading-relaxed">
                My startup clients move from friction and delays to rapid, successful product launches—often completing complex projects in just four months with small, agile teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What I Offer */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">What I Offer</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Strategic Delivery & Performance Coaching",
              "Feedforward Team Development", 
              "Digital Transformation Consulting",
              "AI Powered SaaS Solutions for Startups and MSMEs"
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-cyan-500 rounded-full mr-4"></div>
                  <span className="font-semibold text-gray-900">{service}</span>
                </div>
              </div>
            ))}
          </div>
          
          <p className="text-center text-gray-600 mt-8 italic">
            Each engagement is tailored to drive growth, boost productivity, and create sustainable business impact.
          </p>
        </div>
      </section>

      {/* Ready for Growth */}
      <section className="py-20 bg-gradient-to-r from-cyan-500 to-blue-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready for Your Growth Breakthrough?
          </h2>
          <p className="text-xl text-cyan-100 mb-8">
            If you're looking to transform delivery friction into measurable momentum, scale your business with AI-enabled innovation, or cultivate high-performing teams—I'm here to guide your next leap forward.
          </p>
          <p className="text-lg text-white font-semibold mb-8">
            Let's accelerate your success together. Claim your complimentary 60-minute strategy session.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            <a href="tel:+919840408480" className="bg-white bg-opacity-20 rounded-lg p-4 hover:bg-opacity-30 transition-all duration-200">
              <Phone className="text-white mx-auto mb-2" size={20} />
              <span className="text-white text-sm">+91 98-4040-8480</span>
            </a>
            <a href="mailto:priyab@innovinfo.com" className="bg-white bg-opacity-20 rounded-lg p-4 hover:bg-opacity-30 transition-all duration-200">
              <Mail className="text-white mx-auto mb-2" size={20} />
              <span className="text-white text-sm">priyab@innovinfo.com</span>
            </a>
            <a href="https://www.innovinfo.com" target="_blank" rel="noopener noreferrer" className="bg-white bg-opacity-20 rounded-lg p-4 hover:bg-opacity-30 transition-all duration-200">
              <Globe className="text-white mx-auto mb-2" size={20} />
              <span className="text-white text-sm">www.innovinfo.com</span>
            </a>
            <a href="https://www.linkedin.com/in/priya-coach-consultant" target="_blank" rel="noopener noreferrer" className="bg-white bg-opacity-20 rounded-lg p-4 hover:bg-opacity-30 transition-all duration-200">
              <Linkedin className="text-white mx-auto mb-2" size={20} />
              <span className="text-white text-sm">LinkedIn Profile</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PriyaJourney;
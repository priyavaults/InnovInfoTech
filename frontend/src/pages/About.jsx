import React from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle, Target, Eye, Heart, ArrowRight } from 'lucide-react';
import { aboutData } from '../mock';

const About = () => {
  const certifications = [
    { name: "PMP", fullName: "Project Management Professional (PMP)" },
    { name: "SAFe", fullName: "Certified SAFe® 6 Agilist" },
    { name: "CSPO", fullName: "Certified Scrum Product Owner (CSPO)" },
    { name: "CSM", fullName: "Certified ScrumMaster (CSM)" },
    { name: "ICP-ATF", fullName: "ICAgile Certified Professional – Agile Team Facilitation" },
    { name: "ICP-CAT", fullName: "ICAgile Certified Professional – Coaching Agile Transformations" },
    { name: "ICP-AC", fullName: "ICAgile Certified Professional – Agile Coaching" },
    { name: "RSG", fullName: "Certificate of Attendance – Regional Scrum Gathering, Chennai" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-cyan-50 py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            About InnovInfo
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            NexByte Solutions was born in Coimbatore with a simple yet powerful vision: 
            To blend people-first coaching with lean, purpose-driven digital innovation.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-gradient-to-br from-cyan-100 to-blue-100 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-4xl font-bold text-white">P</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {aboutData.founder.name}
                  </h3>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Meet {aboutData.founder.name.split(' ')[0]}
              </h2>
              <h3 className="text-xl text-cyan-600 font-semibold mb-6">
                {aboutData.founder.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {aboutData.founder.bio}
              </p>
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Expertise & Experience:</h4>
                <p className="text-gray-600 mb-4">{aboutData.founder.experience}</p>
                <ul className="space-y-2">
                  {aboutData.founder.specialties.map((specialty, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <CheckCircle className="text-cyan-500 mr-2" size={16} />
                      {specialty}
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Professional Certifications Section */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-4">Professional Certifications:</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                  {certifications.map((cert, index) => (
                    <div key={index} className="bg-gradient-to-br from-gray-50 to-cyan-50 rounded-lg p-3 text-center hover:shadow-md transition-all duration-200">
                      <div className="text-xs font-bold text-cyan-700 mb-1">{cert.name}</div>
                      <div className="text-xs text-gray-600 leading-tight">{cert.fullName}</div>
                    </div>
                  ))}
                </div>
                
                <h4 className="font-semibold text-gray-900 mb-3">Recognition & Awards:</h4>
                <ul className="space-y-2 mb-6">
                  {aboutData.founder.awards.map((award, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <Award className="text-yellow-500 mr-2" size={16} />
                      {award}
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Link to Journey Page */}
              <Link
                to="/about/priya"
                className="inline-flex items-center space-x-2 text-cyan-600 hover:text-cyan-700 font-semibold text-lg border-2 border-cyan-600 hover:border-cyan-700 px-6 py-3 rounded-lg transition-all duration-200 hover:bg-cyan-50"
              >
                <span>To know more, Read Priya's Journey</span>
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-6">
                <Target className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                {aboutData.mission}
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-6">
                <Eye className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                {aboutData.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ELASTIC Values */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Core Values: ELASTIC
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our culture and every client engagement are guided by our ELASTIC values—ensuring we stretch, 
              adapt, and deliver meaningful growth in a rapidly changing world.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aboutData.values.map((value, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-cyan-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-2xl font-bold text-white">{value.letter}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-r from-cyan-500 to-blue-500">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Why Choose NexByte Solutions?
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Boutique Approach",
                description: "Every client receives direct founder engagement and genuinely tailored experience"
              },
              {
                title: "Proven Frameworks",
                description: "Our methods deliver quantifiable results—quicker, leaner, and smarter"
              },
              {
                title: "Ecosystem Focus",
                description: "We help you build repeatable systems for long-term momentum"
              },
              {
                title: "Trusted Results",
                description: "From startups to enterprises, our clients gain confidence, clarity, and systems to scale"
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Heart className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-cyan-100">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
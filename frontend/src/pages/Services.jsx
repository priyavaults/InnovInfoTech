import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, Zap, Target, Code, Brain, Rocket } from 'lucide-react';
import { coreServicesData, techServicesData } from '../mock';

const IconMap = {
  Users,
  Zap,
  Target,
  Code,
  Brain,
  Rocket
};

const Services = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-cyan-50 py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Unlock Sustainable Growth—The Right Way. Choose people-first coaching, digital transformation, 
            or technology-driven solutions—each tailored for ambitious startups, MSMEs, and growing businesses.
          </p>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Core Services
            </h2>
            <p className="text-xl text-gray-600">
              Strategic coaching and consulting for sustainable growth
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {coreServicesData.map((service) => {
              const Icon = IconMap[service.icon];
              return (
                <div key={service.id} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                  <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-6">
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="text-cyan-500 mr-2" size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center space-x-2 text-cyan-600 hover:text-cyan-700 font-semibold"
                  >
                    <span>Learn More</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech-Driven Solutions Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Tech-Driven Business Solutions
            </h2>
            <p className="text-xl text-gray-600">
              Transform your business with digital innovation
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {techServicesData.map((service) => {
              const Icon = IconMap[service.icon];
              return (
                <div key={service.id} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-6">
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="text-cyan-500 mr-2" size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center space-x-2 text-cyan-600 hover:text-cyan-700 font-semibold"
                  >
                    <span>Learn More</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Proven Methodology
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach to delivering measurable results
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "Complimentary strategy session, digital readiness check, team audit"
              },
              {
                step: "02", 
                title: "Blueprint",
                description: "Tailored action plan, co-created with you"
              },
              {
                step: "03",
                title: "Delivery", 
                description: "Hands-on coaching, custom digital implementation"
              },
              {
                step: "04",
                title: "Momentum",
                description: "Progress tracking and continuous support for lasting results"
              }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-white">{phase.step}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {phase.title}
                </h3>
                <p className="text-gray-600">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Ways to Get Started */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Three Ways to Get Started
            </h2>
            <p className="text-xl text-gray-600">
              Choose the approach that works best for your business
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Free 60-minute Strategy Session",
                description: "Identify your biggest growth opportunities",
                price: "Free"
              },
              {
                title: "Digital Readiness Assessment", 
                description: "Instantly uncover automation and AI wins",
                price: "Complimentary"
              },
              {
                title: "Team Performance Audit",
                description: "Pinpoint execution gaps and boost productivity", 
                price: "No Obligation"
              }
            ].map((option, index) => (
              <div key={index} className="bg-white rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {option.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {option.description}
                </p>
                <div className="text-2xl font-bold text-cyan-600 mb-6">
                  {option.price}
                </div>
                <Link
                  to="/contact"
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105 inline-block"
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-500 to-blue-500">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready To Transform?
          </h2>
          <p className="text-xl text-cyan-100 mb-8">
            Not sure where to start? Book a complimentary strategy session—we'll listen to your challenges 
            and chart the clearest path forward.
          </p>
          <Link
            to="/contact"
            className="bg-white text-cyan-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 inline-flex items-center space-x-2"
          >
            <span>Schedule My Free Consultation</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
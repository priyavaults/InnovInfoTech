import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, Zap, Target, Code, Brain, Rocket } from 'lucide-react';
import { servicesData } from '../mock';

const IconMap = {
  Users,
  Zap,
  Target,
  Code,
  Brain,
  Rocket
};

const Services = () => {
  const serviceDetails = {
    1: {
      subtitle: "Build Future-Ready Teams",
      description: "Unlock rapid, sustainable growth with proven coaching and team alignment. Move from gridlock to high-velocity execution using shift-left thinking and personalized mentoring.",
      benefits: [
        "Proactive 'shift-left' coaching—anticipate and overcome bottlenecks",
        "Feedforward: future-focused feedback, not just post-mortems", 
        "10× productivity methods for high-impact execution",
        "Founder and team mentoring to exit chaos and deliver results"
      ],
      targetAudience: ["Startup founders", "MSME leaders", "Ambitious teams"],
      cta: "Book a Free Coaching Session"
    },
    2: {
      subtitle: "Boost Efficiency—Reduce Waste",
      description: "Uncover hidden inefficiencies and deploy practical AI-powered solutions. Embed scalable, feedback-driven systems for lasting results with hands-on support.",
      benefits: [
        "In-depth workflow diagnostics to uncover hidden drag",
        "Implementation of AI-powered efficiency tools",
        "Early and ongoing alignment of staff/stakeholders",
        "Hands-on support: process, people, and post-launch"
      ],
      targetAudience: ["SMEs", "Scale-ups", "Organizations ready to modernize"],
      cta: "Book a Digital Readiness Audit"
    },
    3: {
      subtitle: "Deliver Projects Faster",
      description: "Guided by expert agile facilitation—your ideas reach market, faster. Plan, manage, and launch products leanly with what matters most built first.",
      benefits: [
        "Agile coaching and facilitation for your team's unique context",
        "Sprint and roadmap management: from chaos to clarity", 
        "Ongoing guidance through change, risk, and competing priorities",
        "MVP planning/launch: build what matters—nothing more, nothing less"
      ],
      targetAudience: ["Product teams", "Project owners", "Business leaders"],
      cta: "Schedule an Agile Discovery Call"
    },
    4: {
      subtitle: "Rapid MVP Launch",
      description: "Design and build your minimum viable product for fast market validation. Get scalable automation tools and tailored digital solutions that grow with your business.",
      benefits: [
        "Lean MVP creation for fast validation",
        "Custom digital tools to boost operational impact",
        "Solutions perfectly tailored to your processes—not generic SaaS",
        "Hourly/weekly check-ins for real-time feedback"
      ],
      targetAudience: ["Ambitious founders", "Organizations with ideas to build"],
      cta: "Start My Product Build"
    },
    5: {
      subtitle: "Achieve 30–40% Cost Reduction",
      description: "Digital reengineering for real, measurable savings. Use AI to streamline operations, reduce manual work, and cut errors with seamless integration.",
      benefits: [
        "Digital reengineering: spot and streamline wasteful manual steps",
        "Plug-in AI solutions that reduce drudgery, increase reliability",
        "Hands-on deployment and adoption coaching",
        "Low-risk deployment into your current workflows"
      ],
      targetAudience: ["Any business wanting to cut costs", "Efficiency-focused organizations"],
      cta: "Book a Free AI Audit"
    },
    6: {
      subtitle: "Unlock High-Velocity Performance",
      description: "Leadership programs and team workshops designed for today's challenges. Sustainable systems that keep motivation and results high, even as you scale.",
      benefits: [
        "Leadership and change workshops (remote/in-person available)",
        "Workflow automation consulting: work smarter, not harder",
        "Ongoing support for high-velocity, empowered teams",
        "Culture codification for multi-site or hybrid teams"
      ],
      targetAudience: ["Leaders", "HR teams", "Teams wanting high performance"],
      cta: "Book a Team Empowerment Call"
    }
  };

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

      {/* Services Detail */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="space-y-20">
            {servicesData.map((service) => {
              const Icon = IconMap[service.icon];
              const details = serviceDetails[service.id];
              
              return (
                <div key={service.id} className={`grid md:grid-cols-2 gap-12 items-center ${service.id % 2 === 0 ? 'md:grid-flow-col-dense' : ''}`}>
                  <div className={service.id % 2 === 0 ? 'md:col-start-2' : ''}>
                    <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-6">
                      <Icon className="text-white" size={28} />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                      {service.title}
                    </h2>
                    <h3 className="text-xl text-cyan-600 font-semibold mb-4">
                      {details.subtitle}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {details.description}
                    </p>
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Who's It For:</h4>
                      <div className="flex flex-wrap gap-2">
                        {details.targetAudience.map((audience, index) => (
                          <span key={index} className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm font-medium">
                            {audience}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Link
                      to="/contact"
                      className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                    >
                      <span>{details.cta}</span>
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                  
                  <div className={service.id % 2 === 0 ? 'md:col-start-1' : ''}>
                    <div className="bg-gradient-to-br from-gray-50 to-cyan-50 rounded-2xl p-8">
                      <h4 className="text-xl font-bold text-gray-900 mb-6">What You Get:</h4>
                      <ul className="space-y-4">
                        {details.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle className="text-cyan-500 mr-3 mt-1 flex-shrink-0" size={20} />
                            <span className="text-gray-700">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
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
      <section className="py-20 bg-white">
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
              <div key={index} className="bg-gradient-to-br from-gray-50 to-cyan-50 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300">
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
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle, Users, Zap, Target, Code, Brain, Rocket } from 'lucide-react';
import { servicesData } from '../mock';

const IconMap = {
  Users,
  Zap,
  Target,
  Code,
  Brain,
  Rocket
};

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = servicesData.find(s => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Service Not Found</h1>
          <Link
            to="/services"
            className="inline-flex items-center space-x-2 text-cyan-600 hover:text-cyan-700 font-semibold"
          >
            <ArrowLeft size={20} />
            <span>Back to Services</span>
          </Link>
        </div>
      </div>
    );
  }

  const Icon = IconMap[service.icon];

  const serviceDetails = {
    'strategic-coaching': {
      subtitle: "Build Future-Ready Teams",
      description: "Unlock rapid, sustainable growth with proven coaching and team alignment. Move from gridlock to high-velocity execution using shift-left thinking and personalized mentoring.",
      benefits: [
        "Proactive 'shift-left' coaching—anticipate and overcome bottlenecks",
        "Feedforward: future-focused feedback, not just post-mortems", 
        "10× productivity methods for high-impact execution",
        "Founder and team mentoring to exit chaos and deliver results"
      ],
      targetAudience: ["Startup founders", "MSME leaders", "Ambitious teams"],
      results: ["Faster project delivery", "Improved team alignment", "Higher stakeholder confidence", "Reduced execution bottlenecks"],
      process: [
        "Initial team assessment and goal alignment",
        "Implement feedforward coaching methodology",
        "Establish shift-left thinking practices",
        "Continuous mentoring and progress tracking"
      ]
    },
    'digital-transformation': {
      subtitle: "Boost Efficiency—Reduce Waste",
      description: "Uncover hidden inefficiencies and deploy practical AI-powered solutions. Embed scalable, feedback-driven systems for lasting results with hands-on support.",
      benefits: [
        "In-depth workflow diagnostics to uncover hidden drag",
        "Implementation of AI-powered efficiency tools",
        "Early and ongoing alignment of staff/stakeholders",
        "Hands-on support: process, people, and post-launch"
      ],
      targetAudience: ["SMEs", "Scale-ups", "Organizations ready to modernize"],
      results: ["Up to 40% cost reduction", "Streamlined operations", "Improved efficiency", "Better stakeholder buy-in"],
      process: [
        "Digital readiness assessment",
        "Workflow analysis and bottleneck identification", 
        "AI solution design and implementation",
        "Change management and adoption support"
      ]
    },
    'agile-leadership': {
      subtitle: "Deliver Projects Faster",
      description: "Guided by expert agile facilitation—your ideas reach market, faster. Plan, manage, and launch products leanly with what matters most built first.",
      benefits: [
        "Agile coaching and facilitation for your team's unique context",
        "Sprint and roadmap management: from chaos to clarity", 
        "Ongoing guidance through change, risk, and competing priorities",
        "MVP planning/launch: build what matters—nothing more, nothing less"
      ],
      targetAudience: ["Product teams", "Project owners", "Business leaders"],
      results: ["Faster time-to-market", "Improved stakeholder alignment", "Better risk management", "Higher project success rates"],
      process: [
        "Agile maturity assessment",
        "Custom agile framework design",
        "Team training and facilitation",
        "Continuous improvement coaching"
      ]
    },
    'saas-development': {
      subtitle: "Rapid MVP Launch",
      description: "Design and build your minimum viable product for fast market validation. Get scalable automation tools and tailored digital solutions that grow with your business.",
      benefits: [
        "Lean MVP creation for fast validation",
        "Custom digital tools to boost operational impact",
        "Solutions perfectly tailored to your processes—not generic SaaS",
        "Hourly/weekly check-ins for real-time feedback"
      ],
      targetAudience: ["Ambitious founders", "Organizations with ideas to build"],
      results: ["Rapid market validation", "Custom solutions", "Scalable architecture", "Reduced development costs"],
      process: [
        "Product discovery and validation",
        "MVP design and development",
        "User testing and feedback integration",
        "Scaling and feature expansion"
      ]
    },
    'ai-optimization': {
      subtitle: "Achieve 30–40% Cost Reduction",
      description: "Digital reengineering for real, measurable savings. Use AI to streamline operations, reduce manual work, and cut errors with seamless integration.",
      benefits: [
        "Digital reengineering: spot and streamline wasteful manual steps",
        "Plug-in AI solutions that reduce drudgery, increase reliability",
        "Hands-on deployment and adoption coaching",
        "Low-risk deployment into your current workflows"
      ],
      targetAudience: ["Any business wanting to cut costs", "Efficiency-focused organizations"],
      results: ["30-40% cost reduction", "Automated processes", "Reduced errors", "Improved reliability"],
      process: [
        "Process mapping and analysis",
        "AI solution identification and design",
        "Pilot implementation and testing",
        "Full deployment and optimization"
      ]
    },
    'team-empowerment': {
      subtitle: "Unlock High-Velocity Performance",
      description: "Leadership programs and team workshops designed for today's challenges. Sustainable systems that keep motivation and results high, even as you scale.",
      benefits: [
        "Leadership and change workshops (remote/in-person available)",
        "Workflow automation consulting: work smarter, not harder",
        "Ongoing support for high-velocity, empowered teams",
        "Culture codification for multi-site or hybrid teams"
      ],
      targetAudience: ["Leaders", "HR teams", "Teams wanting high performance"],
      results: ["Higher team engagement", "Improved performance", "Better leadership skills", "Sustainable culture"],
      process: [
        "Team performance assessment",
        "Leadership development program design",
        "Workshop delivery and training",
        "Ongoing coaching and support"
      ]
    }
  };

  const details = serviceDetails[slug] || {};

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-cyan-50 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <Link
            to="/services"
            className="inline-flex items-center space-x-2 text-cyan-600 hover:text-cyan-700 font-semibold mb-8"
          >
            <ArrowLeft size={20} />
            <span>Back to Services</span>
          </Link>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-6">
                <Icon className="text-white" size={32} />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {service.title}
              </h1>
              <h2 className="text-2xl text-cyan-600 font-semibold mb-6">
                {details.subtitle}
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {details.description}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <span>Get Started Today</span>
                <ArrowRight size={20} />
              </Link>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Who's It For:</h3>
              <div className="flex flex-wrap gap-3">
                {details.targetAudience?.map((audience, index) => (
                  <span key={index} className="bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-sm font-medium">
                    {audience}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">What You Get</h2>
              <ul className="space-y-4">
                {details.benefits?.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="text-cyan-500 mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-gray-700 leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Expected Results</h2>
              <ul className="space-y-4">
                {details.results?.map((result, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-8 h-8 bg-cyan-500 text-white rounded-full flex items-center justify-center mr-3 text-sm font-bold flex-shrink-0">
                      ✓
                    </div>
                    <span className="text-gray-700 leading-relaxed">{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Process</h2>
            <p className="text-xl text-gray-600">How we deliver results for your business</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {details.process?.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-white">{index + 1}</span>
                </div>
                <p className="text-gray-700 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-500 to-blue-500">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-cyan-100 mb-8">
            Let's discuss how {service.title.toLowerCase()} can transform your business. 
            Book your complimentary strategy session today.
          </p>
          <Link
            to="/contact"
            className="bg-white text-cyan-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 inline-flex items-center space-x-2"
          >
            <span>Schedule Your Free Consultation</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
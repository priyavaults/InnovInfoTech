import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Linkedin, Globe, ArrowRight } from 'lucide-react';
import { contactData } from '../mock';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <img 
              src="https://customer-assets.emergentagent.com/job_da24f90b-1e58-431d-9e42-d68479fe634b/artifacts/yzhew6c1_02.png" 
              alt="InnovInfo" 
              className="h-10 w-auto"
            />
            <p className="text-gray-300 text-sm leading-relaxed">
              Empowering businesses to achieve sustainable growth through people-first coaching and digital transformation.
            </p>
            <div className="flex space-x-4">
              <a
                href={`https://www.linkedin.com/in/${contactData.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition-colors duration-200"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { name: 'Home', path: '/' },
                { name: 'About', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Contact', path: '/contact' }
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {[
                'Strategic Coaching',
                'Digital Transformation',
                'Agile Leadership',
                'SaaS Development',
                'AI Optimization',
                'Team Empowerment'
              ].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="text-cyan-400" size={16} />
                <span className="text-gray-300 text-sm">{contactData.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-cyan-400" size={16} />
                <span className="text-gray-300 text-sm">{contactData.email}</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="text-cyan-400 mt-1" size={16} />
                <span className="text-gray-300 text-sm">{contactData.location}</span>
              </div>
            </div>
            
            {/* Company Links */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-gray-300 mb-3">Company Pages</h4>
              <div className="space-y-2">
                <a
                  href={contactData.companies.innovinfo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-colors duration-200 text-sm"
                >
                  <Linkedin size={14} />
                  <span>InnovInfo</span>
                </a>
                <a
                  href={contactData.companies.nexbyte}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-colors duration-200 text-sm"
                >
                  <Linkedin size={14} />
                  <span>NexByte Solutions</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to experience measurable, AI-powered growth?
            </h3>
            <p className="text-cyan-100 mb-6">
              Contact NexByte Solutions today and discover how we turn ideas into impactful, scalable results.
            </p>
            <Link
              to="/contact"
              className="bg-white text-cyan-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Get Started Today</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 InnovInfo (Unit of Nextbyte Private Limited.) | 
            Empowering growth through people-first coaching and digital innovation.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
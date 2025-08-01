import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star, Building, TrendingUp, Rocket } from 'lucide-react';
import { heroData, statsData, testimonialsData, successStoriesData, whyInnovInfoData, whoWeServeData } from '../mock';

const IconMap = {
  Building,
  TrendingUp,
  Rocket
};

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-cyan-50 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <h2 className="text-lg font-semibold text-cyan-600 mb-4">
              {heroData.subtitle}
            </h2>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              {heroData.title}
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
              {heroData.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/contact"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
              >
                <span>{heroData.ctaText}</span>
                <ArrowRight size={20} />
              </Link>
            </div>
            <p className="text-sm text-gray-500 mt-4 italic">
              {heroData.ctaSubtext}
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {statsData.map((stat, index) => (
              <div key={index} className="group">
                <div className="text-4xl md:text-5xl font-bold text-cyan-500 mb-2 group-hover:scale-110 transition-transform duration-200">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why InnovInfo Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">
              {whyInnovInfoData.title}
            </h2>
            <div className="w-32 h-1 bg-red-500 mx-auto mb-6"></div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              {whyInnovInfoData.subtitle}
            </h3>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-12">
              {whyInnovInfoData.description}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {whyInnovInfoData.points.map((point, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-3 h-3 bg-gray-800 rounded-full mb-6"></div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {point.title}:
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {whoWeServeData.title}
            </h2>
            <p className="text-xl text-gray-600">
              {whoWeServeData.subtitle}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {whoWeServeData.segments.map((segment, index) => {
              const Icon = IconMap[segment.icon];
              return (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-cyan-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-6">
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {segment.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {segment.description}
                  </p>
                  <ul className="space-y-3">
                    {segment.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start text-sm text-gray-600">
                        <CheckCircle className="text-cyan-500 mr-2 mt-0.5 flex-shrink-0" size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {successStoriesData.title}
            </h2>
            <p className="text-xl text-gray-600">
              {successStoriesData.subtitle}
            </p>
          </div>
          
          {successStoriesData.stories.map((story) => (
            <div key={story.id} className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-8 md:p-12 mb-8">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="mb-4">
                    <span className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm font-medium">
                      {story.industry}
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    {story.title}
                  </h3>
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-2">Challenge:</h4>
                    <p className="text-gray-600 mb-4">
                      {story.challenge}
                    </p>
                    <h4 className="font-semibold text-gray-900 mb-2">Solution:</h4>
                    <p className="text-gray-700 mb-6">
                      {story.solution}
                    </p>
                  </div>
                  <p className="text-lg font-semibold text-cyan-700 italic">
                    {story.impact}
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-6">Key Results:</h4>
                  <ul className="space-y-4">
                    {story.results.map((result, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <div className="w-8 h-8 bg-cyan-500 text-white rounded-full flex items-center justify-center mr-4 text-sm font-bold">
                          ✓
                        </div>
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600">
              Real results from real businesses
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonialsData.map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={20} />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonial.author}
                  </p>
                  <p className="text-cyan-600 text-sm">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-500 to-blue-500">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-cyan-100 mb-8">
            Book a complimentary strategy session and discover how we turn ideas into impactful, scalable results.
          </p>
          <Link
            to="/contact"
            className="bg-white text-cyan-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 inline-flex items-center space-x-2"
          >
            <span>Schedule Your Free Session</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
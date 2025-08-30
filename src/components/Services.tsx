import React from 'react';
import { MessageSquare, Users, Cog, PenTool, Heart, TrendingUp, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Users,
      title: 'AI Interviews',
      description: 'Intelligent interview automation with advanced candidate assessment and real-time feedback.',
      features: ['Automated Screening', 'Bias-Free Assessment', 'Real-time Analytics'],
      status: 'Live',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: MessageSquare,
      title: 'AI Customer Support',
      description: 'Live chatbots that provide instant, intelligent customer service 24/7.',
      features: ['Multi-language Support', 'Context Awareness', 'Human Handoff'],
      status: 'Available',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Cog,
      title: 'AI Business Automation',
      description: 'Streamline operations with intelligent workflow automation and process optimization.',
      features: ['Workflow Automation', 'Process Mining', 'Predictive Analytics'],
      status: 'Popular',
      gradient: 'from-green-500 to-teal-500',
    },
    {
      icon: PenTool,
      title: 'AI Content & Marketing',
      description: 'Generate compelling content and optimize marketing campaigns with AI-powered tools.',
      features: ['Content Generation', 'SEO Optimization', 'Campaign Analytics'],
      status: 'New',
      gradient: 'from-orange-500 to-red-500',
    },
    {
      icon: Heart,
      title: 'AI Healthcare Solutions',
      description: 'Revolutionary healthcare AI for diagnostics, patient care, and medical research.',
      features: ['Diagnostic AI', 'Patient Monitoring', 'Research Analytics'],
      status: 'Enterprise',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      icon: TrendingUp,
      title: 'AI Finance & Analytics',
      description: 'Advanced financial modeling, risk assessment, and predictive analytics solutions.',
      features: ['Risk Assessment', 'Fraud Detection', 'Market Prediction'],
      status: 'Premium',
      gradient: 'from-indigo-500 to-purple-500',
    },
  ];

  return (
    <section id="services" className="py-20 px-6 relative">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            AI Services & Solutions
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive AI solutions designed to transform your business operations and drive innovation across every industry.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group relative bg-white/5 dark:bg-gray-800/20 backdrop-blur-sm border border-white/10 dark:border-gray-700/20 rounded-2xl p-8 hover:bg-white/10 dark:hover:bg-gray-800/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Status Badge */}
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${service.gradient} text-white`}>
                  {service.status}
                </div>

                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-400 mb-6 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
                        <div className={`w-2 h-2 bg-gradient-to-r ${service.gradient} rounded-full mr-3`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Learn More Button */}
                  <button className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors duration-200 group-hover:translate-x-2 transform">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
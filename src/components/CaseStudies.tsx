import React from 'react';
import { ExternalLink, TrendingUp, Users, Clock } from 'lucide-react';

const CaseStudies: React.FC = () => {
  const projects = [
    {
      title: 'AI-Powered Recruitment Platform',
      company: 'TechCorp Solutions',
      description: 'Revolutionized their hiring process with intelligent candidate screening and automated interviews.',
      results: [
        { metric: '75%', label: 'Faster Hiring' },
        { metric: '90%', label: 'Accuracy Rate' },
        { metric: '60%', label: 'Cost Reduction' },
      ],
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Intelligent Customer Support Bot',
      company: 'RetailMax Inc.',
      description: 'Deployed 24/7 AI customer service that handles 80% of inquiries without human intervention.',
      results: [
        { metric: '24/7', label: 'Availability' },
        { metric: '95%', label: 'Satisfaction' },
        { metric: '80%', label: 'Auto-Resolution' },
      ],
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Healthcare Diagnostic AI',
      company: 'MedTech Innovations',
      description: 'Advanced AI system for medical image analysis and early disease detection.',
      results: [
        { metric: '98%', label: 'Accuracy' },
        { metric: '50%', label: 'Faster Diagnosis' },
        { metric: '1M+', label: 'Scans Analyzed' },
      ],
      image: 'https://images.pexels.com/photos/3825581/pexels-photo-3825581.jpeg?auto=compress&cs=tinysrgb&w=800',
      gradient: 'from-green-500 to-teal-500',
    },
  ];

  return (
    <section id="case-studies" className="py-20 px-6 relative">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Success Stories
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See how we've transformed businesses across industries with our cutting-edge AI solutions.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative bg-white/5 dark:bg-gray-800/20 backdrop-blur-sm border border-white/10 dark:border-gray-700/20 rounded-2xl overflow-hidden hover:bg-white/10 dark:hover:bg-gray-800/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
                <div className="absolute top-4 right-4">
                  <ExternalLink className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-sm text-blue-400 font-medium">{project.company}</p>
                </div>

                <p className="text-gray-400 mb-6 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {project.description}
                </p>

                {/* Results */}
                <div className="grid grid-cols-3 gap-4">
                  {project.results.map((result, idx) => (
                    <div key={idx} className="text-center">
                      <div className={`text-2xl font-bold bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent mb-1`}>
                        {result.metric}
                      </div>
                      <div className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
                        {result.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 flex items-center space-x-2 mx-auto">
            <span>View All Projects</span>
            <ExternalLink className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
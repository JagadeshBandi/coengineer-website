'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CodeBracketIcon,
  CpuChipIcon,
  LightBulbIcon,
  CloudIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  DevicePhoneMobileIcon,
  CommandLineIcon,
  CircleStackIcon,
  CogIcon,
  BriefcaseIcon,
} from '@heroicons/react/24/outline';
import ServicesNetworkAnimation from '@/components/ServicesNetworkAnimation';
import ProjectStartAnimation from '@/components/ProjectStartAnimation';

interface Service {
  title: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  features: string[];
  technologies: string[];
  bgImage: string;
  accent: string;
}

interface Specialty {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  color: string;
}

export default function Services() {
  const [activeService, setActiveService] = useState<number | null>(null);

  const services: Service[] = [
    {
      title: 'Custom Software Development',
      description: 'End-to-end development of tailored software solutions that perfectly match your business requirements.',
      icon: CodeBracketIcon,
      features: ['Web Applications', 'Mobile Apps', 'Desktop Software', 'API Development'],
      technologies: ['React', 'Node.js', 'Python', '.NET'],
      bgImage: '/services/custom-software-development.svg',
      accent: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Technical Consulting',
      description: 'Strategic guidance on technology decisions and implementation approaches.',
      icon: LightBulbIcon,
      features: ['Architecture Design', 'Tech Stack Selection', 'Code Reviews', 'Best Practices'],
      technologies: ['Cloud Architecture', 'DevOps', 'Agile', 'Security'],
      bgImage: '/services/technical-consulting.svg',
      accent: 'from-violet-500 to-purple-500',
    },
    {
      title: 'System Integration',
      description: 'Seamless integration of different systems and applications for improved efficiency.',
      icon: CpuChipIcon,
      features: ['API Integration', 'Legacy System Migration', 'Data Synchronization', 'Workflow Automation'],
      technologies: ['REST APIs', 'GraphQL', 'ESB', 'Microservices'],
      bgImage: '/services/system-integration.svg',
      accent: 'from-emerald-500 to-teal-500',
    },
    {
      title: 'Cloud Solutions',
      description: 'Modern cloud-based solutions for scalability and reliability.',
      icon: CloudIcon,
      features: ['Cloud Migration', 'Infrastructure Setup', 'Serverless Architecture', 'Cloud Optimization'],
      technologies: ['AWS', 'Azure', 'GCP', 'Kubernetes'],
      bgImage: '/services/cloud-solutions.svg',
      accent: 'from-sky-500 to-blue-500',
    },
    {
      title: 'Security Solutions',
      description: 'Implementing robust security measures to protect your digital assets.',
      icon: ShieldCheckIcon,
      features: ['Security Audits', 'Authentication Systems', 'Data Encryption', 'Compliance Implementation'],
      technologies: ['OAuth', 'JWT', 'SSL/TLS', 'Firewalls'],
      bgImage: '/services/security-solutions.svg',
      accent: 'from-red-500 to-rose-500',
    },
    {
      title: 'Analytics & Data',
      description: 'Transform your data into actionable insights for better decision making.',
      icon: ChartBarIcon,
      features: ['Data Analytics', 'Business Intelligence', 'Reporting Systems', 'Data Visualization'],
      technologies: ['Tableau', 'Power BI', 'Python', 'R'],
      bgImage: '/services/analytics-data.svg',
      accent: 'from-amber-500 to-orange-500',
    },
  ];

  const specialties: Specialty[] = [
    { icon: DevicePhoneMobileIcon, title: 'Mobile Development', description: 'Native and cross-platform mobile applications', color: 'from-blue-500 to-cyan-500' },
    { icon: CommandLineIcon, title: 'DevOps', description: 'Continuous integration and deployment', color: 'from-violet-500 to-purple-500' },
    { icon: CircleStackIcon, title: 'Database Design', description: 'Optimized data storage solutions', color: 'from-emerald-500 to-teal-500' },
    { icon: CogIcon, title: 'Process Automation', description: 'Streamlined business workflows', color: 'from-amber-500 to-orange-500' },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <div className="relative hero-gradient text-white py-36 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.06]" />
        <ServicesNetworkAnimation />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #22c55e 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto container-padding relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-white/80 text-sm mb-6">
            <BriefcaseIcon className="w-4 h-4 text-primary-400" />
            End-to-end software solutions
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-xl max-w-2xl text-white/70 leading-relaxed">
            Comprehensive software solutions tailored to your business needs — from concept to deployment.
          </p>
        </div>
      </div>

      {/* ── Services Grid ── */}
      <section className="py-28 section-gradient">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <span className="tag mb-4 inline-block">What We Offer</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Full-Spectrum Solutions</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              From concept to deployment, we provide end-to-end software solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl cursor-pointer"
                onMouseEnter={() => setActiveService(index)}
                onMouseLeave={() => setActiveService(null)}
                style={{ minHeight: '420px' }}
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${service.bgImage})` }}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-slate-900/50 group-hover:from-slate-950 group-hover:via-slate-900/70 group-hover:to-slate-900/40 transition-all duration-500" />
                {/* Accent top border */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.accent} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />

                {/* Content */}
                <div className="relative p-8 text-white h-full flex flex-col justify-between" style={{ minHeight: '420px' }}>
                  <div>
                    <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${service.accent} mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-white transition-colors">{service.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed group-hover:text-white/80 transition-colors">
                      {service.description}
                    </p>
                  </div>

                  <div className={`space-y-5 transition-all duration-500 ${activeService === index ? 'opacity-100 translate-y-0' : 'opacity-70 translate-y-2'}`}>
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest font-bold text-primary-400 mb-3">Key Features</h4>
                      <ul className="space-y-1.5">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-xs text-white/80">
                            <CheckCircleIcon className="h-3.5 w-3.5 text-primary-400 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {service.technologies.map((tech, idx) => (
                        <span key={idx} className="px-2.5 py-1 bg-white/10 backdrop-blur-sm border border-white/15 text-white/80 rounded-full text-[10px] font-medium hover:bg-white/20 transition-colors">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Specialties ── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <span className="tag mb-4 inline-block">Deep Expertise</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Our Specialties</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Areas where we excel and deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialties.map((specialty, index) => (
              <div
                key={index}
                className="group relative flex flex-col items-center text-center p-8 rounded-3xl border border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-400 hover:-translate-y-2 overflow-hidden cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${specialty.color} opacity-0 group-hover:opacity-5 transition-opacity duration-400`} />
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${specialty.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <specialty.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-gray-800">{specialty.title}</h3>
                <p className="text-sm text-gray-500 group-hover:text-gray-600 transition-colors">{specialty.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <ProjectStartAnimation />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.06]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #22c55e 0%, transparent 70%)' }} />
        <div className="relative max-w-3xl mx-auto container-padding text-center">
          <span className="tag mb-6 inline-block border-white/20 bg-white/10 text-white">Start Today</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-white/70 mb-10">
            Let's build something exceptional together. Our team is ready to help.
          </p>
          <Link href="/contact" className="btn-primary inline-flex items-center gap-2 group text-base px-10 py-4">
            Get Started Today
            <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}
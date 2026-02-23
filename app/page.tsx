'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  CodeBracketIcon,
  CpuChipIcon,
  LightBulbIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ChartBarIcon,
  CloudIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import AnimatedTechBackground from '@/components/AnimatedTechBackground';

interface Service {
  title: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  features: string[];
  color: string;
}

interface Stat {
  label: string;
  value: string;
  suffix?: string;
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  const services: Service[] = [
    {
      title: 'Custom Software Development',
      description: 'Tailored solutions built with cutting-edge technology to solve your unique business challenges.',
      icon: CodeBracketIcon,
      features: ['Web Applications', 'Mobile Apps', 'Enterprise Software', 'API Development'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Technical Consulting',
      description: 'Expert guidance on architecture, technology stack, and best practices for your projects.',
      icon: LightBulbIcon,
      features: ['Architecture Design', 'Tech Stack Selection', 'Code Reviews', 'Performance Optimization'],
      color: 'from-violet-500 to-purple-500',
    },
    {
      title: 'System Integration',
      description: 'Seamless integration of new and existing systems to optimize your business operations.',
      icon: CpuChipIcon,
      features: ['API Integration', 'Legacy Systems', 'Data Migration', 'Cloud Solutions'],
      color: 'from-emerald-500 to-teal-500',
    },
  ];

  const stats: Stat[] = [
    { label: 'Projects Delivered', value: '100', suffix: '+' },
    { label: 'Happy Clients', value: '50', suffix: '+' },
    { label: 'Team Members', value: '25', suffix: '+' },
    { label: 'Years Experience', value: '10', suffix: '+' },
  ];

  const expertise = [
    { name: 'Cloud Services', icon: CloudIcon, desc: 'AWS, Azure, GCP' },
    { name: 'Data Analytics', icon: ChartBarIcon, desc: 'BI & Insights' },
    { name: 'Cybersecurity', icon: ShieldCheckIcon, desc: 'Zero-trust security' },
    { name: 'Development', icon: CodeBracketIcon, desc: 'Full-stack solutions' },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 hero-gradient"
          style={{
            backgroundPosition: `${mousePos.x * 30}% ${mousePos.y * 30}%`,
          }}
        />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.06]" />
        <AnimatedTechBackground />

        {/* Floating orbs */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #22c55e 0%, transparent 70%)',
            left: `${20 + mousePos.x * 10}%`,
            top: `${10 + mousePos.y * 10}%`,
            transition: 'left 0.6s ease, top 0.6s ease',
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)',
            right: `${10 + mousePos.x * 8}%`,
            bottom: `${15 + mousePos.y * 8}%`,
            transition: 'right 0.8s ease, bottom 0.8s ease',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-white/80 text-sm mb-8 animate-slide-up">
              <SparklesIcon className="w-4 h-4 text-primary-400" />
              Trusted by 50+ companies worldwide
            </div>

            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white mb-8 tracking-tight leading-none animate-slide-up"
              style={{ animationDelay: '0.1s' }}
            >
              Transform Your
              <span className="block mt-2 gradient-text">Ideas Into Reality</span>
            </h1>

            <p
              className="text-xl md:text-2xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed animate-slide-up"
              style={{ animationDelay: '0.2s' }}
            >
              We build exceptional software solutions that drive business growth and innovation.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up"
              style={{ animationDelay: '0.3s' }}
            >
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2 group">
                Get Started
                <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/services" className="btn-outline inline-flex items-center gap-2 group">
                Explore Services
                <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg className="fill-white w-full" viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
          </svg>
        </div>
      </section>

      {/* ── Clients Scrolling Banner ── */}
      <section className="py-14 bg-white relative z-10 overflow-hidden border-b border-gray-100">
        <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-widest mb-10">
          Trusted by leading organisations
        </p>

        {(() => {
          const clients = [
            { name: 'Sky', logo: '/logos/sky.svg' },
            { name: 'Betfair', logo: '/logos/betfair.svg' },
            { name: 'HMRC', logo: '/logos/hmrc.svg' },
            { name: 'HM Land Registry', logo: '/logos/hmlr.svg' },
            { name: 'Three', logo: '/logos/three.svg' },
            { name: 'blinkbox', logo: '/logos/blinkbox.svg' },
            { name: 'Barclaycard', logo: '/logos/barclaycard.svg' },
            { name: 'Network International', logo: '/logos/network-international.svg' },
            { name: 'EE', logo: '/logos/ee.svg' },
            { name: 'Awaze', logo: '/logos/awaze.svg' },
            { name: 'Transport for Greater Manchester', logo: '/logos/tfgm.svg' },
            { name: 'WTW', logo: '/logos/wtw.svg' },
          ];

          const LogoCard = ({ client }: { client: { name: string; logo: string } }) => (
            <div className="flex-shrink-0 mx-6">
              <div
                className="flex items-center justify-center w-44 h-20 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 px-3 overflow-hidden"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="h-12 w-auto max-w-[140px] object-contain"
                  draggable={false}
                />
              </div>
            </div>
          );

          const doubled = [...clients, ...clients];

          return (
            <div className="space-y-5">
              <div className="relative flex overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-28 z-10 pointer-events-none"
                  style={{ background: 'linear-gradient(to right, white 40%, transparent)' }} />
                <div className="absolute right-0 top-0 bottom-0 w-28 z-10 pointer-events-none"
                  style={{ background: 'linear-gradient(to left, white 40%, transparent)' }} />
                <div className="flex items-center animate-marquee">
                  {doubled.map((c, i) => <LogoCard key={i} client={c} />)}
                </div>
              </div>
            </div>
          );
        })()}
      </section>

      {/* ── Stats ── */}
      <section className="py-20 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="group text-center p-6 rounded-2xl border border-gray-100 hover:border-primary-200 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors duration-300">
                  {stat.value}<span className="text-primary-500">{stat.suffix}</span>
                </div>
                <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="section-padding section-gradient">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <span className="tag mb-4 inline-block">What We Do</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Our Core Services</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Comprehensive software solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="group relative bg-white rounded-3xl p-8 border border-gray-100 overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:border-transparent cursor-pointer"
                onMouseEnter={() => setHoveredService(i)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                <div className={`absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-all duration-500 group-hover:scale-150`} />

                <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${service.color} mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="h-7 w-7 text-white" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-800">{service.title}</h3>
                <p className="text-gray-500 mb-6 text-sm leading-relaxed">{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((f, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <CheckCircleIcon className="h-4 w-4 text-primary-500 mr-2 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className={`mt-6 flex items-center text-sm font-semibold transition-all duration-300 ${hoveredService === i ? 'text-primary-600 translate-x-1' : 'text-gray-400'}`}>
                  Learn more <ArrowRightIcon className="w-4 h-4 ml-1" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-primary inline-flex items-center gap-2 group">
              View All Services
              <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Expertise ── */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <span className="tag mb-4 inline-block">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Technologies We Master</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              We leverage cutting-edge technologies to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {expertise.map((item, i) => (
              <div
                key={i}
                className="group flex flex-col items-center text-center p-8 rounded-3xl border border-gray-100 hover:border-primary-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-50 to-accent-50 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                  <item.icon className="h-8 w-8 text-primary-600 group-hover:text-primary-700 transition-colors" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">{item.name}</h3>
                <p className="text-xs text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.06]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #22c55e 0%, transparent 70%)' }} />

        <div className="relative max-w-7xl mx-auto container-padding">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="tag mb-6 inline-block border-white/20 bg-white/10 text-white">Let's Work Together</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                Ready to Start Your Next Project?
              </h2>
              <p className="text-xl text-white/70 mb-10 leading-relaxed">
                Let's discuss how we can help you achieve your goals with our expert software solutions.
              </p>
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2 group">
                Contact Us Today
                <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="glass-card p-8">
              <h3 className="text-xl font-bold text-white mb-6">Why Choose CoEngineer?</h3>
              <ul className="space-y-5">
                {[
                  'Expert team with proven track record',
                  'Cutting-edge technology solutions',
                  'Agile development methodology',
                  'Dedicated support and maintenance',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 group/item">
                    <div className="w-8 h-8 rounded-full bg-primary-500/20 border border-primary-500/30 flex items-center justify-center flex-shrink-0 group-hover/item:bg-primary-500/40 transition-colors">
                      <CheckCircleIcon className="h-4 w-4 text-primary-400" />
                    </div>
                    <span className="text-white/80 text-sm group-hover/item:text-white transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

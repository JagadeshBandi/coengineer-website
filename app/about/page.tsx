'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  UserGroupIcon,
  RocketLaunchIcon,
  GlobeAmericasIcon,
  CubeTransparentIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  BuildingOfficeIcon,
  LightBulbIcon,
} from '@heroicons/react/24/outline';
import AboutCompanyAnimation from '@/components/AboutCompanyAnimation';
import IdeasToRealityAnimation from '@/components/IdeasToRealityAnimation';

export default function About() {
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);

  const values = [
    {
      title: 'Innovation',
      description: 'We stay at the forefront of technology to deliver cutting-edge solutions that redefine what\'s possible.',
      icon: LightBulbIcon,
      color: 'from-violet-500 to-purple-500',
    },
    {
      title: 'Excellence',
      description: 'We maintain the highest standards in code quality and project delivery, every single time.',
      icon: RocketLaunchIcon,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Partnership',
      description: 'We build lasting relationships with our clients through trust, transparency and collaboration.',
      icon: UserGroupIcon,
      color: 'from-emerald-500 to-teal-500',
    },
  ];

  const achievements = [
    { icon: GlobeAmericasIcon, title: 'Global Reach', description: 'Serving clients across 15+ countries', stat: '15+', color: 'from-blue-500 to-cyan-500' },
    { icon: CubeTransparentIcon, title: 'Innovation Awards', description: '5+ industry recognition awards', stat: '5+', color: 'from-violet-500 to-purple-500' },
    { icon: ShieldCheckIcon, title: 'Security First', description: 'ISO 27001 certified operations', stat: '100%', color: 'from-emerald-500 to-teal-500' },
  ];

  const team = [
    { name: 'Chandra Kummeta', role: 'Founder & CEO', initials: 'CK', color: 'from-blue-500 to-cyan-500' },
    { name: 'Engineering Team', role: 'Full-Stack Developers', initials: 'ET', color: 'from-violet-500 to-purple-500' },
    { name: 'Solutions Team', role: 'Technical Consultants', initials: 'ST', color: 'from-emerald-500 to-teal-500' },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <div className="relative hero-gradient text-white py-36 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.06]" />
        <AboutCompanyAnimation />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto container-padding relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-white/80 text-sm mb-6">
            <BuildingOfficeIcon className="w-4 h-4 text-primary-400" />
            Our story & mission
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            About <span className="gradient-text">CoEngineer</span>
          </h1>
          <p className="text-xl max-w-2xl text-white/70 leading-relaxed">
            Building tomorrow's software solutions with expertise, passion and innovation.
          </p>
        </div>
      </div>

      {/* ── Who We Are ── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="tag mb-4 inline-block">Who We Are</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                Transforming Ideas Into <span className="gradient-text">Exceptional Software</span>
              </h2>
              <div className="space-y-4 text-gray-500 leading-relaxed mb-8">
                <p>
                  CoEngineer is a leading software consultancy firm specializing in delivering
                  innovative solutions for businesses of all sizes. With our team of expert
                  developers and consultants, we transform complex challenges into elegant,
                  efficient software solutions.
                </p>
                <p>
                  Based in Feltham, UK, we combine technical expertise with business
                  acumen to help our clients achieve their digital transformation goals.
                  Our commitment to excellence and continuous learning ensures we stay
                  at the forefront of technology trends.
                </p>
              </div>
              <ul className="space-y-3 mb-10">
                {['Expert team with 10+ years experience', 'Agile & transparent development process', 'Dedicated post-launch support'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <CheckCircleIcon className="h-5 w-5 text-primary-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2 group">
                Work With Us
                <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="space-y-4">
              {values.map((value, i) => (
                <div
                  key={i}
                  className="group relative flex items-start gap-5 p-6 rounded-3xl border border-gray-100 hover:border-transparent hover:shadow-xl transition-all duration-400 overflow-hidden cursor-pointer"
                  onMouseEnter={() => setHoveredValue(i)}
                  onMouseLeave={() => setHoveredValue(null)}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-5 transition-opacity duration-400`} />
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <value.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-gray-800">{value.title}</h3>
                    <p className="text-sm text-gray-500 group-hover:text-gray-600 transition-colors leading-relaxed">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Achievements ── */}
      <section className="py-28 section-gradient">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <span className="tag mb-4 inline-block">Track Record</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Our Achievements</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Recognition of our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((a, i) => (
              <div
                key={i}
                className="group relative flex flex-col items-center text-center p-10 rounded-3xl bg-white border border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-400 hover:-translate-y-2 overflow-hidden cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${a.color} opacity-0 group-hover:opacity-5 transition-opacity duration-400`} />
                <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${a.color} flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                  <a.icon className="h-10 w-10 text-white" />
                </div>
                <div className="text-4xl font-extrabold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">{a.stat}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{a.title}</h3>
                <p className="text-sm text-gray-500">{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <span className="tag mb-4 inline-block">The People</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Passionate engineers and consultants dedicated to your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <div
                key={i}
                className="group flex flex-col items-center text-center p-10 rounded-3xl border border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-400 hover:-translate-y-2 cursor-pointer overflow-hidden relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${member.color} opacity-0 group-hover:opacity-5 transition-opacity duration-400`} />
                <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${member.color} flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-2xl font-extrabold text-white">{member.initials}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-sm text-gray-500 group-hover:text-primary-600 transition-colors font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <IdeasToRealityAnimation />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.06]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #22c55e 0%, transparent 70%)' }} />
        <div className="relative max-w-3xl mx-auto container-padding text-center">
          <span className="tag mb-6 inline-block border-white/20 bg-white/10 text-white">Let's Connect</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            Ready to Transform Your Ideas Into Reality?
          </h2>
          <p className="text-xl text-white/70 mb-10">
            Let's build something great together. Reach out to our team today.
          </p>
          <Link href="/contact" className="btn-primary inline-flex items-center gap-2 group text-base px-10 py-4">
            Get Started
            <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}

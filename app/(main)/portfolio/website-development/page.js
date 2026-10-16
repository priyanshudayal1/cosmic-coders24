"use client";

import React from "react";
import {
  UtensilsCrossed,
  Code,
  Smartphone,
  Search,
  Zap,
  Globe,
  Car,
  Sparkles,
  Stethoscope,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import SpotlightCard from "@/components/ui/SpotlightCard";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceHero from "@/components/Services/ServiceHero";
import GlassButton from "@/components/ui/GlassButton";
import ImageCarousel from "@/components/ui/ImageCarousel";

const carouselImages = [
  { src: "/assets/portfolio/websites/website-01.png", alt: "Shree Tattva - Astrology Website", link: "https://www.shreetattva.com" },
  { src: "/assets/portfolio/websites/website-02.png", alt: "Vaishnav Travels", link: "https://www.vaishnavtravelsco.com" },
  { src: "/assets/portfolio/websites/website-03.png", alt: "Vaishnav Travels", link: "https://www.vaishnavtravelsco.com" },
  { src: "/assets/portfolio/websites/website-04.png", alt: "MS Raghav Enterprise", link: "https://www.msraghaventerprises.com" },
  { src: "/assets/portfolio/websites/website-05.png", alt: "Niematuh Foodstuff Trading", link: "https://www.niematuh.com" },
  { src: "/assets/portfolio/websites/website-06.png", alt: "Little's Clinic - Pediatric Clinic Website", link: "https://www.littlesclinic.com" },
];

export default function WebsiteDevelopmentPortfolio() {
  const projects = [
    {
      title: "Shree Tattva - Astrology Website",
      description:
        "Comprehensive eCommerce and consultation platform offering astrology, Vastu, and numerology services. Includes expert consultation booking and spiritual product sales.",
      tech: ["Next.js", "React", "Node.js", "MongoDB"],
      link: "https://www.shreetattva.com",
      icon: Sparkles,
    },
    {
      title: "Vaishnav Travels",
      description:
        "High-performance corporate mobility website for a leader trusted by brands like Reliance JIO and Vodafone Idea. Showcases premium fleet and nationwide operations.",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      link: "https://www.vaishnavtravelsco.com",
      icon: Car,
    },
    {
      title: "Niematuh Foodstuff Trading",
      description:
        "Modern website for a UAE-based global food importer, reflecting international supply chain standards and premium product offerings.",
      tech: ["Next.js", "React", "Tailwind CSS"],
      link: "https://www.niematuh.com",
      icon: UtensilsCrossed,
    },
    {
      title: "MS Raghav Enterprise",
      description:
        "Global export–import company website connecting agricultural and FMCG products to international markets. Supported by US-FDA and D-U-N-S® registrations.",
      tech: ["Next.js", "React", "Tailwind CSS"],
      link: "https://www.msraghaventerprises.com",
      icon: Globe,
    },
    {
      title: "Little's Clinic",
      description:
        "Pediatric clinic and child vaccination centre website in Bengaluru with online appointment requests, vaccination tracking, and click-to-call and WhatsApp contact.",
      tech: ["Next.js", "React", "Tailwind CSS"],
      link: "https://www.littlesclinic.com",
      icon: Stethoscope,
    },
  ];

  const strengths = [
    { icon: Code, title: "Full-Stack", description: "End-to-end development" },
    {
      icon: Smartphone,
      title: "Responsive",
      description: "Mobile-first design",
    },
    {
      icon: Search,
      title: "SEO Optimized",
      description: "Built for visibility",
    },
    {
      icon: Zap,
      title: "High Performance",
      description: "Lightning-fast loading",
    },
  ];

  return (
    <div className="min-h-screen bg-site-bg text-white selection:bg-purple-500/30">
      <ServiceHero
        title="Website Development"
        highlightedText="Projects"
        subtitle="From business websites to custom web applications, our projects showcase innovative solutions optimized for search rankings, fast loading speeds, mobile-first performance, and higher conversions."
        showCta={false}
        compact
      />

      <section className="pt-6 pb-12 md:pt-8 md:pb-16">
        <ImageCarousel images={carouselImages} duration="50s" href="#featured-projects" />

        <div className="flex justify-center mt-10 md:mt-12 px-4 sm:px-6">
          <GlassButton
            href="/services/website-development"
            className="px-8 py-4 text-lg bg-white/10 hover:bg-white/20 border-white/10"
          >
            Get Your Website
          </GlassButton>
        </div>
      </section>

      <section className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Our Approach"
            title="Built for Performance & Scale"
            subtitle=""
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {strengths.map((item, idx) => (
              <SpotlightCard
                key={idx}
                className="h-full bg-white/5 border-white/10 p-6 text-center group hover:bg-white/10 transition-all duration-300"
              >
                <div className="mb-4 inline-flex p-3 rounded-2xl bg-white/5 border border-white/10 text-purple-400 group-hover:text-white group-hover:bg-purple-600/20 transition-colors duration-300 mx-auto">
                  <item.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400">{item.description}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section id="featured-projects" className="py-12 md:py-20 px-4 sm:px-6 bg-white/5 scroll-mt-28">
        <div className="max-w-[96rem] mx-auto">
          <SectionHeading
            eyebrow="Our Work"
            title="Featured Web Projects"
            subtitle="From e-commerce platforms to SaaS dashboards, see how we craft digital experiences that convert."
            titleClassName="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 tracking-tight drop-shadow-lg relative z-10"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <SpotlightCard
                key={index}
                className="h-full bg-white/5 border-white/10 p-6 flex flex-col group hover:bg-white/10 transition-all duration-300"
              >
                <div className="mb-6 inline-flex p-4 rounded-2xl bg-white/5 border border-white/10 text-purple-400 group-hover:text-white group-hover:bg-purple-600/20 transition-colors duration-300 w-fit">
                  <project.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-3 group-hover:text-purple-200 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-400 mb-4 grow group-hover:text-gray-300 transition-colors duration-300">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs border border-purple-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors mt-auto"
                >
                  <span className="text-sm font-medium">View Project</span>
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <SpotlightCard
            className="w-full rounded-2xl md:rounded-[2.5rem] border border-white/10 bg-linear-to-b from-site-card-from to-site-card-to p-6 sm:p-8 md:p-16 text-center relative overflow-hidden group"
            spotlightColor="rgba(163, 113, 247, 0.3)"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-0.5 bg-linear-to-r from-transparent via-purple-500 to-transparent blur-sm pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px bg-linear-to-r from-transparent via-purple-400 to-transparent pointer-events-none" />

            <SectionHeading
              eyebrow="Let's Build"
              title="Ready to Build Your Website?"
              subtitle="From startups to enterprises, we create websites that drive real business results."
            />

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <GlassButton
                href="/services/website-development"
                className="bg-white/10 hover:bg-white/20"
              >
                Explore Web Services
              </GlassButton>
              <GlassButton
                href="/about-contact"
                className="bg-purple-500/20 hover:bg-purple-500/30 border-purple-500/30"
              >
                Contact Us
              </GlassButton>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </div>
  );
}

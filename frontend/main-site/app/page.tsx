import { cms } from '@/lib/api';
import JsonLd from '@/components/ui/JsonLd';
import HeroSection from '@/components/sections/HeroSection';
import ChatbotFeatureSection from '@/components/sections/ChatbotFeatureSection';
import OurStorySection from '@/components/sections/OurStorySection';
import TeamSection from '@/components/sections/TeamSection';
import VisionMissionSection from '@/components/sections/VisionMissionSection';
import WhatWeDoSection from '@/components/sections/WhatWeDoSection';
import HowWeWorkSection from '@/components/sections/HowWeWorkSection';
import TrustStatsSection from '@/components/sections/TrustStatsSection';
import JapanPartnershipSection from '@/components/sections/JapanPartnershipSection';
import RnDProjectsSection from '@/components/sections/RnDProjectsSection';
import CollaboratorsSection from '@/components/sections/CollaboratorsSection';
import WhyPartnerSection from '@/components/sections/WhyPartnerSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import ContactCTASection from '@/components/sections/ContactCTASection';

export const revalidate = 3600; // ISR: revalidate hourly

async function fetchHomeData() {
  const [teamMembers, trustStats, testimonials, collaborators, projects] =
    await Promise.allSettled([
      cms.getTeamMembers(),
      cms.getTrustStats(),
      cms.getTestimonials(),
      cms.getCollaborators(),
      cms.getProjects(),
    ]);

  return {
    teamMembers: teamMembers.status === 'fulfilled' ? teamMembers.value : [],
    trustStats: trustStats.status === 'fulfilled' ? trustStats.value : [],
    testimonials: testimonials.status === 'fulfilled' ? testimonials.value : [],
    collaborators: collaborators.status === 'fulfilled' ? collaborators.value : [],
    projects: projects.status === 'fulfilled' ? projects.value : [],
  };
}

export default async function HomePage() {
  const { teamMembers, trustStats, testimonials, collaborators, projects } =
    await fetchHomeData();

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Mosaique Private Limited',
    url: 'https://mosaique.link',
    logo: 'https://mosaique.link/logo.png',
    description: 'India–Japan bridge company offering JLPT training, SSW visa staffing, tech consulting, and digital solutions.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Coimbatore',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'hello@mosaique.link',
      contactType: 'customer service',
    },
    sameAs: [
      'https://linkedin.com/company/mosaique-link',
      'https://twitter.com/mosaique_link',
    ],
  };

  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <HeroSection />
      <ChatbotFeatureSection />
      <OurStorySection />
      <TeamSection members={teamMembers} />
      <VisionMissionSection />
      <WhatWeDoSection />
      <HowWeWorkSection />
      <TrustStatsSection stats={trustStats} />
      <JapanPartnershipSection />
      <RnDProjectsSection projects={projects} />
      <CollaboratorsSection collaborators={collaborators} />
      <WhyPartnerSection />
      <TestimonialsSection testimonials={testimonials} />
      <ContactCTASection />
    </>
  );
}

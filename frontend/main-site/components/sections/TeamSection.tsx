import AnimateIn from '@/components/ui/AnimateIn';
import SectionHeader from '@/components/ui/SectionHeader';
import { TeamMember } from '@/lib/api';
import Image from 'next/image';

interface Props {
  members: TeamMember[];
}

const FALLBACK_MEMBERS: TeamMember[] = [
  { id: 1, initials: 'SK', full_name: 'Suman Kannan', role_title: 'Founder & CEO', designation: 'IoT & Full-Stack Engineer', color: '#C8102E' },
  { id: 2, initials: 'PM', full_name: 'Priya Madhavan', role_title: 'Head of Academics', designation: 'JLPT N1 Certified Trainer', color: '#1a237e' },
  { id: 3, initials: 'RK', full_name: 'Ravi Kumar', role_title: 'Tech Lead', designation: 'Backend & Cloud Architect', color: '#0d47a1' },
  { id: 4, initials: 'AN', full_name: 'Aisha Nair', role_title: 'Business Dev Manager', designation: 'Japan Partnership Specialist', color: '#880e4f' },
];

export default function TeamSection({ members }: Props) {
  const display = members.length > 0 ? members : FALLBACK_MEMBERS;

  return (
    <section id="team" className="py-24 bg-brand-bg">
      <div className="container-site">
        <AnimateIn>
          <SectionHeader
            tag="The People"
            heading="Meet the Team"
            subheading="A diverse group of engineers, educators, and Japan-bridge specialists working together."
          />
        </AnimateIn>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {display.map((member, i) => (
            <AnimateIn key={member.id} delay={i * 0.1}>
              <div className="card text-center group">
                {/* Avatar */}
                <div className="mx-auto mb-4 w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-display font-bold"
                  style={{ backgroundColor: member.color + '20', border: `1px solid ${member.color}40` }}>
                  {member.photo_url ? (
                    <Image
                      src={member.photo_url}
                      alt={member.full_name}
                      width={80}
                      height={80}
                      className="rounded-2xl object-cover"
                    />
                  ) : (
                    <span style={{ color: member.color }}>{member.initials}</span>
                  )}
                </div>
                <h3 className="text-brand-text font-semibold">{member.full_name}</h3>
                <p className="text-brand-red text-sm font-medium mt-0.5">{member.role_title}</p>
                <p className="text-brand-subtle text-xs mt-1">{member.designation}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}

import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  tag?: string;
  heading: string;
  subheading?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export default function SectionHeader({
  tag,
  heading,
  subheading,
  align = 'center',
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={cn(align === 'center' ? 'text-center' : 'text-left')}>
      {tag && (
        <span className="tag mb-4 inline-block">{tag}</span>
      )}
      <h2
        className={cn(
          'section-heading',
          light ? 'text-white' : 'gradient-text',
        )}
      >
        {heading}
      </h2>
      {subheading && (
        <p className={cn('section-subheading', align === 'center' && 'mx-auto')}>
          {subheading}
        </p>
      )}
    </div>
  );
}

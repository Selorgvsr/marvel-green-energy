import { Section } from '@/components/common/Section';
import { SectionHeader } from '@/components/common/SectionHeader';
import { ButtonLink } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

/** Fallback for unknown routes, in the site's own styling. */
export default function NotFoundPage() {
  useDocumentTitle('Page not found');

  return (
    <Section tone="mint" gap="sm">
      <SectionHeader as="h1" eyebrow="404" title="This page isn’t available" intro="The page you’re looking for doesn’t exist yet or has moved." />
      <div>
        <ButtonLink to={ROUTES.home}>Back to home ›</ButtonLink>
      </div>
    </Section>
  );
}

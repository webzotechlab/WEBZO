import { ArrowLeft } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';

export default function NotFound() {
  return (
    <PageTransition>
      <Seo title="Page Not Found" noIndex />
      <section className="py-24 sm:py-32">
        <Container className="text-center">
          <p className="font-mono text-sm font-semibold text-brand-accessible">404</p>
          <h1 className="mt-3 text-display-lg font-extrabold text-text-primary">
            Page not found
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base text-text-secondary">
            The page you are looking for does not exist or has been moved.
          </p>
          <div className="mt-8">
            <Button to="/" size="lg">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Button>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}

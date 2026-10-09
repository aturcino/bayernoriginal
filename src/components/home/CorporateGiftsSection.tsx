import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

export function CorporateGiftsSection() {
  const { language } = useLanguage();
  const de = language === 'de';
  const benefits = de
    ? ['Direkt von bayerischen Herstellern', 'Individuell kuratiert für Ihren Anlass', 'Ein Ansprechpartner von der Idee bis zur Lieferung']
    : ['Sourced directly from Bavarian producers', 'Curated individually for your occasion', 'One contact from idea to delivery'];

  return (
    <section className="bg-card border-y border-border">
      <div className="container-wide py-12 md:py-20 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="font-display text-2xl md:text-4xl font-semibold mb-3">
            {de ? 'Firmengeschenke aus Bayern' : 'Corporate gifts from Bavaria'}
          </h2>
          <p className="text-muted-foreground">
            {de
              ? 'Authentische bayerische Geschenke für Mitarbeitende, Kunden und Geschäftspartner.'
              : 'Authentic Bavarian gifts for employees, clients and business partners.'}
          </p>
        </div>
        <div>
          <ul className="space-y-2 mb-6 text-sm">
            {benefits.map((b) => <li key={b} className="border-l-2 border-primary pl-3">{b}</li>)}
          </ul>
          <Button asChild size="lg" className="rounded-sm gap-2">
            <Link to="/firmenpraesente">{de ? 'Firmengeschenk planen' : 'Plan a corporate gift'}<ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

import { MapPin, Search, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export function ValueProps() {
  const { t } = useLanguage();

  const values = [
    {
      icon: MapPin,
      titleKey: 'value.local.title',
      descKey: 'value.local.desc',
    },
    {
      icon: Search,
      titleKey: 'value.curated.title',
      descKey: 'value.curated.desc',
    },
    {
      icon: ShieldCheck,
      titleKey: 'value.direct.title',
      descKey: 'value.direct.desc',
    },
  ];

  return (
    <section className="bavarian-pattern py-16 md:py-20">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {values.map((value, index) => (
            <div 
              key={value.titleKey} 
              className="flex flex-col items-center text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <value.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">
                {t(value.titleKey)}
              </h3>
              <p className="text-muted-foreground text-sm max-w-xs">
                {t(value.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { MapPin, Heart, Users, ArrowRight } from 'lucide-react';

const About = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      title: 'About BayernOriginal',
      subtitle: 'The story behind the platform',
      why: {
        title: 'Why I built this',
        text: "I started BayernOriginal after driving past a ceramic workshop on a country road near Rosenheim — no website, no Instagram, just a hand-painted sign and the most extraordinary glazed pottery I'd ever seen. That maker had been working in the same studio for 22 years. Nobody outside the village knew she existed. That's the problem BayernOriginal is here to solve. Bavaria has thousands of extraordinary makers who never get found beyond their village. We find them, tell their stories, and connect them with people who'll love what they make.",
        byline: '— Adnan, München',
      },
      how: {
        title: 'How we choose makers',
        text: "Every maker on BayernOriginal has been personally reviewed. We don't list everything — we list what's genuinely worth discovering. Our standards: made in Bavaria, independently owned, exceptional in their craft.",
      },
      values: [
        { icon: MapPin, title: 'Local First', description: 'Every maker on our platform works in Bavaria — local craftspeople and producers, never resellers.' },
        { icon: Heart, title: 'Quality Over Quantity', description: 'We carefully curate our selection to feature only the finest Bavarian makers.' },
        { icon: Users, title: 'Community Focused', description: 'We support small and medium sized businesses and independent makers, helping them reach a wider audience.' },
      ],
      ctaDiscover: 'Discover the makers',
      ctaList: 'List your brand',
    },
    de: {
      title: 'Über BayernOriginal',
      subtitle: 'Die Geschichte hinter der Plattform',
      why: {
        title: 'Warum ich das gebaut habe',
        text: 'BayernOriginal entstand, nachdem ich an einer Töpferwerkstatt auf einer Landstraße bei Rosenheim vorbeigefahren bin — keine Website, kein Instagram, nur ein handgemaltes Schild und die außergewöhnlichste glasierte Keramik, die ich je gesehen habe. Diese Macherin arbeitete seit 22 Jahren im selben Atelier. Niemand außerhalb des Dorfes wusste, dass sie existiert. Genau dieses Problem löst BayernOriginal. Bayern hat tausende außergewöhnliche Macher, die nie über ihr Dorf hinaus gefunden werden. Wir finden sie, erzählen ihre Geschichten und verbinden sie mit Menschen, die lieben werden, was sie machen.',
        byline: '— Adnan, München',
      },
      how: {
        title: 'Wie wir Macher auswählen',
        text: 'Jeder Macher auf BayernOriginal wurde persönlich geprüft. Wir listen nicht alles — wir listen, was es wirklich wert ist, entdeckt zu werden. Unsere Standards: in Bayern hergestellt, unabhängig, herausragend im Handwerk.',
      },
      values: [
        { icon: MapPin, title: 'Lokal zuerst', description: 'Jeder Macher auf unserer Plattform arbeitet in Bayern — lokale Handwerker und Produzenten, niemals Wiederverkäufer.' },
        { icon: Heart, title: 'Qualität vor Quantität', description: 'Wir kuratieren unsere Auswahl sorgfältig, um nur die besten bayerischen Macher zu präsentieren.' },
        { icon: Users, title: 'Gemeinschaftsorientiert', description: 'Wir unterstützen kleine und mittelständische Unternehmen und unabhängige Macher und helfen ihnen, ein breiteres Publikum zu erreichen.' },
      ],
      ctaDiscover: 'Macher entdecken',
      ctaList: 'Marke eintragen',
    },
  };

  const c = content[language];

  return (
    <Layout>
      <SEO
        title={language === 'de' ? 'Über uns' : 'About'}
        description={language === 'de'
          ? 'Die persönliche Geschichte hinter BayernOriginal — und wie wir Bayerns außergewöhnlichste Macher auswählen.'
          : 'The personal story behind BayernOriginal — and how we choose Bavaria’s most extraordinary makers.'
        }
        url="/about"
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <div className="bg-background">
        <div className="container-wide py-12 md:py-16">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-display text-4xl md:text-5xl font-semibold mb-4">{c.title}</h1>
            <p className="text-xl text-muted-foreground">{c.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16">
            <div className="bg-card rounded-2xl p-8">
              <h2 className="font-display text-2xl font-semibold mb-4">{c.why.title}</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">{c.why.text}</p>
              <p className="text-sm italic text-muted-foreground">{c.why.byline}</p>
            </div>
            <div className="bg-card rounded-2xl p-8">
              <h2 className="font-display text-2xl font-semibold mb-4">{c.how.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{c.how.text}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {c.values.map((value, index) => (
              <div
                key={value.title}
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="rounded-sm bg-primary hover:bg-alpine-green-dark text-primary-foreground gap-2">
              <Link to="/makers">{c.ctaDiscover} <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-sm gap-2">
              <Link to="/for-business">{c.ctaList} <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default About;

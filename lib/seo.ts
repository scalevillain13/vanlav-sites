import { AUTHOR, CONTACT, PRICES, SERVICES, SITES } from './data';
import { HOME_FAQ, SERVICE_PAGES, type Faq } from './services-content';
import type { Niche } from './niche-content';
import type { Article } from './blog-content';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : 'https://vanlav-dev.fabulousbeak64.chatgpt.site')
).replace(/\/$/, '');

export const BRAND = 'Ванлав';
export const CITY = AUTHOR.city;
export function abs(path: string) {
  const url = new URL(path, SITE_URL);
  if (!url.pathname.endsWith('/') && !url.pathname.split('/').pop()?.includes('.')) url.pathname += '/';
  return url.href;
}

export const HOME_TITLE = 'Разработка CRM, ИИ-ассистентов и сайтов в Москве | Ванлав';
export const HOME_DESCRIPTION = 'Разрабатываю сайты и CRM-системы, создаю ИИ-ассистентов и Telegram-ботов. Автоматизация бизнеса в Москве и по всей России. Работаю по договору.';
export const KEYWORDS = ['CRM-системы','ИИ-ассистенты','автоматизация бизнеса',
  'разработка сайтов', 'создание сайтов', 'разработка сайтов Москва', 'создание сайтов Москва', 'сайт под ключ',
  'заказать сайт', 'сайт с нуля', 'сайт для бизнеса', 'лендинг на заказ', 'сайт-визитка', 'готовые сайты',
  'веб-студия Москва', 'SEO продвижение', 'Telegram-бот для заявок',
];

const ORG_ID = abs('/#organization');
const WEBSITE_ID = abs('/#website');

export function organizationLd() {
  return {
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': ORG_ID,
    name: BRAND,
    alternateName: ['Ванлав Разработка', 'Vanlav', 'Студия Ванлав'],
    description: HOME_DESCRIPTION,
    url: abs('/'),
    logo: abs('/brand/vanlav-512.png'),
    image: abs('/brand/vanlav-studio.jpg'),
    priceRange: '₽₽',
    currenciesAccepted: 'RUB',
    address: { '@type': 'PostalAddress', addressLocality: CITY, addressRegion: 'Москва', addressCountry: 'RU' },
    areaServed: [{ '@type': 'City', name: CITY }, { '@type': 'Country', name: 'Россия' }],
    founder: { '@type': 'Person', name: AUTHOR.name, jobTitle: 'Fullstack-разработчик', sameAs: [AUTHOR.githubUrl] },
    foundingDate: String(AUTHOR.startYear),
    telephone: CONTACT.phone,
    sameAs: [CONTACT.telegramUrl, AUTHOR.githubUrl],
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', url: CONTACT.telegramUrl, telephone: CONTACT.phone, availableLanguage: ['ru'] },
    knowsAbout: ['CRM-системы', 'ИИ-ассистенты', 'Автоматизация бизнес-процессов', 'Разработка сайтов', 'Веб-дизайн', 'SEO', 'Telegram-боты', 'Админ-панели', 'Веб-безопасность'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Услуги студии',
      itemListElement: [
        { '@type': 'Offer', price: PRICES.ready.from, priceCurrency: 'RUB', itemOffered: { '@type': 'Service', name: 'Готовый сайт с адаптацией под бизнес', url: abs('/#catalog') } },
        ...SERVICES.map((s) => {
          const page = SERVICE_PAGES.find((p) => p.id === s.id);
          return {
            '@type': 'Offer', price: s.from || undefined, priceCurrency: 'RUB',
            itemOffered: { '@type': 'Service', name: s.title, description: s.text, url: page ? abs('/uslugi/' + page.slug) : abs('/#services') },
          };
        }),
      ],
    },
  };
}

export function websiteLd() {
  return { '@type': 'WebSite', '@id': WEBSITE_ID, url: abs('/'), name: BRAND, inLanguage: 'ru-RU', publisher: { '@id': ORG_ID } };
}

export function faqLd(faq: Faq[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function breadcrumbsLd(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function catalogLd() {
  return {
    '@type': 'ItemList',
    name: 'Готовые сайты для бизнеса',
    itemListElement: SITES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(s.url), name: `${s.title} — ${s.tagline}` })),
  };
}

export function homeLd() {
  return { '@context': 'https://schema.org', '@graph': [organizationLd(), websiteLd(), {
    '@type':'WebPage', '@id':abs('/#home'), url:abs('/'), name:HOME_TITLE, description:HOME_DESCRIPTION,
    isPartOf:{'@id':WEBSITE_ID}, about:{'@id':ORG_ID}, inLanguage:'ru-RU',
    primaryImageOfPage:{'@type':'ImageObject',url:abs('/brand/vanlav-studio.jpg'),width:1200,height:630},
    hasPart: ['crm','ai','integration'].map((id)=>({'@type':'WebPageElement',name:SERVICES.find(s=>s.id===id)?.title,url:abs('/#'+id)}))
  }, faqLd(HOME_FAQ), catalogLd()] };
}

export function serviceLd(opts: { name: string; description: string; path: string; price: number; faq: Faq[]; crumbs: { name: string; path: string }[] }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: opts.name,
        description: opts.description,
        url: abs(opts.path),
        serviceType: opts.name,
        provider: { '@id': ORG_ID },
        areaServed: [{ '@type': 'City', name: CITY }, { '@type': 'Country', name: 'Россия' }],
        offers: !opts.price ? undefined : { '@type': 'Offer', price: opts.price, priceCurrency: 'RUB', url: abs(opts.path), priceSpecification: {'@type':'PriceSpecification',minPrice:opts.price,priceCurrency:'RUB'} },
      },
      breadcrumbsLd(opts.crumbs),
      faqLd(opts.faq),
      organizationLd(),
    ],
  };
}

export function templateLd(site: (typeof SITES)[number]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `${site.title} — ${site.tagline}`,
        description: site.description,
        url: abs(site.url),
        serviceType: 'Готовый сайт с адаптацией под бизнес',
        image: site.cover || site.image ? abs(site.cover || site.image) : undefined,
        provider: { '@id': ORG_ID },
        offers: !site.price ? undefined : { '@type': 'Offer', price: site.price, priceCurrency: 'RUB', url: abs(site.url), availability: 'https://schema.org/InStock' },
      },
      breadcrumbsLd([{ name: 'Главная', path: '/' }, { name: 'Готовые сайты', path: '/#catalog' }, { name: site.title, path: site.url }]),
      organizationLd(),
    ],
  };
}

export function nicheLd(n: Niche, path: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: n.h1,
        description: n.metaDescription,
        url: abs(path),
        serviceType: 'Разработка сайта',
        audience: { '@type': 'BusinessAudience', name: n.name },
        provider: { '@id': ORG_ID },
        areaServed: [{ '@type': 'City', name: CITY }, { '@type': 'Country', name: 'Россия' }],
        offers: { '@type': 'Offer', price: PRICES.ready.from, priceCurrency: 'RUB', url: abs(path), availability: 'https://schema.org/InStock' },
      },
      breadcrumbsLd([{ name: 'Главная', path: '/' }, { name: 'Сайты по нишам', path: '/sajt-dlya' }, { name: n.name, path }]),
      faqLd(n.faq),
      organizationLd(),
    ],
  };
}

export function articleLd(a: Article, path: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: a.title,
        description: a.description,
        url: abs(path),
        mainEntityOfPage: abs(path),
        datePublished: a.date,
        dateModified: a.date,
        inLanguage: 'ru-RU',
        keywords: a.keywords.join(', '),
        image: abs('/brand/vanlav-studio.jpg'),
        author: { '@type': 'Person', name: AUTHOR.name, url: abs('/#about'), sameAs: [AUTHOR.githubUrl] },
        publisher: { '@id': ORG_ID },
      },
      breadcrumbsLd([{ name: 'Главная', path: '/' }, { name: 'Блог', path: '/blog' }, { name: a.title, path }]),
      organizationLd(),
    ],
  };
}

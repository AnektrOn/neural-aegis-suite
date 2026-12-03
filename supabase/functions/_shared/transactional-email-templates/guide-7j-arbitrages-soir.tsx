import * as React from 'npm:react@18.3.1'
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

const SITE = 'https://aegis.humancatalystbeacon.com'
const UTM = 'utm_source=email&utm_medium=transactional&utm_campaign=guide_7j_arbitrages_soir'
const GUIDE_URL = `${SITE}/blog/7-jours-reprendre-main-arbitrages-du-soir?${UTM}`
const CALC_URL = `${SITE}/tools/ceo-decision-fatigue-index/run?${UTM}`
const PDF_URL = `${SITE}/guides/ceo-decision-fatigue-7-day-reset-condensed?download=1&${UTM}`
const LOGO =
  'https://aegis.humancatalystbeacon.com/__l5e/assets-v1/3d4f1b31-0e4f-4f1e-806f-ea6581e7a18c/aegis-logo-black.png'

type Locale = 'fr' | 'en'

interface Props {
  firstName?: string
  locale?: Locale
}

const COPY = {
  fr: {
    preview:
      'Index 55–75 = 9 à 14 arbitrages reportés/semaine. Voici la checklist en 12 points et la règle des 17 h 00.',
    h1: '7 jours pour reprendre la main sur vos arbitrages du soir',
    ledeMuted: 'Sans travailler plus',
    ledeRest: '— protocole dirigeant',
    greeting: (name?: string) => (name?.trim() ? `Bonjour ${name.trim()},` : 'Bonjour,'),
    p1: 'Lorsque votre index de fatigue décisionnelle se situe entre 55 et 75, vous reportez en moyenne 9 à 14 arbitrages critiques par semaine après 17 heures — pour un coût caché de 11 000 € à 28 000 € par mois en cycles ralentis et choix pris par défaut.',
    p2: 'Sans travailler une heure de plus, voici le protocole complet pour assainir vos fins de journée en 7 jours :',
    bullets: [
      'La checklist en 12 points (audit fin de journée, règle des 17 h 00, batching à 16 h 30, registre P1–P5, délégation des micro-décisions) ;',
      'Le comparatif Coaching mensuel vs Registre Exocortex vs Rien ;',
      'Comment piloter votre trend d’indice sur 4 semaines, et à quel moment brancher LOGOS ou passer le diagnostic en 30 questions.',
    ],
    cta: 'Lire le guide complet',
    pdf: 'Télécharger la version condensée (8–12 pages, PDF)',
    calcIntro: 'Vous voulez connaître votre index actuel avant de réorganiser votre agenda ?',
    calcLink: '→ Calculateur de charge décisionnelle AEGIS',
    signoff: 'À votre lucidité,',
    role: 'Fondateur, AEGIS',
    legal:
      'AEGIS est une suite cognitive d’aide à la décision pour CEO et fondateurs. Ce contenu ne constitue pas un avis médical, juridique ou financier.',
  },
  en: {
    preview:
      'Index 55–75 = 9–14 deferred critical calls/week. 12-point checklist and the 5 p.m. rule inside.',
    h1: '7 days to take back control of your evening decisions',
    ledeMuted: 'Without working longer',
    ledeRest: '— executive protocol',
    greeting: (name?: string) => (name?.trim() ? `Hi ${name.trim()},` : 'Hi,'),
    p1: 'When your decision-fatigue index sits between 55 and 75, you defer an average of 9–14 critical arbitrations after 5 p.m. each week — hidden cost of €11k–€28k per month in slower cycles and default choices.',
    p2: 'Without an extra hour at the desk, here is the full 7-day protocol to clear your evenings:',
    bullets: [
      'The 12-point checklist (evening audit, 5 p.m. hard stop, 4:30 p.m. batching, P1–P5 registry, delegated micro-decisions);',
      'Comparison: monthly coaching vs exocortex registry vs status quo;',
      'How to steer your 4-week index trend and when to activate LOGOS or the 30-question diagnostic.',
    ],
    cta: 'Read the full guide',
    pdf: 'Download the condensed version (8–12 pages, PDF)',
    calcIntro: 'Want your current index before reshaping your calendar?',
    calcLink: '→ AEGIS decision-load calculator',
    signoff: 'To your clarity,',
    role: 'Founder, AEGIS',
    legal:
      'AEGIS is a cognitive decision-support suite for CEOs and founders. This is not medical, legal, or financial advice.',
  },
} as const

function resolveLocale(raw?: string): Locale {
  return raw === 'en' ? 'en' : 'fr'
}

const Guide7jArbitragesSoir = ({ firstName, locale: rawLocale }: Props) => {
  const locale = resolveLocale(rawLocale)
  const c = COPY[locale]

  return (
    <Html lang={locale}>
      <Head>
        <style>{`
          @media (prefers-color-scheme: dark) {
            .nomos-btn { background-color: #BC9746 !important; color: #0e0f0c !important; }
          }
        `}</style>
      </Head>
      <Preview>{c.preview}</Preview>
      <Body style={body}>
        <Container style={outer}>
          <Section style={brandBar}>
            <Text style={brandKicker}>PROTOCOLE NOMOS · AEGIS</Text>
          </Section>
          <Container style={card}>
            <Img src={LOGO} alt="AEGIS" width="72" height="72" style={logo} />
            <Heading style={h1}>{c.h1}</Heading>
            <Text style={lede}>
              <span style={ledeMuted}>{c.ledeMuted}</span> {c.ledeRest}
            </Text>

            <Text style={text}>{c.greeting(firstName)}</Text>
            <Text style={text}>{c.p1}</Text>
            <Text style={text}>{c.p2}</Text>
            <ul style={list}>
              {c.bullets.map((line) => (
                <li key={line} style={listItem}>
                  {line}
                </li>
              ))}
            </ul>

            <Section style={ctaWrap}>
              <Button className="nomos-btn" href={GUIDE_URL} style={primaryBtn}>
                {c.cta}
              </Button>
            </Section>
            <Text style={{ ...text, textAlign: 'center' as const, marginTop: '12px' }}>
              <Link href={PDF_URL} style={secondaryLink}>
                {c.pdf}
              </Link>
            </Text>

            <Hr style={hr} />

            <Text style={text}>{c.calcIntro}</Text>
            <Text style={text}>
              <Link href={CALC_URL} style={secondaryLink}>
                {c.calcLink}
              </Link>
            </Text>

            <Text style={signoff}>
              {c.signoff}
              <br />
              <strong>Léo Conesa</strong>
              <br />
              {c.role}
              <br />
              <Link href={SITE} style={footerLink}>
                aegis.humancatalystbeacon.com
              </Link>
            </Text>
          </Container>

          <Text style={legal}>{c.legal}</Text>
        </Container>
      </Body>
    </Html>
  )
}

const body = {
  backgroundColor: '#0e0f0c',
  margin: 0,
  fontFamily: '"Space Grotesk", Arial, sans-serif',
} as const

const outer = {
  maxWidth: '600px',
  margin: '0 auto',
  padding: '24px 16px 32px',
} as const

const brandBar = {
  backgroundColor: '#16150f',
  borderRadius: '12px 12px 0 0',
  border: '1px solid rgba(188, 151, 70, 0.35)',
  borderBottom: 'none',
  padding: '10px 24px',
  textAlign: 'center' as const,
}

const brandKicker = {
  margin: 0,
  fontSize: '10px',
  letterSpacing: '0.2em',
  color: '#BC9746',
  fontFamily: 'ui-monospace, monospace',
}

const card = {
  backgroundColor: '#f8f6f1',
  border: '1px solid rgba(188, 151, 70, 0.35)',
  borderTop: 'none',
  borderRadius: '0 0 16px 16px',
  padding: '28px 28px 32px',
  maxWidth: '600px',
} as const

const logo = { marginBottom: '16px' } as const

const h1 = {
  fontSize: '22px',
  lineHeight: '1.35',
  fontWeight: 700,
  color: 'hsl(60, 5%, 7%)',
  margin: '0 0 8px',
} as const

const lede = {
  fontSize: '13px',
  color: 'hsl(42, 8%, 32%)',
  margin: '0 0 24px',
} as const

const ledeMuted = { color: '#9a7b3c', fontWeight: 600 }

const text = {
  fontSize: '15px',
  lineHeight: '1.6',
  color: 'hsl(42, 8%, 28%)',
  margin: '0 0 16px',
} as const

const list = {
  margin: '0 0 20px',
  paddingLeft: '20px',
  color: 'hsl(42, 8%, 28%)',
  fontSize: '15px',
  lineHeight: '1.55',
} as const

const listItem = { marginBottom: '10px' } as const

const ctaWrap = { textAlign: 'center' as const, margin: '28px 0 8px' }

const primaryBtn = {
  backgroundColor: 'hsl(41, 60%, 39%)',
  color: '#ffffff',
  fontSize: '15px',
  fontWeight: 600,
  borderRadius: '12px',
  padding: '14px 28px',
  textDecoration: 'none',
  border: '1px solid #8a6b2e',
  display: 'inline-block',
} as const

const hr = {
  borderColor: 'rgba(188, 151, 70, 0.25)',
  margin: '24px 0',
} as const

const secondaryLink = {
  color: 'hsl(41, 60%, 32%)',
  fontWeight: 600,
  textDecoration: 'underline',
} as const

const signoff = {
  fontSize: '14px',
  lineHeight: '1.6',
  color: 'hsl(42, 8%, 28%)',
  margin: '24px 0 0',
} as const

const footerLink = {
  color: 'hsl(41, 60%, 32%)',
  textDecoration: 'none',
} as const

const legal = {
  fontSize: '11px',
  lineHeight: '1.5',
  color: '#6b7280',
  textAlign: 'center' as const,
  margin: '20px 8px 0',
} as const

export const template = {
  component: Guide7jArbitragesSoir,
  subject: (data: { locale?: string }) =>
    resolveLocale(data?.locale) === 'en'
      ? '7 days to fix your evening decisions (without working longer)'
      : '7 jours pour reprendre la main sur vos arbitrages du soir (sans travailler plus)',
  displayName: 'Guide 7j — fatigue décisionnelle (transactionnel)',
  previewData: { firstName: 'Alexandre', locale: 'fr' },
} satisfies TemplateEntry
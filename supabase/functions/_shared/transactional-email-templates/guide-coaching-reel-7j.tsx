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
const UTM = 'utm_source=email&utm_medium=transactional&utm_campaign=guide_audit_coaching_7j'
const GUIDE_URL = `${SITE}/blog/cout-reel-coaching-dirigeant-annuel?${UTM}`
const CALC_URL = `${SITE}/tools/executive-coaching-cost-calculator/run?${UTM}`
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
      "Checklist d'audit en 10 points (sessions, €/h, déplacements) + quand compléter par une trace décisionnelle.",
    h1: 'Coût réel du coaching dirigeant',
    ledeMuted: 'Run-rate 24–72 k€/an',
    ledeRest: "— pour 12 à 24 heures d'arbitrage effectif",
    greeting: (name?: string) => (name?.trim() ? `Bonjour ${name.trim()},` : 'Bonjour,'),
    p1: "Lorsque vous additionnez les honoraires, les déplacements, le temps de préparation et les 20 minutes passées à « réexpliquer le contexte » à chaque séance, un coaching de dirigeant représente en moyenne un run-rate de 24 000 € à 72 000 € par an — pour seulement 12 à 24 heures d'arbitrage effectif couvertes.",
    p2: 'Avant de renouveler votre forfait annuel, voici le protocole en 7 jours pour auditer votre retour réel :',
    bullets: [
      "La checklist d'audit en 10 points (sessions tenues, taux horaire effectif, couverture intersession) ;",
      'Le comparatif Coaching mensuel vs Intensif ComEx vs Trace décisionnelle AEGIS ;',
      'La grille exacte pour savoir quand prolonger, quand arrêter et comment garder une continuité t0→t1 entre deux séances.',
    ],
    cta: 'Auditez votre coaching dirigeant en 7 jours',
    calcIntro: "Calculez votre coût horaire d'arbitrage réel en moins de 3 minutes :",
    calcLink: '→ Executive Coaching Cost Calculator AEGIS',
    signoff: 'À votre lucidité,',
    role: 'Fondateur, AEGIS',
    legal:
      "AEGIS est une suite cognitive d'aide à la décision pour CEO et fondateurs. Ce contenu ne constitue pas un avis médical, juridique ou financier.",
  },
  en: {
    preview:
      '10-point audit checklist (sessions, €/h, travel) + when to add a continuous decision trace.',
    h1: 'Real executive coaching cost',
    ledeMuted: '€24–72k run-rate',
    ledeRest: '— for 12–24 real arbitration hours/year',
    greeting: (name?: string) => (name?.trim() ? `Hi ${name.trim()},` : 'Hi,'),
    p1: 'Once you add fees, travel, prep time, and ~20 minutes of re-contextualization per session, executive coaching often lands at €24k–€72k per year — for only 12–24 hours of real arbitration covered.',
    p2: 'Before you renew your annual retainer, here is the 7-day protocol to audit your true ROI:',
    bullets: [
      '10-point audit checklist (sessions held, effective hourly rate, between-session coverage);',
      'Monthly coaching vs intensive ComEx vs AEGIS decision trace comparison;',
      'When to renew, when to stop, and how to keep t0→t1 continuity between sessions.',
    ],
    cta: 'Audit your executive coach in 7 days',
    calcIntro: 'Calculate your real arbitration hourly cost in under 3 minutes:',
    calcLink: '→ Executive Coaching Cost Calculator AEGIS',
    signoff: 'To your clarity,',
    role: 'Founder, AEGIS',
    legal:
      'AEGIS is a cognitive decision-support suite for CEOs and founders. This is not medical, legal, or financial advice.',
  },
} as const

function resolveLocale(raw?: string): Locale {
  return raw === 'en' ? 'en' : 'fr'
}

const GuideCoachingReel7j = ({ firstName, locale: rawLocale }: Props) => {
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
  component: GuideCoachingReel7j,
  subject: (data: { locale?: string }) =>
    resolveLocale(data?.locale) === 'en'
      ? 'Is your coach costing €24–72k/year for ~12 hours of real arbitration?'
      : "Votre coaching coûte-t-il 24 à 72 k€/an pour 12 heures d'arbitrage réel ?",
  displayName: 'Guide — audit coaching 7j (transactionnel)',
  previewData: { firstName: 'Alexandre', locale: 'fr' },
} satisfies TemplateEntry
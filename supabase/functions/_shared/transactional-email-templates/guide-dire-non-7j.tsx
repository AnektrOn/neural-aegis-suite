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
const UTM = 'utm_source=email&utm_medium=transactional&utm_campaign=guide_dire_non_7j'
const GUIDE_URL = `${SITE}/blog/matrice-dire-non-fondateur?${UTM}`
const MATRIX_URL = `${SITE}/tools/founder-prioritization-matrix/run?${UTM}`
const PDF_URL = `${SITE}/guides/matrice-dire-non-fondateur-condensed?download=1&${UTM}`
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
      'Checklist 10 points, 3 scripts de refus (podcast, partenariat, café) et cas chiffrés.',
    h1: 'La matrice pour dire non sans fermer de portes',
    ledeMuted: 'Protégez 78 % de votre bande passante',
    ledeRest: '— quota de 3 « oui » par trimestre',
    greeting: (name?: string) => (name?.trim() ? `Bonjour ${name.trim()},` : 'Bonjour,'),
    p1: "Au-delà de 6 engagements externes hors-roadmap par trimestre (podcasts, partenariats « gagnant-gagnant », cafés réseau), un fondateur perd en moyenne 18 à 25 heures par mois en préparation, relances et dispersion invisible.",
    p2: 'Voici notre guide opérationnel pour installer un pare-feu en 7 jours :',
    bullets: [
      "La checklist en 10 points autour d'un quota strict de 3 « oui » par trimestre ;",
      '3 scripts de refus prêts à copier (podcast hors-cible, partenariat prématuré, appel exploratoire) ;',
      "Des cas chiffrés réels (jusqu'à 38 000 € économisés sur un partenariat évité) et la cadence hebdomadaire pour tenir votre quota.",
    ],
    cta: 'La matrice pour dire non sans fermer de portes',
    pdf: 'Télécharger la version condensée (8–12 pages, PDF)',
    toolIntro: 'Vous avez une invitation ou un partenariat en attente cette semaine ? Scorez-le en 2 minutes :',
    toolLink: '→ Founder Prioritization Matrix AEGIS',
    signoff: 'À votre lucidité,',
    role: 'Fondateur, AEGIS',
    legal:
      "AEGIS est une suite cognitive d'aide à la décision pour CEO et fondateurs. Ce contenu ne constitue pas un avis médical, juridique ou financier.",
  },
  en: {
    preview:
      '10-point checklist, 3 decline scripts, and costed cases inside.',
    h1: 'Say no without burning bridges',
    ledeMuted: 'Protect ~78% of your bandwidth',
    ledeRest: '— 3 structural yeses per quarter',
    greeting: (name?: string) => (name?.trim() ? `Hi ${name.trim()},` : 'Hi,'),
    p1: 'Beyond six off-roadmap external commitments per quarter, founders typically lose 18–25 hours per month to prep, follow-ups, and invisible context switching.',
    p2: 'Our 7-day operational guide installs a firewall:',
    bullets: [
      '10-point checklist around a hard cap of 3 yeses per quarter;',
      '3 copy-paste decline scripts (podcast, partnership, exploratory call);',
      'Real costed cases (up to €38k saved on a partnership avoided) and weekly cadence to hold your quota.',
    ],
    cta: 'Read the full say-no matrix guide',
    pdf: 'Download condensed version (8–12 pages, PDF)',
    toolIntro: 'Invitation or partnership pending this week? Score it in 2 minutes:',
    toolLink: '→ Founder Prioritization Matrix AEGIS',
    signoff: 'To your clarity,',
    role: 'Founder, AEGIS',
    legal:
      'AEGIS is a cognitive decision-support suite for CEOs and founders. This is not medical, legal, or financial advice.',
  },
} as const

function resolveLocale(raw?: string): Locale {
  return raw === 'en' ? 'en' : 'fr'
}

const GuideDireNon7j = ({ firstName, locale: rawLocale }: Props) => {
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

            <Text style={text}>{c.toolIntro}</Text>
            <Text style={text}>
              <Link href={MATRIX_URL} style={secondaryLink}>
                {c.toolLink}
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
  component: GuideDireNon7j,
  subject: (data: { locale?: string }) =>
    resolveLocale(data?.locale) === 'en'
      ? 'Protect 78% of your bandwidth: your 3-yeses-per-quarter quota'
      : 'Protégez 78 % de votre bande passante : votre quota de 3 « oui » par trimestre',
  displayName: 'Guide — dire non 7j (transactionnel)',
  previewData: { firstName: 'Alexandre', locale: 'fr' },
} satisfies TemplateEntry
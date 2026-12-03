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
const UTM = 'utm_source=email&utm_medium=transactional&utm_campaign=guide_cout_inaction_7j'
const GUIDE_URL = `${SITE}/blog/cout-un-mois-decision-reportee?${UTM}`
const CALC_URL = `${SITE}/tools/cost-of-delayed-decision-calculator/run?${UTM}`
const PDF_URL = `${SITE}/guides/cout-un-mois-decision-reportee-condensed?download=1&${UTM}`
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
      '18 000 € à 34 000 € dès le 1er mois (et ×2 au 3e). Voici la checklist date butoir et les 4 composantes à chiffrer.',
    h1: "Chiffrez le coût d'un mois de décision reportée",
    ledeMuted: 'Reprenez le contrôle en 7 jours',
    ledeRest: '— sans attendre « plus de certitude »',
    greeting: (name?: string) => (name?.trim() ? `Bonjour ${name.trim()},` : 'Bonjour,'),
    p1: "Sur une décision critique de 100 000 € d'enjeu, un mois d'inaction détruit ou diffère en moyenne 18 000 € à 34 000 € dès les 30 premiers jours — et cette facture double entre le 2e et le 3e mois par effet composé.",
    p2: "Nous avons rassemblé dans un guide opérationnel la méthode en 7 jours pour stopper l'attente improductive :",
    bullets: [
      "La checklist date butoir en 10 points et la règle des 70 % d'information suffisante ;",
      "Les 4 composantes exactes du coût d'inaction (opportunité, friction, dégradation, réversibilité) ;",
      'Trois scénarios chiffrés de 1 à 3 mois et le protocole hebdomadaire pour trancher chaque mardi matin.',
    ],
    cta: "Chiffrez le coût d'un mois de décision reportée",
    pdf: 'Télécharger la version condensée (8–12 pages, PDF)',
    calcIntro: 'Vous avez un dossier bloqué depuis plus de 14 jours ? Calculez sa facture exacte maintenant :',
    calcLink: '→ Cost of Delayed Decision Calculator',
    signoff: 'À votre lucidité,',
    role: 'Fondateur, AEGIS',
    legal:
      "AEGIS est une suite cognitive d'aide à la décision pour CEO et fondateurs. Ce contenu ne constitue pas un avis médical, juridique ou financier.",
  },
  en: {
    preview:
      '€18k–34k in month one (≈2× by month three). Deadline checklist and four cost components inside.',
    h1: 'Quantify one month of delayed decisions',
    ledeMuted: 'Regain control in 7 days',
    ledeRest: '— without waiting for “more certainty”',
    greeting: (name?: string) => (name?.trim() ? `Hi ${name.trim()},` : 'Hi,'),
    p1: 'On a €100k-critical call, one month of inaction typically destroys or defers €18k–34k in the first 30 days — and the bill roughly doubles between months two and three.',
    p2: 'We packaged the operational 7-day method to stop unproductive waiting:',
    bullets: [
      '10-point deadline checklist and the 70% sufficient-information rule;',
      'Four exact cost components (opportunity, friction, degradation, reversal);',
      'Three 1–3 month scenarios and the weekly protocol to decide every Tuesday morning.',
    ],
    cta: 'Read the full guide',
    pdf: 'Download condensed version (8–12 pages, PDF)',
    calcIntro: 'Stuck on a file for more than 14 days? Calculate the exact bill now:',
    calcLink: '→ Cost of Delayed Decision Calculator',
    signoff: 'To your clarity,',
    role: 'Founder, AEGIS',
    legal:
      'AEGIS is a cognitive decision-support suite for CEOs and founders. This is not medical, legal, or financial advice.',
  },
} as const

function resolveLocale(raw?: string): Locale {
  return raw === 'en' ? 'en' : 'fr'
}

const GuideCoutInaction7j = ({ firstName, locale: rawLocale }: Props) => {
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
  component: GuideCoutInaction7j,
  subject: (data: { locale?: string }) =>
    resolveLocale(data?.locale) === 'en'
      ? 'What does one month of delay really cost you?'
      : 'Combien vous coûte vraiment 1 mois de décision reportée ?',
  displayName: 'Guide — coût inaction 7j (transactionnel)',
  previewData: { firstName: 'Alexandre', locale: 'fr' },
} satisfies TemplateEntry
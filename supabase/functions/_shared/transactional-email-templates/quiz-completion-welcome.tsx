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
const DASHBOARD_URL = `${SITE}/dashboard?utm_source=email&utm_medium=transactional&utm_campaign=quiz_completion_welcome`
const LOGO =
  'https://aegis.humancatalystbeacon.com/__l5e/assets-v1/3d4f1b31-0e4f-4f1e-806f-ea6581e7a18c/aegis-logo-black.png'

type Locale = 'fr' | 'en'

export type QuizArchetypePreview = {
  name: string
  blurb: string
}

interface Props {
  firstName?: string
  locale?: Locale
  inscribedAt?: string
  archetypes?: QuizArchetypePreview[]
}

const DEFAULT_ARCHETYPES_FR: QuizArchetypePreview[] = [
  {
    name: 'Le Guérisseur',
    blurb: 'présence thérapeutique, compassion lucide et capacité d’intégration.',
  },
  {
    name: 'Le Soignant',
    blurb: 'empathie, écoute attentive et générosité relationnelle.',
  },
  {
    name: 'Le Souverain',
    blurb: 'vision, clarté de décision et sens des responsabilités.',
  },
]

const DEFAULT_ARCHETYPES_EN: QuizArchetypePreview[] = [
  {
    name: 'The Healer',
    blurb: 'therapeutic presence, lucid compassion, and integrative capacity.',
  },
  {
    name: 'The Caregiver',
    blurb: 'empathy, attentive listening, and relational generosity.',
  },
  {
    name: 'The Sovereign',
    blurb: 'vision, decision clarity, and a sense of responsibility.',
  },
]

const COPY = {
  fr: {
    preview: (name?: string) =>
      name?.trim()
        ? `${name.trim()}, votre évaluation est enregistrée — rapport en cours de création.`
        : 'Votre évaluation est enregistrée — rapport en cours de création.',
    kicker: 'AEGIS · ARCHITECTURE DE SOUVERAINETÉ',
    h1: (name?: string) => (name?.trim() ? `Bienvenue, ${name.trim()}` : 'Bienvenue'),
    greeting: (name?: string) => (name?.trim() ? `Bonjour ${name.trim()},` : 'Bonjour,'),
    p1: (
      <>
        Nous sommes ravis de vous accueillir dans votre espace personnel{' '}
        <strong style={{ color: 'hsl(60, 5%, 7%)' }}>AEGIS</strong>. Votre première évaluation
        archétypale a bien été enregistrée et intégrée.
      </>
    ),
    statusLabel: 'Statut de votre analyse',
    statusTitle: 'Votre rapport personnalisé est actuellement en cours de création.',
    statusBody:
      'Nos prismes d’analyse élaborent en ce moment votre cartographie complète à partir de vos réponses initiales. Vous recevrez une notification dès qu’il sera prêt à être consulté.',
    photoLead:
      'À titre de première photographie — momentanée et exploratoire — votre questionnaire met déjà en lumière trois dynamiques archétypales dominantes :',
    nuance:
      'Ce premier quiz constitue un point de départ vivant : il ne vous enferme dans aucune case, mais ouvre des pistes d’observation que votre prochain rapport viendra structurer avec nuance (entre vos ressources lumineuses et vos zones de vigilance).',
    deepDive: (
      <>
        D’ici là, vous n’avez rien à faire de particulier. Si vous le souhaitez, vous pourrez
        également compléter par la suite le <em>Deep Dive</em> (70 questions) dans l’application
        pour affiner encore davantage votre profil.
      </>
    ),
    cta: 'Ouvrir mon espace AEGIS',
    signoff: (name?: string) =>
      name?.trim()
        ? `À très vite pour la découverte de votre rapport, ${name.trim()}.`
        : 'À très vite pour la découverte de votre rapport.',
    footer: (date?: string) =>
      date?.trim()
        ? `L’équipe AEGIS · Cet e-mail a été préparé suite à votre inscription du ${date.trim()}.`
        : 'L’équipe AEGIS · Cet e-mail fait suite à votre évaluation archétypale.',
    legal:
      'AEGIS est une suite cognitive d’aide à la décision. Ce contenu ne constitue pas un avis médical, juridique ou financier.',
  },
  en: {
    preview: (name?: string) =>
      name?.trim()
        ? `${name.trim()}, your assessment is saved — your report is being prepared.`
        : 'Your assessment is saved — your report is being prepared.',
    kicker: 'AEGIS · SOVEREIGNTY ARCHITECTURE',
    h1: (name?: string) => (name?.trim() ? `Welcome, ${name.trim()}` : 'Welcome'),
    greeting: (name?: string) => (name?.trim() ? `Hello ${name.trim()},` : 'Hello,'),
    p1: (
      <>
        We’re glad to welcome you into your personal{' '}
        <strong style={{ color: 'hsl(60, 5%, 7%)' }}>AEGIS</strong> space. Your first archetypal
        assessment has been recorded and integrated.
      </>
    ),
    statusLabel: 'Analysis status',
    statusTitle: 'Your personalized report is currently being created.',
    statusBody:
      'Our analysis prisms are building your full cartography from your initial answers. You’ll receive a notification as soon as it’s ready to view.',
    photoLead:
      'As a first — provisional and exploratory — snapshot, your questionnaire already highlights three dominant archetypal dynamics:',
    nuance:
      'This first quiz is a living starting point: it doesn’t lock you into a box, but opens observation trails that your upcoming report will structure with nuance (between luminous resources and vigilance zones).',
    deepDive: (
      <>
        Until then, there’s nothing particular you need to do. If you wish, you can later complete
        the <em>Deep Dive</em> (70 questions) in the app to refine your profile further.
      </>
    ),
    cta: 'Open my AEGIS space',
    signoff: (name?: string) =>
      name?.trim()
        ? `See you soon for the discovery of your report, ${name.trim()}.`
        : 'See you soon for the discovery of your report.',
    footer: (date?: string) =>
      date?.trim()
        ? `The AEGIS team · This email follows your signup of ${date.trim()}.`
        : 'The AEGIS team · This email follows your archetypal assessment.',
    legal:
      'AEGIS is a cognitive decision-support suite. This is not medical, legal, or financial advice.',
  },
} as const

function resolveLocale(raw?: string): Locale {
  return raw === 'en' ? 'en' : 'fr'
}

const QuizCompletionWelcome = ({
  firstName,
  locale: rawLocale,
  inscribedAt,
  archetypes,
}: Props) => {
  const locale = resolveLocale(rawLocale)
  const c = COPY[locale]
  const list =
    archetypes && archetypes.length > 0
      ? archetypes
      : locale === 'en'
        ? DEFAULT_ARCHETYPES_EN
        : DEFAULT_ARCHETYPES_FR

  return (
    <Html lang={locale}>
      <Head>
        <style>{`
          @media (prefers-color-scheme: dark) {
            .aegis-btn { background-color: #BC9746 !important; color: #0e0f0c !important; }
          }
        `}</style>
      </Head>
      <Preview>{c.preview(firstName)}</Preview>
      <Body style={body}>
        <Container style={outer}>
          <Section style={brandBar}>
            <Text style={brandKicker}>{c.kicker}</Text>
          </Section>

          <Container style={card}>
            <Img src={LOGO} alt="AEGIS" width="72" height="72" style={logo} />
            <Heading style={h1}>{c.h1(firstName)}</Heading>
            <Text style={lede}>
              <span style={ledeAccent}>
                {locale === 'fr' ? 'Évaluation enregistrée' : 'Assessment recorded'}
              </span>
              {' · '}
              {locale === 'fr' ? 'rapport en préparation' : 'report in preparation'}
            </Text>

            <Text style={text}>{c.greeting(firstName)}</Text>
            <Text style={text}>{c.p1}</Text>

            <Section style={statusPanel}>
              <Text style={statusLabel}>{c.statusLabel}</Text>
              <Text style={statusTitle}>{c.statusTitle}</Text>
              <Text style={statusBody}>{c.statusBody}</Text>
            </Section>

            <Text style={text}>{c.photoLead}</Text>

            <Section style={archetypeStack}>
              {list.map((a, i) => (
                <Section key={`${a.name}-${i}`} style={archetypeRow}>
                  <Text style={archetypeIndex}>{String(i + 1).padStart(2, '0')}</Text>
                  <Text style={archetypeName}>{a.name}</Text>
                  <Text style={archetypeBlurb}>— {a.blurb}</Text>
                </Section>
              ))}
            </Section>

            <Text style={text}>{c.nuance}</Text>
            <Text style={text}>{c.deepDive}</Text>

            <Section style={ctaWrap}>
              <Button className="aegis-btn" href={DASHBOARD_URL} style={primaryBtn}>
                {c.cta}
              </Button>
            </Section>

            <Hr style={hr} />

            <Text style={signoffGold}>{c.signoff(firstName)}</Text>
            <Text style={footerMeta}>{c.footer(inscribedAt)}</Text>
            <Text style={signoff}>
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
  fontSize: '26px',
  lineHeight: '1.25',
  fontWeight: 700,
  color: 'hsl(60, 5%, 7%)',
  margin: '0 0 8px',
  letterSpacing: '-0.3px',
} as const

const lede = {
  fontSize: '13px',
  color: 'hsl(42, 8%, 32%)',
  margin: '0 0 24px',
} as const

const ledeAccent = { color: '#9a7b3c', fontWeight: 600 }

const text = {
  fontSize: '15px',
  lineHeight: '1.65',
  color: 'hsl(42, 8%, 28%)',
  margin: '0 0 16px',
} as const

const statusPanel = {
  backgroundColor: '#16150f',
  borderRadius: '12px',
  borderLeft: '3px solid #BC9746',
  padding: '18px 20px',
  margin: '8px 0 24px',
} as const

const statusLabel = {
  margin: '0 0 8px',
  fontSize: '11px',
  letterSpacing: '0.16em',
  textTransform: 'uppercase' as const,
  color: '#BC9746',
  fontWeight: 600,
  fontFamily: 'ui-monospace, monospace',
}

const statusTitle = {
  margin: '0 0 8px',
  fontSize: '15px',
  lineHeight: '1.45',
  color: '#f5f3ee',
  fontWeight: 600,
}

const statusBody = {
  margin: 0,
  fontSize: '13.5px',
  lineHeight: '1.55',
  color: '#b8b4aa',
}

const archetypeStack = {
  margin: '0 0 20px',
  padding: '4px 0',
} as const

const archetypeRow = {
  backgroundColor: '#fffdf8',
  border: '1px solid rgba(188, 151, 70, 0.22)',
  borderRadius: '10px',
  padding: '14px 16px',
  marginBottom: '10px',
} as const

const archetypeIndex = {
  margin: '0 0 4px',
  fontSize: '10px',
  letterSpacing: '0.18em',
  color: '#BC9746',
  fontFamily: 'ui-monospace, monospace',
  fontWeight: 600,
}

const archetypeName = {
  margin: '0 0 4px',
  fontSize: '15px',
  fontWeight: 700,
  color: '#9a7b3c',
}

const archetypeBlurb = {
  margin: 0,
  fontSize: '14px',
  lineHeight: '1.5',
  color: 'hsl(42, 8%, 32%)',
}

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
  margin: '24px 0 16px',
} as const

const signoffGold = {
  fontSize: '14px',
  lineHeight: '1.55',
  color: '#9a7b3c',
  fontWeight: 500,
  margin: '0 0 8px',
  textAlign: 'center' as const,
} as const

const footerMeta = {
  fontSize: '12px',
  lineHeight: '1.5',
  color: '#6f6c66',
  margin: '0 0 8px',
  textAlign: 'center' as const,
} as const

const signoff = {
  fontSize: '13px',
  lineHeight: '1.5',
  color: 'hsl(42, 8%, 40%)',
  margin: 0,
  textAlign: 'center' as const,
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
  component: QuizCompletionWelcome,
  subject: (data: { firstName?: string; locale?: string }) => {
    const locale = resolveLocale(data?.locale)
    const name = data?.firstName?.trim()
    if (locale === 'en') {
      return name
        ? `AEGIS — Welcome, ${name}. Your report is being prepared`
        : 'AEGIS — Your report is being prepared'
    }
    return name
      ? `AEGIS — Bienvenue, ${name}. Votre rapport est en cours de création`
      : 'AEGIS — Votre rapport est en cours de création'
  },
  displayName: 'Quiz completion — welcome + report pending',
  previewData: {
    firstName: 'Elke',
    locale: 'fr',
    inscribedAt: '11 décembre 2026',
    archetypes: DEFAULT_ARCHETYPES_FR,
  },
} satisfies TemplateEntry

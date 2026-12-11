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
const UTM = 'utm_source=email&utm_medium=transactional&utm_campaign=level0_report_ready'
const LECTURE_HREF = `${SITE}/pricing?${UTM}#lecture`
const SOLO_HREF = `${SITE}/pricing?${UTM}#solo`
const SOLO_LOGOS_HREF = `${SITE}/pricing?${UTM}#solo-logos`
const LOGO =
  'https://aegis.humancatalystbeacon.com/__l5e/assets-v1/3d4f1b31-0e4f-4f1e-806f-ea6581e7a18c/aegis-logo-black.png'

type Locale = 'fr' | 'en'

export type Level0ArchetypePreview = {
  name: string
}

interface Props {
  firstName?: string
  locale?: Locale
  quizDate?: string
  archetypes?: Level0ArchetypePreview[]
}

const DEFAULT_ARCHETYPES_FR: Level0ArchetypePreview[] = [
  { name: 'Le Guérisseur' },
  { name: 'Le Soignant' },
  { name: 'Le Souverain' },
]

const DEFAULT_ARCHETYPES_EN: Level0ArchetypePreview[] = [
  { name: 'The Healer' },
  { name: 'The Caregiver' },
  { name: 'The Sovereign' },
]

const COPY = {
  fr: {
    preview: (name?: string) =>
      name?.trim()
        ? `${name.trim()}, votre rapport archétypal Niveau 0 est prêt (PDF joint).`
        : 'Votre rapport archétypal Niveau 0 est prêt (PDF joint).',
    kicker: 'AEGIS · RAPPORT NIVEAU 0',
    h1: (name?: string) =>
      name?.trim()
        ? `Votre rapport archétypal est prêt, ${name.trim()}`
        : 'Votre rapport archétypal est prêt',
    ledeAccent: 'PDF joint',
    ledeRest: '— lecture & prochaine étape',
    greeting: (name?: string) => (name?.trim() ? `Bonjour ${name.trim()},` : 'Bonjour,'),
    p1: (
      <>
        Votre <strong style={{ color: 'hsl(60, 5%, 7%)' }}>rapport archétypal Niveau 0</strong>{' '}
        (cadre des Archétypes Sacrés de Caroline Myss) est prêt et joint en PDF.
      </>
    ),
    p2: (archetypeLine: string) =>
      `À l’intérieur : une exploration structurée des trois archétypes dominants émergés de votre quiz initial — ${archetypeLine} — ainsi que les signaux des archétypes de survie (Enfant, Prostituée, Saboteur et Victime) et des exercices d’auto-observation pratiques, à votre rythme.`,
    safeguardTitle: 'Note importante sur la lecture de ce rapport (garde épistémique)',
    safeguards: [
      'Instantané : ce rapport Niveau 0 repose exclusivement sur votre quiz unique (données Tier 1). Un quiz capture une photographie contextuelle — comment vous vous perceviez ce jour-là — pas une vérité permanente ni la totalité de qui vous êtes.',
      'Pas d’extrapolation biographique : nous n’avons ni transcripts longitudinaux, ni histoire d’enfance, ni carnets de rêves. Rien dans ce rapport n’assume ni n’invente votre passé.',
      'Hypothèses ouvertes, pas de verdicts : rien ici n’est un diagnostic psychologique figé. Chaque motif du PDF est une hypothèse exploratoire à tester sur votre expérience vécue. Vous restez le seul juge souverain de ce qui résonne.',
    ],
    voice:
      'Prenez le temps de le lire. Quand vous vous sentirez prêt(e), démarrer des sessions vocales dans l’application permettra d’affiner cette carte avec bien plus de profondeur et de nuance.',
    nextTitle: 'Choisissez votre prochain pas',
    nextSubtitle: 'Trois chemins pour passer du diagnostic à l’action.',
    offers: [
      {
        kicker: 'One-shot',
        title: 'Grande Lecture d’audit LOGOS',
        price: '149 € HT — paiement unique',
        blurb: 'Appel vocal 45 min pour débriefer votre dossier et arbitrer à voix haute.',
        cta: 'Réserver l’audit — 149 €',
        href: LECTURE_HREF,
        recommended: false,
      },
      {
        kicker: 'Autonomie',
        title: 'AEGIS Solo',
        price: '35 € HT / mois',
        blurb:
          'Suite cognitive complète : journal, Deep Dive, People Board et outils dirigeants. Analyse de profil sous 4 prismes distincts — et d’autres à venir.',
        cta: 'Activer AEGIS Solo',
        href: SOLO_HREF,
        recommended: false,
      },
      {
        kicker: 'Complet',
        title: 'AEGIS + LOGOS',
        price: '130 € HT / mois',
        blurb: 'Tout Solo, plus l’exocortex vocal LOGOS à la demande pour chaque arbitrage critique.',
        cta: 'Activer AEGIS + LOGOS',
        href: SOLO_LOGOS_HREF,
        recommended: true,
      },
    ],
    signoff: 'Chaleureusement,',
    team: 'L’équipe AEGIS',
    legal:
      'AEGIS est une suite cognitive d’aide à la décision. Ce contenu ne constitue pas un avis médical, juridique ou financier.',
  },
  en: {
    preview: (name?: string) =>
      name?.trim()
        ? `${name.trim()}, your Level 0 Archetypal Report is ready (PDF attached).`
        : 'Your Level 0 Archetypal Report is ready (PDF attached).',
    kicker: 'AEGIS · LEVEL 0 REPORT',
    h1: (name?: string) =>
      name?.trim()
        ? `Your archetypal report is ready, ${name.trim()}`
        : 'Your archetypal report is ready',
    ledeAccent: 'PDF attached',
    ledeRest: '— reading & next step',
    greeting: (name?: string) => (name?.trim() ? `Hi ${name.trim()},` : 'Hi,'),
    p1: (
      <>
        Your <strong style={{ color: 'hsl(60, 5%, 7%)' }}>Level 0 Archetypal Report</strong> (based
        on Caroline Myss&apos;s Sacred Archetypes framework) is now ready and attached as a PDF.
      </>
    ),
    p2: (archetypeLine: string) =>
      `Inside, you will find a structured exploration of the three dominant archetypes that emerged in your initial quiz—${archetypeLine}—alongside the survival-archetype signals (Child, Prostitute, Saboteur, and Victim) and practical self-observation exercises you can test at your own pace.`,
    safeguardTitle: 'An important note on how to read this report (Epistemic Safeguard)',
    safeguards: [
      'Moment-in-time snapshot: This Level 0 report is built exclusively from your single quiz (Tier 1 data). A quiz captures a contextual, moment-in-time photograph of how you perceived yourself on that day—not a permanent truth or the whole of who you are.',
      'No biographical extrapolation: We have no longitudinal transcripts, biographical or childhood history, or dream records, so nothing in this report assumes or invents anything about your past.',
      'Open hypotheses, not verdicts: Nothing here is a fixed psychological diagnosis. Every pattern described in the PDF is offered as an exploratory hypothesis for you to test against your own lived experience. You remain the sole sovereign judge of what resonates and what does not.',
    ],
    voice:
      'Take your time reading through it, and whenever you feel ready, starting voice sessions in the app will allow us to refine this map with much greater depth and nuance.',
    nextTitle: 'Choose your next step',
    nextSubtitle: 'Three paths from diagnosis to action.',
    offers: [
      {
        kicker: 'One-shot',
        title: 'LOGOS audit reading',
        price: '€149 excl. tax — one-time',
        blurb: '45-minute live voice call to debrief your file and arbitrate out loud.',
        cta: 'Book the audit — €149',
        href: LECTURE_HREF,
        recommended: false,
      },
      {
        kicker: 'Autonomy',
        title: 'AEGIS Solo',
        price: '€35 excl. tax / month',
        blurb:
          'Full cognitive suite: decision journal, Deep Dive, People Board, and executive tools. Profile analysis through 4 distinct prisms—with more on the way.',
        cta: 'Activate AEGIS Solo',
        href: SOLO_HREF,
        recommended: false,
      },
      {
        kicker: 'Complete',
        title: 'AEGIS + LOGOS',
        price: '€130 excl. tax / month',
        blurb: 'Everything in Solo, plus on-demand LOGOS voice exocortex for every critical call.',
        cta: 'Activate AEGIS + LOGOS',
        href: SOLO_LOGOS_HREF,
        recommended: true,
      },
    ],
    signoff: 'Warmly,',
    team: 'The AEGIS Team',
    legal:
      'AEGIS is a cognitive decision-support suite. This is not medical, legal, or financial advice.',
  },
} as const

function resolveLocale(raw?: string): Locale {
  return raw === 'en' ? 'en' : 'fr'
}

function formatArchetypeLine(list: Level0ArchetypePreview[], locale: Locale): string {
  if (!list.length) return locale === 'en' ? 'your dominant triad' : 'votre triade dominante'
  if (list.length === 1) return list[0].name
  if (list.length === 2) {
    return locale === 'en'
      ? `${list[0].name} and ${list[1].name}`
      : `${list[0].name} et ${list[1].name}`
  }
  const head = list.slice(0, -1).map((a) => a.name).join(', ')
  const last = list[list.length - 1].name
  return locale === 'en' ? `${head}, and ${last}` : `${head} et ${last}`
}

const Level0ReportReady = ({
  firstName,
  locale: rawLocale,
  quizDate,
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
  const archetypeLine = formatArchetypeLine(list, locale)

  const safeguards = c.safeguards.map((line, i) => {
    if (i === 0 && quizDate?.trim()) {
      if (locale === 'en') {
        return line.replace(
          'your single quiz (Tier 1 data)',
          `your single quiz taken on ${quizDate.trim()} (Tier 1 data)`,
        )
      }
      return line.replace(
        'votre quiz unique (données Tier 1)',
        `votre quiz unique passé le ${quizDate.trim()} (données Tier 1)`,
      )
    }
    return line
  })

  return (
    <Html lang={locale}>
      <Head>
        <style>{`
          @media (prefers-color-scheme: dark) {
            .aegis-btn { background-color: #BC9746 !important; color: #0e0f0c !important; }
            .aegis-btn-outline { background-color: #16150f !important; color: #BC9746 !important; }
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
              <span style={ledeAccent}>{c.ledeAccent}</span> {c.ledeRest}
            </Text>

            <Text style={text}>{c.greeting(firstName)}</Text>
            <Text style={text}>{c.p1}</Text>
            <Text style={text}>{c.p2(archetypeLine)}</Text>

            <Section style={statusPanel}>
              <Text style={statusLabel}>{c.safeguardTitle}</Text>
              {safeguards.map((line) => (
                <Text key={line.slice(0, 40)} style={statusBody}>
                  • {line}
                </Text>
              ))}
            </Section>

            <Text style={text}>{c.voice}</Text>

            <Hr style={hr} />

            <Heading as="h2" style={h2}>
              {c.nextTitle}
            </Heading>
            <Text style={lede}>{c.nextSubtitle}</Text>

            {c.offers.map((offer) => (
              <Section
                key={offer.title}
                style={offer.recommended ? offerCardRecommended : offerCard}
              >
                <Text style={offerKicker}>
                  {offer.kicker}
                  {offer.recommended
                    ? locale === 'en'
                      ? ' · Recommended'
                      : ' · Recommandé'
                    : ''}
                </Text>
                <Text style={offerTitle}>{offer.title}</Text>
                <Text style={offerPrice}>{offer.price}</Text>
                <Text style={offerBlurb}>{offer.blurb}</Text>
                <Section style={ctaWrap}>
                  <Button
                    className={offer.recommended ? 'aegis-btn' : 'aegis-btn-outline'}
                    href={offer.href}
                    style={offer.recommended ? primaryBtn : secondaryBtn}
                  >
                    {offer.cta}
                  </Button>
                </Section>
              </Section>
            ))}

            <Hr style={hr} />

            <Text style={signoff}>
              {c.signoff}
              <br />
              <strong>{c.team}</strong>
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
  fontSize: '24px',
  lineHeight: '1.3',
  fontWeight: 700,
  color: 'hsl(60, 5%, 7%)',
  margin: '0 0 8px',
  letterSpacing: '-0.3px',
} as const

const h2 = {
  fontSize: '18px',
  lineHeight: '1.35',
  fontWeight: 700,
  color: 'hsl(60, 5%, 7%)',
  margin: '0 0 6px',
} as const

const lede = {
  fontSize: '13px',
  color: 'hsl(42, 8%, 32%)',
  margin: '0 0 20px',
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
  margin: '0 0 12px',
  fontSize: '11px',
  letterSpacing: '0.12em',
  textTransform: 'uppercase' as const,
  color: '#BC9746',
  fontWeight: 600,
  fontFamily: 'ui-monospace, monospace',
}

const statusBody = {
  margin: '0 0 10px',
  fontSize: '13px',
  lineHeight: '1.55',
  color: '#b8b4aa',
}

const hr = {
  borderColor: 'rgba(188, 151, 70, 0.25)',
  margin: '24px 0',
} as const

const offerCard = {
  backgroundColor: '#fffdf8',
  border: '1px solid rgba(188, 151, 70, 0.22)',
  borderRadius: '12px',
  padding: '16px 18px 18px',
  marginBottom: '12px',
} as const

const offerCardRecommended = {
  ...offerCard,
  border: '1px solid rgba(188, 151, 70, 0.55)',
  backgroundColor: '#f3efe4',
} as const

const offerKicker = {
  margin: '0 0 4px',
  fontSize: '10px',
  letterSpacing: '0.16em',
  textTransform: 'uppercase' as const,
  color: '#BC9746',
  fontFamily: 'ui-monospace, monospace',
  fontWeight: 600,
}

const offerTitle = {
  margin: '0 0 4px',
  fontSize: '16px',
  fontWeight: 700,
  color: 'hsl(60, 5%, 7%)',
}

const offerPrice = {
  margin: '0 0 8px',
  fontSize: '13px',
  fontWeight: 600,
  color: '#9a7b3c',
}

const offerBlurb = {
  margin: '0 0 14px',
  fontSize: '13.5px',
  lineHeight: '1.5',
  color: 'hsl(42, 8%, 32%)',
}

const ctaWrap = { textAlign: 'center' as const }

const primaryBtn = {
  backgroundColor: 'hsl(41, 60%, 39%)',
  color: '#ffffff',
  fontSize: '14px',
  fontWeight: 600,
  borderRadius: '12px',
  padding: '12px 22px',
  textDecoration: 'none',
  border: '1px solid #8a6b2e',
  display: 'inline-block',
} as const

const secondaryBtn = {
  backgroundColor: '#16150f',
  color: '#BC9746',
  fontSize: '14px',
  fontWeight: 600,
  borderRadius: '12px',
  padding: '12px 22px',
  textDecoration: 'none',
  border: '1px solid rgba(188, 151, 70, 0.45)',
  display: 'inline-block',
} as const

const signoff = {
  fontSize: '14px',
  lineHeight: '1.6',
  color: 'hsl(42, 8%, 28%)',
  margin: '8px 0 0',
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
  component: Level0ReportReady,
  subject: (data: { firstName?: string; locale?: string }) => {
    const locale = resolveLocale(data?.locale)
    const name = data?.firstName?.trim()
    if (locale === 'en') {
      return name
        ? `Your AEGIS Level 0 Archetypal Report Is Ready, ${name} (PDF Attached)`
        : 'Your AEGIS Level 0 Archetypal Report Is Ready (PDF Attached)'
    }
    return name
      ? `Votre rapport archétypal AEGIS Niveau 0 est prêt, ${name} (PDF joint)`
      : 'Votre rapport archétypal AEGIS Niveau 0 est prêt (PDF joint)'
  },
  displayName: 'Level 0 report ready — PDF + CTAs',
  previewData: {
    firstName: 'Elke',
    locale: 'en',
    quizDate: 'December 11, 2026',
    archetypes: DEFAULT_ARCHETYPES_EN,
  },
} satisfies TemplateEntry

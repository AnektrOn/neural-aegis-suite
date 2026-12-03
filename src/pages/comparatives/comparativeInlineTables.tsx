import { blogTableWrap } from "@/pages/blog/blogDesign";
import type { ComparativeLocale } from "./types";

function loc<T extends string>(locale: ComparativeLocale, fr: T, en: T): string {
  return locale === "en" ? en : fr;
}

export function MarketSnapshotTable({ locale }: { locale: ComparativeLocale }) {
  const rows = [
    {
      name: "Rewind (Mac, local)",
      scope: loc(locale, "Écran + audio machine, index local", "Screen + machine audio, local index"),
      status: loc(
        locale,
        "Capture désactivée déc. 2025 (rachat Meta / Limitless)",
        "Capture disabled Dec 2025 (Meta / Limitless acquisition)",
      ),
    },
    {
      name: "Limitless (app + Pendant)",
      scope: loc(locale, "Réunions, mémos vocaux, cloud chiffré", "Meetings, voice memos, encrypted cloud"),
      status: loc(
        locale,
        "Pendant maintenu 2026 pour clients existants ; plus de ventes ; sortie UE",
        "Pendant supported 2026 for existing customers; no new sales; EU exit",
      ),
    },
    {
      name: "Otter / Fireflies / tl;dv",
      scope: loc(locale, "Bots ou capture meeting B2B", "Bots or B2B meeting capture"),
      status: loc(
        locale,
        "Fort sur productivité équipe, faible sur secret stratégique",
        "Strong for team productivity, weak for strategic secrecy",
      ),
    },
    {
      name: "Granola / outils Mac meeting",
      scope: loc(locale, "Notes IA sur calls", "AI notes on calls"),
      status: loc(locale, "Utile individuel, pas registre d'arbitrage", "Useful individually, no arbitration registry"),
    },
  ];

  return (
    <div className={blogTableWrap}>
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 bg-white/[0.06]">
            <th className="px-3 py-3 font-medium text-white">{loc(locale, "Solution", "Solution")}</th>
            <th className="px-3 py-3 font-medium text-white">{loc(locale, "Périmètre", "Scope")}</th>
            <th className="px-3 py-3 font-medium text-white">
              {loc(locale, "Statut déc. 2026 (synthèse)", "Status Dec 2026 (summary)")}
            </th>
          </tr>
        </thead>
        <tbody className="text-[#9CA3AF]">
          {rows.map((row) => (
            <tr key={row.name} className="border-b border-white/10 last:border-0">
              <td className="px-3 py-3 font-medium text-[#D1D5DB]">{row.name}</td>
              <td className="px-3 py-3">{row.scope}</td>
              <td className="px-3 py-3">{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CoachingComparisonGrid({ locale }: { locale: ComparativeLocale }) {
  return (
    <div className={blogTableWrap}>
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 bg-white/[0.06]">
            <th className="px-3 py-3 font-medium text-white">{loc(locale, "Critère", "Criterion")}</th>
            <th className="px-3 py-3 font-medium text-white">{loc(locale, "Coach humain", "Human coach")}</th>
            <th className="px-3 py-3 font-medium text-white">ChatGPT / Claude</th>
            <th className="px-3 py-3 font-medium text-white">LOGOS + AEGIS</th>
          </tr>
        </thead>
        <tbody className="text-[#9CA3AF]">
          <tr className="border-b border-white/10">
            <td className="px-3 py-3 text-[#D1D5DB]">{loc(locale, "Latence", "Latency")}</td>
            <td className="px-3 py-3">{loc(locale, "7–15 j", "7–15 days")}</td>
            <td className="px-3 py-3">{loc(locale, "Immédiate", "Immediate")}</td>
            <td className="px-3 py-3 text-[#E8D5A8]">{loc(locale, "Immédiate (voix)", "Immediate (voice)")}</td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3 text-[#D1D5DB]">{loc(locale, "Confrontation", "Confrontation")}</td>
            <td className="px-3 py-3">{loc(locale, "Modérée (mandat)", "Moderate (mandate)")}</td>
            <td className="px-3 py-3">{loc(locale, "Faible (complaisance)", "Low (flattery)")}</td>
            <td className="px-3 py-3 text-[#E8D5A8]">{loc(locale, "Élevée (design socratique)", "High (socratic design)")}</td>
          </tr>
          <tr className="border-b border-white/10">
            <td className="px-3 py-3 text-[#D1D5DB]">{loc(locale, "Données stratégiques", "Strategic data")}</td>
            <td className="px-3 py-3">{loc(locale, "Oralité / notes coach", "Oral / coach notes")}</td>
            <td className="px-3 py-3">{loc(locale, "Cloud LLM public", "Public cloud LLM")}</td>
            <td className="px-3 py-3 text-[#E8D5A8]">{loc(locale, "Vault souverain", "Sovereign vault")}</td>
          </tr>
          <tr>
            <td className="px-3 py-3 text-[#D1D5DB]">{loc(locale, "Mémoire longitudinale", "Longitudinal memory")}</td>
            <td className="px-3 py-3">{loc(locale, "Fragmentaire", "Fragmented")}</td>
            <td className="px-3 py-3">{loc(locale, "Fenêtre / oubli", "Window / forget")}</td>
            <td className="px-3 py-3 text-[#E8D5A8]">{loc(locale, "Registre t0→t1", "t0→t1 registry")}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function FounderProtocolTable({ locale }: { locale: ComparativeLocale }) {
  const rows = [
    {
      step: loc(locale, "Cartographie", "Mapping"),
      deliverable: loc(locale, "People Board à jour", "People Board updated"),
      timing: "J0",
    },
    {
      step: loc(locale, "Arbitrage", "Arbitration"),
      deliverable: loc(locale, "Verdict P1 + hypothèse falsifiable", "P1 verdict + falsifiable hypothesis"),
      timing: loc(locale, "J0–J1", "D0–D1"),
    },
    {
      step: loc(locale, "Revue", "Review"),
      deliverable: loc(locale, "t+30 : respect du seuil ou escalade formalisée", "t+30: threshold met or formal escalation"),
      timing: "J30",
    },
    {
      step: loc(locale, "Escalade", "Escalation"),
      deliverable: loc(locale, "Médiation / avocat avec dossier factuel", "Mediation / lawyer with factual file"),
      timing: loc(locale, "Si seuil violé", "If threshold breached"),
    },
  ];

  return (
    <div className={blogTableWrap}>
      <table>
        <thead>
          <tr>
            <th>{loc(locale, "Étape", "Step")}</th>
            <th>{loc(locale, "Livrable", "Deliverable")}</th>
            <th>{loc(locale, "Délai cible", "Target timing")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.step}>
              <td>{r.step}</td>
              <td>{r.deliverable}</td>
              <td>{r.timing}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PkmRankingTable({ locale }: { locale: ComparativeLocale }) {
  const foot = loc(
    locale,
    "* Score pondéré arbitrage dirigeant — pas une note « productivité générale ».",
    "* Weighted executive-arbitration score — not general productivity.",
  );

  return (
    <div className={blogTableWrap}>
      <table>
        <thead>
          <tr>
            <th>{loc(locale, "Outil", "Tool")}</th>
            <th>{loc(locale, "Force", "Strength")}</th>
            <th>{loc(locale, "Faiblesse dirigeant", "Executive weakness")}</th>
            <th>{loc(locale, "Note /10*", "Score /10*")}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Notion + AI</strong>
            </td>
            <td>{loc(locale, "Collaboration, bases, AI draft", "Collaboration, databases, AI draft")}</td>
            <td>{loc(locale, "Cimetière de pages, search à l'échelle", "Page graveyard, search at scale")}</td>
            <td>6.4</td>
          </tr>
          <tr>
            <td>
              <strong>Obsidian</strong>
            </td>
            <td>{loc(locale, "Local, graphe, plugins", "Local, graph, plugins")}</td>
            <td>{loc(locale, "Même taxe de classement sans P1–P5", "Same sorting tax without P1–P5")}</td>
            <td>6.1</td>
          </tr>
          <tr>
            <td>
              <strong>Mem</strong>
            </td>
            <td>{loc(locale, "Capture auto, synchro", "Auto capture, sync")}</td>
            <td>{loc(locale, "Nuage US, peu de gouvernance verdict", "US cloud, weak verdict governance")}</td>
            <td>5.9</td>
          </tr>
          <tr>
            <td>
              <strong>Reflect</strong>
            </td>
            <td>{loc(locale, "Réseau notes léger", "Light note network")}</td>
            <td>{loc(locale, "Peu orienté arbitrage C-Level", "Not C-level arbitration oriented")}</td>
            <td>5.7</td>
          </tr>
          <tr>
            <td>
              <strong>Apple Notes</strong>
            </td>
            <td>{loc(locale, "Friction zéro", "Zero friction")}</td>
            <td>{loc(locale, "Retrieval & structure faibles", "Weak retrieval & structure")}</td>
            <td>4.5</td>
          </tr>
          <tr>
            <td>
              <strong>AEGIS &amp; LOGOS</strong>
            </td>
            <td>{loc(locale, "Registre P1–P5, LOGOS, People Board", "P1–P5 registry, LOGOS, People Board")}</td>
            <td>{loc(locale, "Pas un wiki équipe", "Not a team wiki")}</td>
            <td>8.7</td>
          </tr>
        </tbody>
      </table>
      <p className="text-xs text-[#6b7280]">{foot}</p>
    </div>
  );
}

export function ExecAiRankingTable({ locale }: { locale: ComparativeLocale }) {
  const foot = loc(
    locale,
    "* Pondération : confidentialité 30 %, confrontation 25 %, registre 25 %, latence crise 20 %.",
    "* Weights: confidentiality 30%, confrontation 25%, registry 25%, crisis latency 20%.",
  );

  return (
    <div className={blogTableWrap}>
      <table>
        <thead>
          <tr>
            <th>{loc(locale, "Assistant", "Assistant")}</th>
            <th>{loc(locale, "Force CEO", "CEO strength")}</th>
            <th>{loc(locale, "Risque / limite", "Risk / limit")}</th>
            <th>{loc(locale, "Note /10*", "Score /10*")}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>ChatGPT (Team / Enterprise)</strong>
            </td>
            <td>{loc(locale, "Polyvalence, plugins, vitesse", "Versatility, plugins, speed")}</td>
            <td>{loc(locale, "Complaisance ; prompt = fuite possible", "Flattery; prompt = possible leak")}</td>
            <td>5.5</td>
          </tr>
          <tr>
            <td>
              <strong>Claude (workspace)</strong>
            </td>
            <td>{loc(locale, "Long contexte, rédaction nuancée", "Long context, nuanced writing")}</td>
            <td>{loc(locale, "Même angle mort : pas de registre verdict", "Same blind spot: no verdict registry")}</td>
            <td>5.8</td>
          </tr>
          <tr>
            <td>
              <strong>Microsoft Copilot 365</strong>
            </td>
            <td>{loc(locale, "Intégré M365, conformité IT", "M365-integrated, IT compliance")}</td>
            <td>{loc(locale, "Surface email/docs — peu confrontation", "Email/docs surface — little confrontation")}</td>
            <td>5.6</td>
          </tr>
          <tr>
            <td>
              <strong>Perplexity / search-augmented</strong>
            </td>
            <td>{loc(locale, "Veille marché rapide", "Fast market watch")}</td>
            <td>{loc(locale, "Hors périmètre secret stratégique pur", "Outside pure strategic-secret scope")}</td>
            <td>5.2</td>
          </tr>
          <tr>
            <td>
              <strong>Gemini (Workspace)</strong>
            </td>
            <td>{loc(locale, "Écosystème Google", "Google ecosystem")}</td>
            <td>{loc(locale, "Gouvernance variable selon tenant", "Governance varies by tenant")}</td>
            <td>5.3</td>
          </tr>
          <tr>
            <td>
              <strong>AEGIS &amp; LOGOS</strong>
            </td>
            <td>{loc(locale, "Sparring vocal, Vault, P1–P5", "Voice sparring, Vault, P1–P5")}</td>
            <td>{loc(locale, "Pas un rédacteur slide deck", "Not a slide-deck writer")}</td>
            <td>8.9</td>
          </tr>
        </tbody>
      </table>
      <p className="text-xs text-[#6b7280]">{foot}</p>
    </div>
  );
}

export function EuRegionTable({ locale }: { locale: ComparativeLocale }) {
  const rows = [
    {
      region: loc(locale, "Union européenne", "European Union"),
      end: loc(locale, "5 déc. 2025 (plus de service)", "5 Dec 2025 (no service)"),
      export: loc(locale, "Jusqu'au 19 déc. 2025 puis suppression", "Until 19 Dec 2025 then deletion"),
    },
    {
      region: loc(locale, "Royaume-Uni", "United Kingdom"),
      end: loc(locale, "Idem", "Same"),
      export: loc(locale, "Même fenêtre (annoncé Limitless)", "Same window (per Limitless)"),
    },
    {
      region: loc(locale, "États-Unis", "United States"),
      end: loc(locale, "Pendant supporté ~2026 ; Rewind sunset", "Pendant supported ~2026; Rewind sunset"),
      export: loc(locale, "Export self-service dans l'app", "Self-service export in app"),
    },
    {
      region: loc(locale, "Reste du monde", "Rest of world"),
      end: loc(locale, "Varie — vérifier TOS", "Varies — check TOS"),
      export: loc(locale, "Politique Meta/Limitless évolutive", "Evolving Meta/Limitless policy"),
    },
  ];

  return (
    <div className={blogTableWrap}>
      <table>
        <thead>
          <tr>
            <th>{loc(locale, "Région", "Region")}</th>
            <th>{loc(locale, "Fin de service", "Service end")}</th>
            <th>{loc(locale, "Export", "Export")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.region}>
              <td>{r.region}</td>
              <td>{r.end}</td>
              <td>{r.export}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { loc as comparativeLoc };
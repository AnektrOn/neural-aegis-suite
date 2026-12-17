import { Suspense, useEffect, useState, type ReactNode } from "react";
import { lazyWithRetry as lazy } from "@/lib/lazyWithRetry";
import DevGate from "@/components/DevGate";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BootLoadingScreen } from "@/components/BootLoadingScreen";
import { LandingBootFallback } from "@/pages/aegis-landing/components/LandingBootFallback";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Capacitor } from "@capacitor/core";
import { BrowserRouter, MemoryRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import AppUpdatePrompt from "@/components/AppUpdatePrompt";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { GuardianProvider } from "@/features/guardian";
import ExecutiveOnboardingAutoSync from "@/features/onboarding/components/ExecutiveOnboardingAutoSync";
import AndroidStartGate from "@/features/onboarding/components/AndroidStartGate";
import ProtectedRoute from "@/components/ProtectedRoute";
import PublicUnknownPathGuard from "@/components/PublicUnknownPathGuard";
import RequireSubscription from "@/components/RequireSubscription";
import VisitorRoute from "@/components/VisitorRoute";
import RequireQuizOnboarding from "@/components/RequireQuizOnboarding";
import AdminRoute from "@/components/AdminRoute";
import AdminLegacyRedirect from "@/components/admin/AdminLegacyRedirect";
import CompanyAdminPathGuard from "@/components/admin/CompanyAdminPathGuard";
import AppLayout from "./components/AppLayout";
import { AppRouteErrorBoundary } from "./components/AppRouteErrorBoundary";
import AdminLayout from "./components/AdminLayout";
import VisitorLayout from "./layouts/VisitorLayout";
import { useAndroidVersionReporter } from "@/hooks/useAndroidVersionReporter";
import { useReferralCapture } from "@/hooks/useReferralCapture";
import { useBackendHealth } from "@/hooks/useBackendHealth";
import { useLanguage } from "@/i18n/LanguageContext";
import { isMemberFeatureVisible } from "@/lib/memberFeatureFlags";
import { getNativeColdStartPath } from "@/store/useOnboardingStore";

// Lazy-loaded user pages
const Dashboard = lazy(() => import("./pages/Dashboard"));

const Welcome = lazy(() => import("./pages/Welcome"));
const WelcomeVoiceAgent = lazy(() => import("./pages/WelcomeVoiceAgent"));
const ExecutiveOnboardingPage = lazy(
  () => import("@/features/onboarding/pages/ExecutiveOnboardingPage"),
);
const GuardianOnboardingPage = lazy(
  () => import("@/features/guardian/pages/GuardianOnboardingPage"),
);
const Persona = lazy(() => import("./pages/Persona"));
const PersonaPortraits = lazy(() => import("./pages/PersonaPortraits"));
const MoodTracker = lazy(() => import("./pages/MoodTracker"));
const DecisionLog = lazy(() => import("./pages/DecisionLog"));
const HabitTracker = lazy(() => import("./pages/HabitTracker"));
const Toolbox = lazy(() => import("./pages/Toolbox"));
const PracticesHub = lazy(() => import("./pages/PracticesHub"));
const CaptureHub = lazy(() => import("./pages/CaptureHub"));
const Bibliotheque = lazy(() => import("./pages/Bibliotheque"));
const PeopleBoard = lazy(() => import("./pages/PeopleBoard"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Journal = lazy(() => import("./pages/Journal"));
const Profile = lazy(() => import("./pages/Profile"));
const Settings = lazy(() => import("./pages/Settings"));
const Messages = lazy(() => import("./pages/Messages"));
const InstallApp = lazy(() => import("./pages/InstallApp"));
const CalendarView = lazy(() => import("./pages/CalendarView"));
const NotFound = lazy(() => import("./pages/NotFound"));
const PublicNotFoundPage = lazy(() => import("./pages/PublicNotFoundPage"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Redeem = lazy(() => import('./pages/Redeem'));
const ToolsHubPage = lazy(() => import("./pages/tools/ToolsHubPage"));
const BlogHubPage = lazy(() => import("./pages/blog/BlogHubPage"));
const BlogArticlePage = lazy(() => import("./pages/blog/BlogArticlePage"));
const ComparativesHubPage = lazy(() => import("./pages/comparatives/ComparativesHubPage"));
const ComparativePage = lazy(() => import("./pages/comparatives/ComparativePage"));
const MbtiAlternativePage = lazy(() => import("./pages/MbtiAlternativePage"));
const ToolIntroPage = lazy(() => import("./pages/tools/ToolIntroPage"));
const ToolRunDispatcher = lazy(() => import("./pages/tools/ToolRunDispatcher"));
const ExecutiveDecisionProfilePage = lazy(
  () => import("./pages/tools/ExecutiveDecisionProfilePage"),
);
const CheckoutSuccess = lazy(() => import("./pages/CheckoutSuccess"));
const PublicAssessmentFlow = lazy(
  () => import("./features/archetype-assessment/pages/PublicAssessmentFlow")
);
const VisitorDashboard = lazy(() => import("./pages/VisitorDashboard"));
const VisitorDeepDiveReport = lazy(
  () => import("./features/archetype-deepdive-v2/pages/VisitorDeepDiveReport")
);
// Admin pages
const CallAuditDashboard = lazy(() => import("./pages/admin/CallAuditDashboard"));
const HabitFactory = lazy(() => import("./pages/admin/HabitFactory"));
const UserManagement = lazy(() => import("./pages/admin/UserManagement"));
const CompanyManagement = lazy(() => import("./pages/admin/CompanyManagement"));
const VideoLibraryAdmin = lazy(() => import("./pages/admin/VideoLibraryAdmin"));
const MeditationLibraryAdmin = lazy(() => import("./pages/admin/MeditationLibraryAdmin"));
const MeditationLibraryPage = lazy(() => import("./features/meditation/pages/MeditationLibraryPage"));
const MeditationSessionPage = lazy(() => import("./features/meditation/pages/MeditationSessionPage"));
const AdminDecisions = lazy(() => import("./pages/admin/AdminDecisions"));
const AdminMessages = lazy(() => import("./pages/admin/AdminMessages"));
const AdminEmailAlerts = lazy(() => import("./pages/admin/AdminEmailAlerts"));
const AdminElevenLabsKnowledge = lazy(() => import("./pages/admin/AdminElevenLabsKnowledge"));
const ScoreboardConfig = lazy(() => import("./pages/admin/ScoreboardConfig"));
const AdminNotificationRegistry = lazy(() => import("./pages/admin/AdminNotificationRegistry"));
const AdminAssessments = lazy(() => import("./pages/admin/AdminAssessments"));
const AdminAlertsPanel = lazy(() => import("./pages/admin/AdminAlertsPanel"));
const AdminExport = lazy(() => import("./pages/admin/AdminExport"));
const AssessmentFlow = lazy(() => import("./features/archetype-assessment/pages/AssessmentFlow"));
const AssessmentResults = lazy(() => import("./features/archetype-assessment/pages/AssessmentResults"));
const Houses72Flow = lazy(() => import("./features/houses72/pages/Houses72Flow"));
const DeepDiveUserReport = lazy(() => import("./features/archetype-deepdive-v2/pages/DeepDiveUserReport"));
const DeepDiveScores = lazy(() => import("./pages/DeepDiveScores"));
const PulsePage = lazy(() => import("./features/aegis-pulse/pages/PulsePage"));
const ArchetypeCartographyReport = lazy(() => import("./pages/ArchetypeCartographyReport"));
const CartographyManagement = lazy(() => import("./pages/admin/CartographyManagement"));
const AdminOverview = lazy(() => import("./pages/admin/AdminOverview"));
const AdminToolboxHub = lazy(() => import("./pages/admin/AdminToolboxHub"));
const AdminPlacesHub = lazy(() => import("./pages/admin/AdminPlacesHub"));
const AdminDeepDiveHub = lazy(() => import("./pages/admin/AdminDeepDiveHub"));
const AdminTaoPortraitHub = lazy(() => import("./pages/admin/AdminTaoPortraitHub"));
const AdminInsightsHub = lazy(() => import("./pages/admin/AdminInsightsHub"));
const AdminPulseHub = lazy(() => import("./pages/admin/AdminPulseHub"));
const AdminGuestPreview = lazy(() => import("./pages/admin/AdminGuestPreview"));
const DevLabPage = lazy(() => import("./pages/dev/DevLabPage"));
const PracticesHubLabPage = lazy(() => import("./pages/dev/practices-hub/PracticesHubLabPage"));
const LiquidGlassDemoPage = lazy(() => import("./pages/dev/liquid-glass/LiquidGlassDemoPage"));
const AegisCorePreview = lazy(() => import("./pages/dev/AegisCorePreview"));
const QuantumNebulaDemo = lazy(() => import("./pages/dev/QuantumNebulaDemo"));
const ToolboxNebulaDemo = lazy(() => import("./pages/dev/ToolboxNebulaDemo"));
const ToolboxMemberLabPage = lazy(() => import("./pages/dev/toolbox-member/ToolboxMemberLabPage"));
const ToolboxTypeDesignLabPage = lazy(
  () => import("./pages/dev/toolbox-type-design/ToolboxTypeDesignLabPage"),
);
const LogosChoicesLabPage = lazy(() => import("./pages/dev/logos-choices/LogosChoicesLabPage"));
const LogosWorkflowLabPage = lazy(() => import("./pages/dev/logos-workflow/LogosWorkflowLabPage"));
const LogosDevPage = lazy(() => import("./pages/dev/logos/LogosDevPage"));
const OnboardingReportDevPage = lazy(
  () => import("./pages/dev/logos-onboarding/OnboardingReportDevPage"),
);
const DienChanMap = lazy(() => import("./pages/dev/DienChanMap"));
const BodyScanPreview = lazy(() => import("./pages/dev/BodyScanPreview"));
const AegisBioExecutiveDevPage = lazy(() => import("./pages/dev/aegis-dashboard/AegisBioExecutiveDevPage"));
const StorytellingPage = lazy(() => import("./pages/dev/StorytellingPage"));
const PromotePage = lazy(() => import("./pages/dev/promote/PromotePage"));
const Guide7jEmailPreviewPage = lazy(() => import("./pages/dev/Guide7jEmailPreviewPage"));
const GuideCoutInactionEmailPreviewPage = lazy(() => import("./pages/dev/GuideCoutInactionEmailPreviewPage"));
const GuideDireNonEmailPreviewPage = lazy(() => import("./pages/dev/GuideDireNonEmailPreviewPage"));
const GuideCoachingReelEmailPreviewPage = lazy(
  () => import("./pages/dev/GuideCoachingReelEmailPreviewPage"),
);
const QuizCompletionEmailPreviewPage = lazy(
  () => import("./pages/dev/QuizCompletionEmailPreviewPage"),
);
const Level0ReportEmailPreviewPage = lazy(
  () => import("./pages/dev/Level0ReportEmailPreviewPage"),
);
const CeoDecisionFatigue7DayResetCondensedPage = lazy(
  () => import("./pages/guides/CeoDecisionFatigue7DayResetCondensedPage"),
);
const CoutUnMoisDecisionReporteeCondensedPage = lazy(
  () => import("./pages/guides/CoutUnMoisDecisionReporteeCondensedPage"),
);
const MatriceDireNonFondateurCondensedPage = lazy(
  () => import("./pages/guides/MatriceDireNonFondateurCondensedPage"),
);
const CoutReelCoachingDirigeantAnnuelCondensedPage = lazy(
  () => import("./pages/guides/CoutReelCoachingDirigeantAnnuelCondensedPage"),
);
const IntroV2Page = import.meta.env.DEV
  ? lazy(() => import("./pages/dev/intro-v2/IntroV2Page"))
  : () => null;
const LiquidSculptureDevPage = import.meta.env.DEV
  ? lazy(() => import("./pages/dev/intro-v2/LiquidSculptureDevPage"))
  : () => null;
const GpgpuCurlDofDevPage = import.meta.env.DEV
  ? lazy(() => import("./pages/dev/intro-v2/GpgpuCurlDofDevPage"))
  : () => null;
const PrismLandingPage = import.meta.env.DEV
  ? lazy(() => import("./pages/dev/prism-landing/pages/PrismLandingPage"))
  : () => null;
const PrismLandingPageOpt = import.meta.env.DEV
  ? lazy(() => import("./pages/dev/prism-landing/pages/PrismLandingPageOpt"))
  : () => null;
const ShatteredCubeDevPage = import.meta.env.DEV
  ? lazy(() => import("./pages/dev/prism-landing/pages/ShatteredCubeDevPage"))
  : () => null;
const PrismLayoutPage = import.meta.env.DEV
  ? lazy(() => import("./pages/dev/prism-landing/pages/PrismLayoutPage"))
  : () => null;
const PrismLandingR3fPage = import.meta.env.DEV
  ? lazy(() => import("./pages/dev/prism-landing-r3f/pages/PrismLandingR3fPage"))
  : () => null;
const PrismR3fLandingPage = import.meta.env.DEV
  ? lazy(() => import("./pages/dev/prism-landing-r3f/pages/PrismR3fLandingPage"))
  : () => null;
const AegisLandingPage = lazy(() => import("./pages/aegis-landing/AegisLandingPage"));
const MobileReleases = lazy(() => import("./pages/admin/MobileReleases"));
const AdminMarkdownPdf = lazy(() => import("./pages/admin/AdminMarkdownPdf"));
const AdminMarkdownPdfRender = lazy(() => import("./pages/admin/AdminMarkdownPdfRender"));
const InstallAndroid = lazy(() => import("./pages/InstallAndroid"));
const Ambassador = lazy(() => import("./pages/Ambassador"));
const AffiliateManagement = lazy(() => import("./pages/admin/AffiliateManagement"));
const AcceptCompanyInvitePage = lazy(() => import("./pages/AcceptCompanyInvitePage"));
const IntroPage = lazy(() => import("./features/intro/IntroPage"));
const PrivacyPolicy = lazy(() => import("./pages/legal/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/legal/TermsOfService"));
const RefundPolicy = lazy(() => import("./pages/legal/RefundPolicy"));
const LegalNotice = lazy(() => import("./pages/legal/LegalNotice"));
const AccountDeletedPage = lazy(() => import("./pages/AccountDeletedPage"));
const CookieConsentBanner = lazy(() => import("./components/CookieConsentBanner"));

/** Root route: public AEGIS landing for visitors, Welcome hub for signed-in users. */
function HomeRoute() {
  const { user, session, loading } = useAuth();
  const resolvedUser = user ?? session?.user ?? null;

  if (!resolvedUser) {
    if (!loading && Capacitor.isNativePlatform()) {
      return <Navigate to={getNativeColdStartPath()} replace />;
    }
  // Public marketing home for guests (and while auth is still resolving — avoid a blank gate).
    return (
      <Suspense fallback={<LandingBootFallback />}>
        <AegisLandingPage audience="individuel" />
      </Suspense>
    );
  }

  return (
    <ProtectedRoute>
      <RequireQuizOnboarding>
        <Suspense fallback={<PageLoader />}>
          <Welcome />
        </Suspense>
      </RequireQuizOnboarding>
    </ProtectedRoute>
  );
}


function AppRouter({ children }: { children: ReactNode }) {
  if (Capacitor.isNativePlatform()) {
    return (
      <MemoryRouter initialEntries={[getNativeColdStartPath()]}>
        {children}
      </MemoryRouter>
    );
  }
  return <BrowserRouter>{children}</BrowserRouter>;
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, retry: 1 },
  },
});

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
    </div>
  );
}

/** Global boot overlay (auth): blocks UI until the first session bootstrap completes. */
const BOOT_GATE_MAX_MS = 2500;

function isBootGateSkippedPath(pathname: string): boolean {
  return (
    pathname === "/" ||
    pathname === "/auth" ||
    pathname === "/start" ||
    pathname.startsWith("/start/") ||
    pathname === "/create-password" ||
    pathname === "/reset-password" ||
    pathname === "/pricing" ||
    pathname === "/install-android" ||
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard") ||
    pathname === "/people" ||
    pathname.startsWith("/people") ||
    pathname.startsWith("/tools") ||
    pathname.startsWith("/blog") ||
    pathname === "/comparatifs" ||
    pathname === "/mbti-alternative" ||
    pathname === "/alternative-mbti" ||
    pathname.startsWith("/alternatives/") ||
    pathname.startsWith("/vs/") ||
    pathname.startsWith("/comparatif/") ||
    pathname.startsWith("/solutions/") ||
    pathname.startsWith("/legal") ||
    pathname === "/privacy" ||
    pathname === "/terms" ||
    pathname === "/refund" ||
    pathname === "/dev" ||
    pathname.startsWith("/dev/") ||
    pathname === "/entreprise"
  );
}


function AuthBootGate({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const skipBoot = isBootGateSkippedPath(pathname);
  const { bootScreenActive } = useAuth();
  const [appReady, setAppReady] = useState(skipBoot);
  const [forceShow, setForceShow] = useState(false);
  const { status: backendStatus } = useBackendHealth({ enabled: !skipBoot });
  const { locale } = useLanguage();
  const isFR = locale === "fr";
  useAndroidVersionReporter();
  useReferralCapture();

  useEffect(() => {
    if (skipBoot) {
      setAppReady(true);
      return;
    }
    if (!bootScreenActive) setAppReady(true);
  }, [bootScreenActive, skipBoot]);

  useEffect(() => {
    if (skipBoot) return;
    const timeout = window.setTimeout(() => setAppReady(true), BOOT_GATE_MAX_MS);
    return () => window.clearTimeout(timeout);
  }, [skipBoot]);

  // Failsafe: si l'auth bootstrap reste bloqué, libérer l'UI après 6s.
  useEffect(() => {
    if (skipBoot) return;
    const t = setTimeout(() => {
      setAppReady(true);
      setForceShow(true);
    }, 6000);
    return () => clearTimeout(t);
  }, [skipBoot]);

  if (skipBoot) {
    return (
      <>
        {children}
        <Suspense fallback={null}>
          <CookieConsentBanner />
        </Suspense>
      </>
    );
  }

  if (!appReady) {
    return (
      <div className="relative z-[100] min-h-screen">
        <BootLoadingScreen />
      </div>
    );
  }

  // Degraded backend: show a dismissible banner over the app instead of
  // unmounting the routed tree (which would lose unsaved user input).
  const showDegradedBanner = forceShow && backendStatus === "degraded";

  return (
    <>
      {showDegradedBanner && (
        <div className="fixed inset-x-0 top-0 z-[200] flex flex-col items-center gap-2 border-b border-destructive/40 bg-destructive/10 px-4 py-3 text-center backdrop-blur-xl sm:flex-row sm:justify-center sm:gap-4">
          <p className="text-sm text-foreground">
            {isFR
              ? "Connexion au serveur instable — vos données locales sont conservées."
              : "Unstable server connection — your local data is preserved."}
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="min-h-[44px] rounded-xl border border-border px-4 text-xs uppercase tracking-widest"
              onClick={() => window.location.reload()}
            >
              {isFR ? "Réessayer" : "Retry"}
            </button>
            <button
              type="button"
              className="text-xs text-muted-foreground underline"
              onClick={() => setForceShow(false)}
            >
              {isFR ? "Continuer quand même" : "Continue anyway"}
            </button>
          </div>
        </div>
      )}
      {children}
      <Suspense fallback={null}>
        <CookieConsentBanner />
      </Suspense>
    </>
  );
}


const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AppRouter>
        <LanguageProvider>
          <AuthProvider>
            <ExecutiveOnboardingAutoSync />
            <GuardianProvider>
            <AuthBootGate>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/dev" element={<AppRouteErrorBoundary label="dev-lab"><DevGate><DevLabPage /></DevGate></AppRouteErrorBoundary>} />
                {import.meta.env.DEV ? (
                  <>
                    <Route path="/__loader" element={<BootLoadingScreen />} />
                    <Route path="/dev/practices-hub" element={<DevGate><PracticesHubLabPage /></DevGate>} />
                    <Route path="/dev/liquid-glass" element={<DevGate><LiquidGlassDemoPage /></DevGate>} />
                    <Route path="/dev/aegis-core" element={<DevGate><AegisCorePreview /></DevGate>} />
                    <Route path="/dev/quantum-nebula" element={<DevGate><QuantumNebulaDemo /></DevGate>} />
                    <Route path="/dev/toolbox-nebula" element={<DevGate><ToolboxNebulaDemo /></DevGate>} />
                    <Route path="/dev/toolbox-member" element={<DevGate><ToolboxMemberLabPage /></DevGate>} />
                    <Route path="/dev/toolbox-type-design" element={<DevGate><ToolboxTypeDesignLabPage /></DevGate>} />
                    <Route path="/dev/toolbox-type-design/:slug" element={<DevGate><ToolboxTypeDesignLabPage /></DevGate>} />
                    <Route path="/dev/logos" element={<DevGate><LogosDevPage /></DevGate>} />
                    <Route
                      path="/dev/logos-onboarding-report"
                      element={
                        <DevGate>
                          <OnboardingReportDevPage />
                        </DevGate>
                      }
                    />
                    <Route path="/dev/logos-choices" element={<DevGate><LogosChoicesLabPage /></DevGate>} />
                    <Route path="/dev/logos-workflow" element={<DevGate><LogosWorkflowLabPage /></DevGate>} />
                    <Route path="/dev/dien-chan" element={<DevGate><DienChanMap variant="dev" /></DevGate>} />
                    {/* Mixamo Xbot additive-skinning playground */}
                    <Route path="/dev/body-scan" element={<DevGate><BodyScanPreview /></DevGate>} />
                    <Route
                      path="/dev/aegis-dashboard"
                      element={
                        <AppRouteErrorBoundary label="aegis-dashboard-dev">
                          <DevGate>
                            <AegisBioExecutiveDevPage />
                          </DevGate>
                        </AppRouteErrorBoundary>
                      }
                    />
                    <Route path="/dev/storytelling" element={<DevGate><StorytellingPage /></DevGate>} />
                    <Route
                      path="/dev/email-preview/guide-7j-arbitrages"
                      element={
                        <DevGate>
                          <Guide7jEmailPreviewPage />
                        </DevGate>
                      }
                    />
                    <Route
                      path="/dev/email-preview/guide-cout-inaction"
                      element={
                        <DevGate>
                          <GuideCoutInactionEmailPreviewPage />
                        </DevGate>
                      }
                    />
                    <Route
                      path="/dev/email-preview/guide-dire-non"
                      element={
                        <DevGate>
                          <GuideDireNonEmailPreviewPage />
                        </DevGate>
                      }
                    />
                    <Route
                      path="/dev/email-preview/guide-coaching-reel"
                      element={
                        <DevGate>
                          <GuideCoachingReelEmailPreviewPage />
                        </DevGate>
                      }
                    />
                    <Route
                      path="/dev/email-preview/quiz-completion"
                      element={
                        <DevGate>
                          <QuizCompletionEmailPreviewPage />
                        </DevGate>
                      }
                    />
                    <Route
                      path="/dev/email-preview/level0-report"
                      element={
                        <DevGate>
                          <Level0ReportEmailPreviewPage />
                        </DevGate>
                      }
                    />
                    <Route path="/dev/promote" element={<DevGate><PromotePage /></DevGate>} />
                    <Route path="/dev/promote/:scene" element={<DevGate><PromotePage /></DevGate>} />
                    <Route path="/dev/intro-v2" element={<DevGate><IntroV2Page /></DevGate>} />
                    <Route path="/dev/intro-v2/sculpture" element={<DevGate><LiquidSculptureDevPage /></DevGate>} />
                    <Route path="/dev/intro-v2/flow" element={<DevGate><GpgpuCurlDofDevPage /></DevGate>} />
                    <Route path="/dev/prism-landing" element={<DevGate><PrismLandingPage /></DevGate>} />
                    <Route path="/dev/prism-landing-r3f" element={<DevGate><PrismLandingR3fPage /></DevGate>} />
                    <Route path="/dev/prism-landing-opt" element={<DevGate><PrismLandingPageOpt /></DevGate>} />
                    <Route path="/dev/prism-layout" element={<DevGate><PrismLayoutPage /></DevGate>} />
                    <Route path="/dev/shattered-cube" element={<DevGate><ShatteredCubeDevPage /></DevGate>} />
                    <Route path="/dev/prism" element={<DevGate><PrismR3fLandingPage /></DevGate>} />
                  </>
                ) : null}
                <Route
                  path="/entreprise"
                  element={
                    <Suspense fallback={<LandingBootFallback />}>
                      <AegisLandingPage audience="entreprise" />
                    </Suspense>
                  }
                />
                <Route path="/prism/entreprise" element={<Navigate to="/entreprise" replace />} />
                <Route path="/prism" element={<Navigate to="/" replace />} />
                <Route path="/intro" element={<IntroPage />} />
                <Route path="/auth" element={<AuthPage />} />
                <Route
                  path="/invite/:token"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <AcceptCompanyInvitePage />
                    </Suspense>
                  }
                />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/create-password" element={<ResetPassword setupOnly />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/redeem" element={<Redeem />} />
                <Route path="/appsumo" element={<Navigate to="/redeem" replace />} />
                <Route path="/blog" element={<Suspense fallback={<PageLoader />}><BlogHubPage /></Suspense>} />
                <Route path="/blog/:slug" element={<Suspense fallback={<PageLoader />}><BlogArticlePage /></Suspense>} />
                <Route
                  path="/comparatifs"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <ComparativesHubPage />
                    </Suspense>
                  }
                />
                <Route
                  path="/mbti-alternative"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <MbtiAlternativePage />
                    </Suspense>
                  }
                />
                <Route
                  path="/alternative-mbti"
                  element={<Navigate to="/mbti-alternative" replace />}
                />
                <Route
                  path="/alternatives/:slug"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <ComparativePage />
                    </Suspense>
                  }
                />
                <Route
                  path="/vs/:slug"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <ComparativePage />
                    </Suspense>
                  }
                />
                <Route
                  path="/comparatif/:slug"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <ComparativePage />
                    </Suspense>
                  }
                />
                <Route
                  path="/solutions/:slug"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <ComparativePage />
                    </Suspense>
                  }
                />
                <Route
                  path="/guides/ceo-decision-fatigue-7-day-reset-condensed"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <CeoDecisionFatigue7DayResetCondensedPage />
                    </Suspense>
                  }
                />
                <Route
                  path="/guides/cout-un-mois-decision-reportee-condensed"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <CoutUnMoisDecisionReporteeCondensedPage />
                    </Suspense>
                  }
                />
                <Route
                  path="/guides/matrice-dire-non-fondateur-condensed"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <MatriceDireNonFondateurCondensedPage />
                    </Suspense>
                  }
                />
                <Route
                  path="/guides/cout-reel-coaching-dirigeant-annuel-condensed"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <CoutReelCoachingDirigeantAnnuelCondensedPage />
                    </Suspense>
                  }
                />
                <Route
                  path="/tools"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <ToolsHubPage />
                    </Suspense>
                  }
                />
                <Route
                  path="/tools/profile"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <ExecutiveDecisionProfilePage />
                    </Suspense>
                  }
                />
                <Route
                  path="/tools/:toolId/run"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <ToolRunDispatcher />
                    </Suspense>
                  }
                />
                <Route
                  path="/tools/:toolId"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <ToolIntroPage />
                    </Suspense>
                  }
                />
                <Route path="/legal/privacy" element={<PrivacyPolicy />} />
                <Route path="/legal/terms" element={<TermsOfService />} />
                <Route path="/legal/refund" element={<RefundPolicy />} />
                <Route path="/legal/mentions" element={<LegalNotice />} />
                <Route path="/account-deleted" element={<AccountDeletedPage />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<TermsOfService />} />
                <Route path="/refund" element={<RefundPolicy />} />

                <Route
                  path="/diagnostic-decisionnel"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <PublicNotFoundPage />
                    </Suspense>
                  }
                />
                <Route path="/checkout/success" element={<CheckoutSuccess />} />
                <Route path="/install-android" element={<InstallAndroid />} />
                <Route path="/newsletter/*" element={<Navigate to="/" replace />} />
                <Route
                  path="/quiz"
                  element={
                    <VisitorRoute>
                      <PublicAssessmentFlow />
                    </VisitorRoute>
                  }
                />
                <Route
                  path="/visitor"
                  element={
                    <VisitorRoute>
                      <VisitorLayout />
                    </VisitorRoute>
                  }
                >
                  <Route index element={<VisitorDashboard />} />
                  <Route path="report" element={<VisitorDeepDiveReport />} />
                </Route>
                <Route
                  path="/admin/*"
                  element={
                    <ProtectedRoute>
                      <AdminRoute>
                        <AdminLayout>
                          <CompanyAdminPathGuard>
                          <Suspense fallback={<PageLoader />}>
                            <Routes>
                              <Route path="/" element={<AdminOverview />} />
                              <Route path="/calls" element={<CallAuditDashboard />} />
                              <Route path="/habits" element={<HabitFactory />} />
                              <Route path="/users" element={<UserManagement />} />
                              <Route path="/insights" element={<AdminInsightsHub />} />
                              <Route
                                path="/analytics"
                                element={<AdminLegacyRedirect from="/admin/analytics" />}
                              />
                              <Route
                                path="/executive"
                                element={<AdminLegacyRedirect from="/admin/executive" />}
                              />
                              <Route path="/companies" element={<CompanyManagement />} />
                              <Route path="/toolbox" element={<AdminToolboxHub />} />
                              <Route
                                path="/toolbox-waiting-confirmation"
                                element={<AdminLegacyRedirect from="/admin/toolbox-waiting-confirmation" />}
                              />
                              <Route
                                path="/program-builder"
                                element={<AdminLegacyRedirect from="/admin/program-builder" />}
                              />
                              <Route path="/pulse" element={<AdminPulseHub />} />
                              <Route path="/places" element={<AdminPlacesHub />} />
                              <Route
                                path="/place-tags"
                                element={<AdminLegacyRedirect from="/admin/place-tags" />}
                              />
                              <Route
                                path="/user-places"
                                element={<AdminLegacyRedirect from="/admin/user-places" />}
                              />
                              <Route path="/video-library" element={<VideoLibraryAdmin />} />
                              <Route path="/meditation" element={<MeditationLibraryAdmin />} />
                              <Route path="/decisions" element={<AdminDecisions />} />
                              <Route path="/messages" element={<AdminMessages />} />
                              <Route path="/email-alerts" element={<AdminEmailAlerts />} />
                              <Route path="/elevenlabs-knowledge" element={<AdminElevenLabsKnowledge />} />
                              <Route path="/scoreboard" element={<ScoreboardConfig />} />
                              <Route path="/notification-registry" element={<AdminNotificationRegistry />} />
                              <Route path="/assessments" element={<AdminAssessments />} />
                              <Route path="/alerts" element={<AdminAlertsPanel />} />
                              <Route path="/export" element={<AdminExport />} />
                              <Route path="/md-pdf/render" element={<AdminMarkdownPdfRender />} />
                              <Route path="/md-pdf" element={<AdminMarkdownPdf />} />
              <Route path="/deep-dive" element={<AdminDeepDiveHub />} />
              <Route path="/tao-portrait" element={<AdminTaoPortraitHub />} />
                              <Route
                                path="/deep-dive-sample"
                                element={<AdminLegacyRedirect from="/admin/deep-dive-sample" />}
                              />
                              <Route
                                path="/deep-dive-v2"
                                element={<AdminLegacyRedirect from="/admin/deep-dive-v2" />}
                              />
                              <Route path="/cartography" element={<CartographyManagement />} />
                              <Route
                                path="/newsletter"
                                element={<Navigate to="/admin" replace />}
                              />
                              <Route path="/guest-preview" element={<AdminGuestPreview />} />
                              <Route path="/mobile-releases" element={<MobileReleases />} />
                              <Route path="/affiliates" element={<AffiliateManagement />} />
                            </Routes>
                          </Suspense>
                          </CompanyAdminPathGuard>
                        </AdminLayout>
                      </AdminRoute>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/start"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <ExecutiveOnboardingPage />
                    </Suspense>
                  }
                />
                <Route
                  path="/onboarding"
                  element={
                    <VisitorRoute>
                      <AndroidStartGate>
                        <Suspense fallback={<PageLoader />}>
                          <GuardianOnboardingPage />
                        </Suspense>
                      </AndroidStartGate>
                    </VisitorRoute>
                  }
                />

                <Route
                  path="/welcome"
                  element={
                    <ProtectedRoute>
                      <RequireQuizOnboarding>
                        <Suspense fallback={<PageLoader />}>
                          <Welcome />
                        </Suspense>
                      </RequireQuizOnboarding>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/welcome/voice-agent"
                  element={
                    <ProtectedRoute>
                      <RequireQuizOnboarding>
                        <Suspense fallback={<PageLoader />}>
                          <WelcomeVoiceAgent />
                        </Suspense>
                      </RequireQuizOnboarding>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/meditation/:trackId"
                  element={
                    <ProtectedRoute>
                      <RequireQuizOnboarding>
                        <RequireSubscription>
                          <Suspense fallback={<PageLoader />}>
                            <MeditationSessionPage />
                          </Suspense>
                        </RequireSubscription>
                      </RequireQuizOnboarding>
                    </ProtectedRoute>
                  }
                />
                <Route path="/" element={<HomeRoute />} />

                <Route
                  path="/*"
                  element={
                    <PublicUnknownPathGuard>
                    <ProtectedRoute>
                      <RequireQuizOnboarding>
                      <RequireSubscription>
                      <AppLayout>
                        <AppRouteErrorBoundary label="member-app">
                        <Suspense fallback={<PageLoader />}>
                          <Routes>
                            <Route path="/capture" element={<CaptureHub />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/persona" element={<Persona />} />
                            <Route path="/persona/portraits" element={<PersonaPortraits />} />
                            <Route path="/mood" element={<MoodTracker />} />
                            <Route path="/decisions" element={<DecisionLog />} />
                            <Route path="/habits" element={<HabitTracker />} />
                            <Route path="/journal" element={<Journal />} />
                            <Route path="/toolbox" element={<Toolbox />} />
                            <Route path="/pratiques" element={<PracticesHub />} />
                            <Route
                              path="/pratiques/dien-chan/*"
                              element={
                                isMemberFeatureVisible("dien_chan") ? (
                                  <DienChanMap variant="user" />
                                ) : (
                                  <Navigate to="/pratiques" replace />
                                )
                              }
                            />
                            <Route path="/pulse" element={<PulsePage />} />
                            <Route
                              path="/bibliotheque"
                              element={
                                isMemberFeatureVisible("bibliotheque") ? (
                                  <Bibliotheque />
                                ) : (
                                  <Navigate to="/pratiques" replace />
                                )
                              }
                            />
                            <Route path="/meditation" element={<MeditationLibraryPage />} />
                            <Route path="/people" element={<PeopleBoard />} />
                            <Route path="/analytics" element={<Analytics />} />
                            <Route path="/profile" element={<Profile />} />
                            <Route path="/settings" element={<Settings />} />
                            <Route path="/messages" element={<Messages />} />
                            <Route path="/install" element={<InstallApp />} />
                            <Route path="/ambassadeur" element={<Ambassador />} />
                            <Route path="/calendar" element={<CalendarView />} />
                            <Route path="/onboarding/assessment" element={<AssessmentFlow />} />
                            <Route path="/onboarding/results" element={<AssessmentResults />} />
                            <Route path="/assessment/maisons" element={<Houses72Flow />} />
            <Route path="/deep-dive" element={<DeepDiveUserReport />} />
            <Route path="/deep-dive/scores" element={<DeepDiveScores />} />
            <Route path="/cartographie/:pole/:mode" element={<ArchetypeCartographyReport />} />
                            <Route path="/cartographie/:pole" element={<ArchetypeCartographyReport />} />
                            <Route path="*" element={<NotFound />} />
                          </Routes>
                        </Suspense>
                        </AppRouteErrorBoundary>
                      </AppLayout>
                      </RequireSubscription>
                      </RequireQuizOnboarding>
                    </ProtectedRoute>
                    </PublicUnknownPathGuard>
                  }
                />
              </Routes>
            </Suspense>
            <AppUpdatePrompt />
            </AuthBootGate>
            </GuardianProvider>
          </AuthProvider>
        </LanguageProvider>
      </AppRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

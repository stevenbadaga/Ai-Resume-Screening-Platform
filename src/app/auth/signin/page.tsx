'use client';

import { Suspense, useEffect, useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { SupportedLanguage } from '@/lib/i18n/translations';

const SIGN_IN_COPY: Record<SupportedLanguage, {
  title: string;
  subtitle: string;
  email: string;
  password: string;
  secureAccess: string;
  signIn: string;
  authenticating: string;
  invalidCredentials: string;
  showPassword: string;
  hidePassword: string;
  noAccount: string;
  createAccount: string;
  applicantTab: string;
  staffTab: string;
  applicantBadge: string;
  staffBadge: string;
  applicantTitle: string;
  staffTitle: string;
  applicantSub: string;
  staffSub: string;
  applicantPlaceholder: string;
  staffPlaceholder: string;
  noStaffAccount: string;
  createStaffAccount: string;
  applicantOverlayTitle: string;
  applicantOverlaySub: string;
  applicantOverlayBtn: string;
  staffOverlayTitle: string;
  staffOverlaySub: string;
  staffOverlayBtn: string;
  emailNotVerified: string;
  emailNotVerifiedHint: string;
  resendVerification: string;
  resendSent: string;
  resending: string;
  emailInvalidPrompt: string;
  codeTitle: string;
  codeSentTo: string;
  codeLabel: string;
  codePlaceholder: string;
  verify: string;
  verifying: string;
  codeInvalid: string;
  codeHint: string;
  resendCode: string;
  codeResent: string;
  codeLimitReached: string;
  resendLimitReached: string;
  backToCredentials: string;
  codeDeliveryFailed: string;
  tooManyAttempts: string;
  codeCooldownWait: string;
  codeSentToTOTP: string;
  totpHint: string;
  activate: string;
  activationSuccess: string;
  registeredEmailFailed: string;
  registeredSuccess: string;
  forgotPassword: string;
  loadingText: string;
  rememberMe: string;
}> = {
  en: {
    title: 'Sign In to RecruitAI',
    subtitle: 'Human-centered recruitment platform.',
    email: 'Email Address',
    password: 'Password',
    secureAccess: 'Secure workspace access',
    signIn: 'Sign In →',
    authenticating: 'Authenticating...',
    invalidCredentials: 'Invalid email or password credentials.',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    noAccount: "Don't have an applicant account?",
    createAccount: 'Create Applicant Account →',
    applicantTab: 'Candidate Portal',
    staffTab: 'Company & Staff',
    applicantBadge: 'Candidate Workspace',
    staffBadge: 'Company Staff Workspace',
    applicantTitle: 'Candidate Sign In',
    staffTitle: 'Staff Workspace Sign In',
    applicantSub: 'Sign in to track applications, CV status, and interview invites.',
    staffSub: 'Sign in to access resume screening, rubrics, and team analytics.',
    applicantPlaceholder: 'candidate@example.com',
    staffPlaceholder: 'recruiter@company.com',
    noStaffAccount: 'Registering a company or joining a team?',
    createStaffAccount: 'Create Staff Account →',
    applicantOverlayTitle: 'Hiring Team or Staff?',
    applicantOverlaySub: 'Access candidate pipelines, structured rubrics, and team scorecards.',
    applicantOverlayBtn: 'Switch to Staff Portal →',
    staffOverlayTitle: 'Applying for a Job?',
    staffOverlaySub: 'Submit your CV, track screening progress, and view interview invites.',
    staffOverlayBtn: 'Switch to Candidate Portal →',
    emailNotVerified: 'Please verify your email address before signing in.',
    emailNotVerifiedHint: 'Enter the 6-digit code sent to your email to activate your account.',
    resendVerification: 'Resend verification code',
    resendSent: 'Verification code sent. Check your inbox.',
    resending: 'Sending...',
    emailInvalidPrompt: "Please check your email address for typos and try again.",
    codeTitle: 'Two-Step Verification',
    codeSentTo: 'We emailed a 6-digit code to',
    codeLabel: 'Verification Code',
    codePlaceholder: '000000',
    verify: 'Verify & Sign In →',
    verifying: 'Verifying...',
    codeInvalid: 'Invalid or expired code. Please try again.',
    codeHint: 'Code expires in 10 minutes. Check your spam folder if not received.',
    resendCode: 'Resend code',
    codeResent: 'New code sent. Check your inbox.',
    codeLimitReached: 'Verification code limit reached. Please wait before requesting another.',
    resendLimitReached: 'Code limit reached (2/2 sent)',
    backToCredentials: '← Use a different account',
    codeDeliveryFailed: 'Email could not be sent right now. Please try again shortly.',
    tooManyAttempts: 'Too many attempts. Please try again later.',
    codeCooldownWait: 'Code just sent — finishing sign-in…',
    codeSentToTOTP: 'Enter the 6-digit code from your authenticator app for',
    totpHint: 'Enter the 6-digit code currently shown in your authenticator app.',
    activate: 'Activate →',
    activationSuccess: 'Email verified! Continuing to sign-in…',
    registeredEmailFailed: 'Account created, but the verification email could not be sent.',
    registeredSuccess: 'Account created. Sign in to be asked for the verification code we emailed you.',
    forgotPassword: 'Forgot your password?',
    loadingText: 'Loading…',
    rememberMe: 'Remember my email',
  },
  fr: {
    title: 'Se connecter à RecruitAI',
    subtitle: 'Recrutement intelligent centré sur l’humain.',
    email: 'Adresse e-mail',
    password: 'Mot de passe',
    secureAccess: 'Accès sécurisé à l’espace de travail',
    signIn: 'Se connecter →',
    authenticating: 'Authentification...',
    invalidCredentials: 'Adresse e-mail ou mot de passe incorrect.',
    showPassword: 'Afficher le mot de passe',
    hidePassword: 'Masquer le mot de passe',
    noAccount: "Vous n'avez pas de compte candidat ?",
    createAccount: 'Créer un compte candidat →',
    applicantTab: 'Portail Candidat',
    staffTab: 'Entreprise & Équipe',
    applicantBadge: 'Espace Candidat',
    staffBadge: 'Espace Entreprise & Équipe',
    applicantTitle: 'Connexion Candidat',
    staffTitle: 'Connexion Espace Entreprise',
    applicantSub: 'Suivez vos candidatures, vos CV et vos invitations d’entretien.',
    staffSub: 'Accédez au criblage de CV, aux grilles et aux métriques d’équipe.',
    applicantPlaceholder: 'candidat@exemple.com',
    staffPlaceholder: 'recruteur@entreprise.com',
    noStaffAccount: 'Vous enregistrez une entreprise ou rejoignez une équipe ?',
    createStaffAccount: 'Créer un compte entreprise →',
    applicantOverlayTitle: 'Entreprise ou Recruteur ?',
    applicantOverlaySub: 'Gérez vos pipelines de candidats et vos grilles de notation.',
    applicantOverlayBtn: 'Passer à l’espace entreprise →',
    staffOverlayTitle: 'Vous postulez ?',
    staffOverlaySub: 'Suivez vos candidatures et consultez vos invitations d’entretien.',
    staffOverlayBtn: 'Passer au portail candidat →',
    emailNotVerified: 'Veuillez vérifier votre adresse e-mail avant de vous connecter.',
    emailNotVerifiedHint: "Saisissez le code à 6 chiffres envoyé pour activer votre compte.",
    resendVerification: "Renvoyer le code de vérification",
    resendSent: "Code de vérification envoyé. Consultez votre boîte de réception.",
    resending: 'Envoi...',
    emailInvalidPrompt: "Vérifiez votre adresse e-mail puis réessayez.",
    codeTitle: 'Vérification en deux étapes',
    codeSentTo: 'Nous avons envoyé un code à 6 chiffres à',
    codeLabel: 'Code de vérification',
    codePlaceholder: '000000',
    verify: 'Vérifier et se connecter →',
    verifying: 'Vérification...',
    codeInvalid: 'Code invalide ou expiré. Veuillez réessayer.',
    codeHint: 'Le code expire dans 10 minutes. Vérifiez vos spams si besoin.',
    resendCode: 'Renvoyer le code',
    codeResent: 'Nouveau code envoyé. Consultez votre boîte.',
    codeLimitReached: 'Limite de codes atteinte. Veuillez patienter avant de réessayer.',
    resendLimitReached: 'Limite atteinte (2/2 envoyés)',
    backToCredentials: '← Utiliser un autre compte',
    codeDeliveryFailed: 'L’e-mail n’a pas pu être envoyé. Réessayez sous peu.',
    tooManyAttempts: 'Trop de tentatives. Veuillez réessayer plus tard.',
    codeCooldownWait: 'Code envoyé — finalisation de la connexion…',
    codeSentToTOTP: 'Entrez le code à 6 chiffres de votre application pour',
    totpHint: 'Entrez le code affiché dans votre application authentificatrice.',
    activate: 'Activer →',
    activationSuccess: 'E-mail vérifié ! Continuation de la connexion…',
    registeredEmailFailed: 'Compte créé, mais l’e-mail n’a pas pu être délivré.',
    registeredSuccess: 'Compte créé ! Connectez-vous avec votre e-mail et mot de passe.',
    forgotPassword: 'Mot de passe oublié ?',
    loadingText: 'Chargement…',
    rememberMe: 'Mémoriser mon e-mail',
  },
  es: {
    title: 'Iniciar sesión en RecruitAI',
    subtitle: 'Plataforma moderna de selección de talento y gestión de postulaciones.',
    email: 'Dirección de correo',
    password: 'Contraseña',
    secureAccess: 'Acceso seguro al espacio de trabajo',
    signIn: 'Iniciar sesión →',
    authenticating: 'Autenticando...',
    invalidCredentials: 'El correo o la contraseña no son válidos.',
    showPassword: 'Mostrar contraseña',
    hidePassword: 'Ocultar contraseña',
    noAccount: '¿No tienes una cuenta de candidato?',
    createAccount: 'Crear cuenta de candidato →',
    applicantTab: 'Portal de Candidato',
    staffTab: 'Empresa y Personal',
    applicantBadge: 'Espacio del Candidato',
    staffBadge: 'Espacio de Empresa y Equipo',
    applicantTitle: 'Iniciar Sesión Candidato',
    staffTitle: 'Iniciar Sesión Empresa',
    applicantSub: 'Inicia sesión para revisar tus solicitudes, estado de CV y entrevistas.',
    staffSub: 'Inicia sesión para acceder al cribado de CVs, rúbricas y métricas de equipo.',
    applicantPlaceholder: 'candidato@ejemplo.com',
    staffPlaceholder: 'reclutador@empresa.com',
    noStaffAccount: '¿Registras una empresa o te unes a un equipo?',
    createStaffAccount: 'Crear cuenta de personal →',
    applicantOverlayTitle: '¿Empresa o Equipo?',
    applicantOverlaySub: 'Gestiona candidatos, evalúa con rúbricas y colabora en equipo.',
    applicantOverlayBtn: 'Ir al portal de empresa →',
    staffOverlayTitle: '¿Buscas empleo?',
    staffOverlaySub: 'Sigue tus postulaciones, entrevistas y estado de tu CV.',
    staffOverlayBtn: 'Ir al portal de candidatos →',
    emailNotVerified: 'Verifique su dirección de correo antes de iniciar sesión.',
    emailNotVerifiedHint: 'Ingrese el código de 6 dígitos enviado para activar su cuenta.',
    resendVerification: 'Reenviar código de verificación',
    resendSent: 'Código enviado. Revise su bandeja de entrada.',
    resending: 'Enviando...',
    emailInvalidPrompt: 'Revise su dirección de correo e inténtelo de nuevo.',
    codeTitle: 'Verificación en dos pasos',
    codeSentTo: 'Enviamos un código de 6 dígitos a',
    codeLabel: 'Código de verificación',
    codePlaceholder: '000000',
    verify: 'Verificar e iniciar sesión →',
    verifying: 'Verificando...',
    codeInvalid: 'Código inválido o caducado. Inténtelo de nuevo.',
    codeHint: 'El código caduca en 10 minutos. Revise spam si no aparece.',
    resendCode: 'Reenviar código',
    codeResent: 'Nuevo código enviado. Revise su bandeja.',
    codeLimitReached: 'Límite de códigos alcanzado. Espere antes de solicitar otro.',
    resendLimitReached: 'Límite alcanzado (2/2 enviados)',
    backToCredentials: '← Usar otra cuenta',
    codeDeliveryFailed: 'No se pudo enviar el correo ahora. Inténtelo en breve.',
    tooManyAttempts: 'Demasiados intentos. Inténtelo más tarde.',
    codeCooldownWait: 'Código enviado — completando inicio de sesión…',
    codeSentToTOTP: 'Ingresa el código de 6 dígitos de tu app para',
    totpHint: 'Ingresa el código de 6 dígitos de tu app de autenticación.',
    activate: 'Activar →',
    activationSuccess: '¡Correo verificado! Continuando con el inicio de sesión…',
    registeredEmailFailed: 'Cuenta creada, pero no se pudo enviar el correo de verificación.',
    registeredSuccess: 'Cuenta creada. Inicie sesión para verificar su código.',
    forgotPassword: '¿Olvidó su contraseña?',
    loadingText: 'Cargando…',
    rememberMe: 'Recordar mi correo',
  },
  de: {
    title: 'Bei RecruitAI anmelden',
    subtitle: 'Moderne Talentakquise und Bewerbermanagement-Plattform.',
    email: 'E-Mail-Adresse',
    password: 'Passwort',
    secureAccess: 'Sicherer Zugriff auf den Arbeitsbereich',
    signIn: 'Anmelden →',
    authenticating: 'Authentifizierung...',
    invalidCredentials: 'Ungültige E-Mail-Adresse oder ungültiges Passwort.',
    showPassword: 'Passwort anzeigen',
    hidePassword: 'Passwort ausblenden',
    noAccount: 'Noch kein Bewerberkonto?',
    createAccount: 'Bewerberkonto erstellen →',
    applicantTab: 'Bewerberportal',
    staffTab: 'Unternehmen & Team',
    applicantBadge: 'Bewerber-Arbeitsbereich',
    staffBadge: 'Unternehmens-Arbeitsbereich',
    applicantTitle: 'Bewerber-Anmeldung',
    staffTitle: 'Mitarbeiter-Anmeldung',
    applicantSub: 'Melden Sie sich an, um Bewerbungen und Einladungen einzusehen.',
    staffSub: 'Melden Sie sich an, um Lebensläufe, Rubriken und Analysen zu verwalten.',
    applicantPlaceholder: 'bewerber@beispiel.de',
    staffPlaceholder: 'recruiter@unternehmen.de',
    noStaffAccount: 'Unternehmen registrieren oder Team beitreten?',
    createStaffAccount: 'Mitarbeiterkonto erstellen →',
    applicantOverlayTitle: 'Unternehmen & Team?',
    applicantOverlaySub: 'Kandidaten verwalten und strukturierte Bewertungen durchführen.',
    applicantOverlayBtn: 'Zum Unternehmensportal →',
    staffOverlayTitle: 'Bewerben Sie sich?',
    staffOverlaySub: 'Bewerbungen, Interviews und Lebenslauf-Status einsehen.',
    staffOverlayBtn: 'Zum Bewerberportal →',
    emailNotVerified: 'Bitte bestätigen Sie Ihre E-Mail-Adresse vor der Anmeldung.',
    emailNotVerifiedHint: 'Geben Sie den gesendeten 6-stelligen Code ein.',
    resendVerification: 'Bestätigungscode erneut senden',
    resendSent: 'Code gesendet. Prüfen Sie Ihren Posteingang.',
    resending: 'Wird gesendet...',
    emailInvalidPrompt: 'Bitte E-Mail-Adresse auf Tippfehler prüfen und erneut versuchen.',
    codeTitle: 'Zwei-Schritte-Verifizierung',
    codeSentTo: 'Wir haben einen 6-stelligen Code gesendet an',
    codeLabel: 'Bestätigungscode',
    codePlaceholder: '000000',
    verify: 'Verifizieren und anmelden →',
    verifying: 'Wird verifiziert...',
    codeInvalid: 'Ungültiger oder abgelaufener Code. Bitte erneut versuchen.',
    codeHint: 'Code läuft in 10 Minuten ab. Prüfen Sie Ihren Spam-Ordner.',
    resendCode: 'Code erneut senden',
    codeResent: 'Neuer Code gesendet. Überprüfen Sie Ihren Posteingang.',
    codeLimitReached: 'Codelimit erreicht. Bitte kurz warten vor neuem Versuch.',
    resendLimitReached: 'Codelimit erreicht (2/2 gesendet)',
    backToCredentials: '← Anderes Konto verwenden',
    codeDeliveryFailed: 'Die E-Mail konnte gerade nicht gesendet werden.',
    tooManyAttempts: 'Zu viele Versuche. Bitte später erneut versuchen.',
    codeCooldownWait: 'Code gesendet — Anmeldung wird abgeschlossen…',
    codeSentToTOTP: 'Geben Sie den 6-stelligen Code aus Ihrer Authenticator-App für ein',
    totpHint: '6-stelligen Code aus Ihrer Authenticator-App eingeben.',
    activate: 'Aktivieren →',
    activationSuccess: 'E-Mail bestätigt! Anmeldung wird fortgesetzt…',
    registeredEmailFailed: 'Konto erstellt, aber Bestätigungs-E-Mail konnte nicht gesendet werden.',
    registeredSuccess: 'Konto erstellt! Bitte anmelden, um Code einzugeben.',
    forgotPassword: 'Passwort vergessen?',
    loadingText: 'Wird geladen…',
    rememberMe: 'E-Mail merken',
  },
  rw: {
    title: 'Injira muri RecruitAI',
    subtitle: 'Urubuga rugezweho rwo gushaka no gukurikirana abakozi.',
    email: 'Aderesi ya imeyili',
    password: 'Ijambo ry’ibanga',
    secureAccess: 'Kwinjira mu mwanya w’akazi mu buryo bwizewe',
    signIn: 'Injira →',
    authenticating: 'Birimo kugenzurwa...',
    invalidCredentials: 'Imeyili/ijambo ry’ibanga si byo.',
    showPassword: 'Erekana ijambo ry’ibanga',
    hidePassword: 'Hisha ijambo ry’ibanga',
    noAccount: 'Nta konti y’usaba akazi ufite?',
    createAccount: 'Fungura konti y’usaba akazi →',
    applicantTab: 'Umwanya w’Usaba Akazi',
    staffTab: 'Ikigo n’Abakozi',
    applicantBadge: 'Umwanya w’Usaba Akazi',
    staffBadge: 'Umwanya w’Ikigo n’Abakozi',
    applicantTitle: 'Kwinjira kw’Usaba Akazi',
    staffTitle: 'Kwinjira kw’Ikigo n’Abakozi',
    applicantSub: 'Injira kugira ngo ukurikirane ubusabe n’ibazwa ryawe.',
    staffSub: 'Injira kugira ngo ugenzure CV, amanota, n’ikipe.',
    applicantPlaceholder: 'usaba@urugero.rw',
    staffPlaceholder: 'umukozi@ikigo.rw',
    noStaffAccount: 'Ukeneye kwandikisha ikigo cyangwa kwinjira mu ikipe?',
    createStaffAccount: 'Fungura konti y’ikigo →',
    applicantOverlayTitle: 'Ikigo n’Abakozi?',
    applicantOverlaySub: 'Genzura ubusabe bw’abakandida n’isuzuma ry’ikipe.',
    applicantOverlayBtn: 'Jya ku mwanya w’ikigo →',
    staffOverlayTitle: 'Urasaba akazi?',
    staffOverlaySub: 'Kurikirana ubusabe bwawe, ibazwa, n’imiterere ya CV.',
    staffOverlayBtn: 'Jya ku rubuga rw’abasaba →',
    emailNotVerified: 'Banza wemeze aderesi ya imeyili mbere yo kwinjira.',
    emailNotVerifiedHint: 'Andika kode y’imibare 6 yoherejwe kuri imeyili yawe.',
    resendVerification: 'Ongera uwohereze kode yo kwemeza',
    resendSent: 'Kode yo kwemeza yoherejwe. Reba imeyili yawe.',
    resending: 'Birimo koherezwa...',
    emailInvalidPrompt: 'Isuzume neza imeyili yawe hanyuma wongere ugerageze.',
    codeTitle: 'Kwemeza mu matambwe abiri',
    codeSentTo: 'Twohereje kode nshya ibara 6 kuri',
    codeLabel: 'Kode yo kwemeza',
    codePlaceholder: '000000',
    verify: 'Emeza & winjire →',
    verifying: 'Birimo kwemezwa...',
    codeInvalid: 'Kode itemeuye cyangwa yarengeje igihe. Ongera ugerageze.',
    codeHint: 'Kode irengera umunota 10. Reba n’ububiko bwa spam.',
    resendCode: 'Ongera uwohereze kode',
    codeResent: 'Kode nshya yoherejwe. Reba ubutumwa bwawe.',
    codeLimitReached: 'Umubare ntarengwa wagezweho. Tegereza mbere yo kongera gusaba.',
    resendLimitReached: 'Kode ntarengwa (2/2 zoherejwe)',
    backToCredentials: '← Koresha indi konti',
    codeDeliveryFailed: 'Imeyili ntishobora koherezwa ubu. Ongera ugerageze.',
    tooManyAttempts: 'Igerageza ryarenze urugero. Ongera ugerageze nyuma.',
    codeCooldownWait: 'Kode yoherejwe — birimo gusoza kwinjira…',
    codeSentToTOTP: 'Andika kode y’imibare 6 ya porogaramu yawe kuri',
    totpHint: 'Andika kode y’imibare 6 iboneka muri porogaramu yawe yo kwemeza.',
    activate: 'Emeza konti →',
    activationSuccess: 'Imeyili yemejwe! Birimo gukomeza kwinjira…',
    registeredEmailFailed: 'Konti yafunguwe, ariko imeyili yo kwemeza ntiyashoboye koherezwa.',
    registeredSuccess: 'Konti yafunguwe! Injira wemeze kode yawe.',
    forgotPassword: 'Wibagiwe ijambo ry’ibanga?',
    loadingText: 'Birimo gupakura…',
    rememberMe: 'Wibuke imeyili yanjye',
  },
};

function SignInForm() {
  const { language, t: tRaw } = useLanguage();
  const t = typeof tRaw === 'function' ? tRaw : ((k: string) => k);
  const copy = SIGN_IN_COPY[language] || SIGN_IN_COPY.en;
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialPortal =
    searchParams.get('portal') === 'staff' ||
      searchParams.get('accountType') === 'worker' ||
      searchParams.get('type') === 'worker'
      ? 'staff'
      : 'applicant';

  const [portalType, setPortalType] = useState<'applicant' | 'staff'>(initialPortal);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberEmail, setRememberEmail] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailNotVerified, setEmailNotVerified] = useState(false);
  const [resendState, setResendState] = useState<'idle' | 'sending' | 'sent' | 'delivery-failed'>('idle');

  // Hydrate remembered email on mount
  useEffect(() => {
    try {
      const savedEmail = localStorage.getItem('recruitai_remember_email');
      if (savedEmail) {
        setEmail(savedEmail);
        setRememberEmail(true);
      }
    } catch {
      // storage unavailable in some private browsing modes
    }
  }, []);

  // Two-step sign-in state: step 'credentials' → 'code' (emailed) or 'totp' (TOTP).
  const [step, setStep] = useState<'credentials' | 'code' | 'totp'>('credentials');
  const [code, setCode] = useState('');
  const [codeStatus, setCodeStatus] = useState<'idle' | 'verifying' | 'resent' | 'delivery-failed'>('idle');
  const [sessionCodesSent, setSessionCodesSent] = useState(0);

  // Signup activation (unverified account): the emailed activation code can
  // be typed straight into the banner — on success the flow continues into
  // the two-step sign-in automatically.
  const [activationCode, setActivationCode] = useState('');
  const [activationState, setActivationState] = useState<'idle' | 'activating' | 'done'>('idle');

  // Invalid-email prompt: raised by client-side format validation and by a
  // 400 from the resend endpoint (syntactically invalid address).
  const [emailFormatError, setEmailFormatError] = useState(false);
  // Resend-cooldown countdown (server-enforced); 0 = no active cooldown.
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  const EMAIL_FORMAT_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // One-second self-chaining countdown while a resend cooldown is active.
  useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const timer = setTimeout(() => setCooldownSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldownSeconds]);

  // Signup now requires email verification (spec §6.1) — a redirect from the
  // signup page shows a heads-up instead of a bare sign-in form.
  const justRegistered = searchParams.get('registered') === '1';
  const emailDeliveryFailed = searchParams.get('emailDelivery') === 'failed';

  const handleResend = async () => {
    if (!email || resendState === 'sending') return;
    setEmailFormatError(false);
    if (!EMAIL_FORMAT_RE.test(email.trim()) || email.length > 320) {
      setEmailFormatError(true);
      return;
    }
    setResendState('sending');
    try {
      const res = await fetch('/api/auth/resend-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 400) {
        setEmailFormatError(true);
        setResendState('idle');
        return;
      }
      if (typeof data?.cooldownSeconds === 'number' && data.cooldownSeconds > 0) {
        setCooldownSeconds(data.cooldownSeconds);
        setResendState('idle');
        return;
      }
      if (data?.delivered === false) {
        setResendState('delivery-failed');
        return;
      }
      setResendState('sent');
    } catch {
      setResendState('idle');
    }
  };

  const runChallenge = async (isRetry = false): Promise<void> => {
    setLoading(true);
    setError('');
    setEmailNotVerified(false);
    setResendState('idle');

    try {
      const res = await fetch('/api/auth/login/challenge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        if (data.next === 'totp') {
          setStep('totp');
        } else {
          setStep('code');
          setSessionCodesSent(typeof data.sessionCodesSent === 'number' ? data.sessionCodesSent : 1);
        }
        setCodeStatus('idle');
      } else if (data.error === 'EMAIL_NOT_VERIFIED') {
        setEmailNotVerified(true);
      } else if (res.status === 429) {
        if (data.sessionLimitReached || data.error === 'SESSION_LIMIT_EXCEEDED') {
          setError(copy.codeLimitReached);
          setSessionCodesSent(2);
          if (typeof data?.retryAfterSeconds === 'number') {
            setCooldownSeconds(data.retryAfterSeconds);
          }
          return;
        }
        if (
          !isRetry &&
          typeof data?.retryAfterSeconds === 'number' &&
          data.retryAfterSeconds > 0 &&
          data.retryAfterSeconds <= 70
        ) {
          setError(copy.codeCooldownWait);
          await new Promise((resolve) => setTimeout(resolve, Math.min(data.retryAfterSeconds, 60) * 1000));
          return runChallenge(true);
        }
        setError(copy.tooManyAttempts);
      } else if (res.status === 503) {
        setStep('code');
        setCodeStatus('delivery-failed');
      } else {
        setError(copy.invalidCredentials);
      }
    } catch {
      setError(copy.invalidCredentials);
    } finally {
      setLoading(false);
    }
  };

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (rememberEmail && email.trim()) {
        localStorage.setItem('recruitai_remember_email', email.trim());
      } else {
        localStorage.removeItem('recruitai_remember_email');
      }
    } catch {
      // storage unavailable
    }
    await runChallenge();
  };

  const handleActivate = async () => {
    if (activationState === 'activating' || activationCode.length !== 6) return;
    setActivationState('activating');
    setError('');
    try {
      const res = await fetch('/api/auth/verify-email-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: activationCode }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setActivationState('done');
        setEmailNotVerified(false);
        await runChallenge();
      } else if (res.status === 429) {
        setError(copy.tooManyAttempts);
        setActivationState('idle');
      } else {
        setError(copy.codeInvalid);
        setActivationState('idle');
      }
    } catch {
      setError(copy.codeInvalid);
      setActivationState('idle');
    }
  };

  const handleCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (codeStatus === 'verifying') return;
    setError('');
    setCodeStatus('verifying');

    try {
      const res = await fetch('/api/auth/login/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code, factor: step === 'totp' ? 'totp' : 'code' }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.verified && data.mfaTicket) {
        const result = await signIn('credentials', {
          redirect: false,
          email,
          password,
          mfaTicket: data.mfaTicket,
        });
        if (result?.error) {
          setError(copy.invalidCredentials);
          setStep('credentials');
        } else {
          const requestedDestination = searchParams.get('callbackUrl');
          const destination = requestedDestination?.startsWith('/') && !requestedDestination.startsWith('//')
            ? requestedDestination
            : '/dashboard';
          router.push(destination);
          router.refresh();
        }
      } else if (res.status === 429) {
        setError(copy.tooManyAttempts);
      } else {
        setError(copy.codeInvalid);
      }
    } catch {
      setError(copy.codeInvalid);
    } finally {
      setCodeStatus('idle');
    }
  };

  const handleResendCode = async () => {
    if (step === 'totp') return;
    if (!email || !password || codeStatus === 'verifying' || cooldownSeconds > 0) return;
    if (sessionCodesSent >= 2) {
      setError(copy.codeLimitReached);
      return;
    }
    setError('');
    try {
      const res = await fetch('/api/auth/login/challenge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 429) {
        if (data.sessionLimitReached || data.error === 'SESSION_LIMIT_EXCEEDED') {
          setError(copy.codeLimitReached);
          setSessionCodesSent(2);
          if (typeof data?.retryAfterSeconds === 'number') {
            setCooldownSeconds(data.retryAfterSeconds);
          }
          return;
        }
        if (typeof data?.retryAfterSeconds === 'number') {
          setCooldownSeconds(data.retryAfterSeconds);
          setCodeStatus('resent');
        }
      } else if (res.ok && res.status !== 503) {
        setCodeStatus('resent');
        const nextCount = typeof data?.sessionCodesSent === 'number' ? data.sessionCodesSent : sessionCodesSent + 1;
        setSessionCodesSent(nextCount);
      } else {
        setCodeStatus('delivery-failed');
      }
    } catch {
      setCodeStatus('delivery-failed');
    }
  };

  // Reusable credential form markup
  const renderCredentialsForm = (portal: 'applicant' | 'staff') => (
    <form onSubmit={handleCredentialsSubmit} className="space-y-4 text-xs">
      <div>
        <label htmlFor={`signin-email-${portal}`} className="block text-slate-700 dark:text-slate-300 font-semibold mb-1.5 text-xs">
          {copy.email}
        </label>
        <div className="relative">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
            </svg>
          </div>
          <input
            type="email"
            id={`signin-email-${portal}`}
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailFormatError) setEmailFormatError(false);
            }}
            placeholder={portal === 'applicant' ? copy.applicantPlaceholder : copy.staffPlaceholder}
            aria-invalid={emailFormatError || undefined}
            aria-describedby={emailFormatError ? `signin-email-format-error-${portal}` : undefined}
            className={`w-full rounded-xl pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-[#0D1017] border text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all focus:ring-[#006699]/25 focus:border-[#006699] ${emailFormatError ? '!border-rose-500 !ring-rose-500/20' : 'border-slate-200 dark:border-white/10'
              }`}
          />
        </div>
        {emailFormatError && (
          <p
            id={`signin-email-format-error-${portal}`}
            role="alert"
            className="mt-1 text-[11px] font-semibold text-rose-600 dark:text-rose-400 flex items-center gap-1"
          >
            <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>{copy.emailInvalidPrompt}</span>
          </p>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor={`signin-password-${portal}`} className="block text-slate-700 dark:text-slate-300 font-semibold text-xs">
            {copy.password}
          </label>
          <a
            href="/auth/forgot-password"
            className="text-[11px] hover:underline font-medium text-[#006699] dark:text-[#38BDF8]"
          >
            {copy.forgotPassword}
          </a>
        </div>
        <div className="relative">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <input
            type={showPassword ? 'text' : 'password'}
            id={`signin-password-${portal}`}
            name="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••••"
            className="w-full rounded-xl pl-10 pr-11 py-2.5 bg-slate-50 dark:bg-[#0D1017] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all focus:ring-[#006699]/25 focus:border-[#006699]"
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? copy.hidePassword : copy.showPassword}
            title={showPassword ? copy.hidePassword : copy.showPassword}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors focus:outline-none"
          >
            {showPassword ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs pt-0.5">
        <label className="flex items-center gap-2 cursor-pointer select-none text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-colors">
          <input
            type="checkbox"
            checked={rememberEmail}
            onChange={(e) => setRememberEmail(e.target.checked)}
            className="w-3.5 h-3.5 rounded border-slate-300 dark:border-white/20 text-[#006699] focus:ring-[#006699]/30 accent-[#006699]"
          />
          <span className="text-[11px] font-medium">{copy.rememberMe}</span>
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider text-white transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-2 bg-gradient-to-r from-[#006699] via-[#1D4ED8] to-[#7C3AED] hover:opacity-95 shadow-[#006699]/20 cursor-pointer"
      >
        {loading ? (
          <>
            <span className="w-3.5 h-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            <span>{copy.authenticating}</span>
          </>
        ) : (
          <span>{copy.signIn}</span>
        )}
      </button>
    </form>
  );

  // Reusable 2FA challenge markup
  const renderMfaForm = () => (
    <form onSubmit={handleCodeSubmit} className="space-y-3.5 text-xs">
      <div className="text-center pb-1">
        <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 bg-[#006699]/10 border border-[#006699]/20 text-[#006699] dark:text-[#38BDF8]">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h3 className="font-bold text-slate-900 dark:text-white text-sm">
          {step === 'totp' ? 'Authenticator Code' : copy.codeTitle}
        </h3>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
          {step === 'totp' ? copy.codeSentToTOTP : copy.codeSentTo}{' '}
          <strong className="text-slate-900 dark:text-slate-200">{email}</strong>
        </p>
      </div>

      <div>
        <label htmlFor="signin-code-input" className="block text-slate-700 dark:text-slate-300 font-semibold mb-1 text-center text-xs">
          {step === 'totp' ? 'Authenticator Code' : copy.codeLabel}
        </label>
        <input
          type="text"
          id="signin-code-input"
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus
          required
          maxLength={6}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
          placeholder={copy.codePlaceholder}
          className="w-full rounded-xl px-4 py-2.5 text-center text-2xl font-bold tracking-[0.5em] bg-slate-50 dark:bg-[#0D1017] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-all font-mono focus:ring-[#006699]/20 focus:border-[#006699]"
        />
        <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 text-center">
          {step === 'totp' ? copy.totpHint : copy.codeHint}
        </p>
      </div>

      {codeStatus === 'delivery-failed' && (
        <div role="alert" className="p-2.5 rounded-xl border text-xs font-semibold text-center flex items-center justify-center gap-1.5 border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
          <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>{copy.codeDeliveryFailed}</span>
        </div>
      )}
      {codeStatus === 'resent' && (
        <div role="status" className="p-2.5 rounded-xl border text-xs font-semibold text-center flex items-center justify-center gap-1.5 border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <svg className="w-4 h-4 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span>{copy.codeResent}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={codeStatus === 'verifying' || code.length !== 6}
        className="w-full py-2.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider text-white transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 bg-gradient-to-r from-[#006699] via-[#1D4ED8] to-[#7C3AED] hover:opacity-95 shadow-[#006699]/20"
      >
        {codeStatus === 'verifying' ? (
          <>
            <span className="w-3.5 h-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            <span>{copy.verifying}</span>
          </>
        ) : (
          <span>{copy.verify}</span>
        )}
      </button>

      <div className="flex items-center justify-between text-[11px] pt-1">
        <button
          type="button"
          onClick={() => {
            setStep('credentials');
            setCode('');
            setError('');
          }}
          className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          {copy.backToCredentials}
        </button>
        {step === 'totp' ? (
          <span className="text-slate-400 dark:text-slate-500">
            Auto-refreshes every 30s
          </span>
        ) : (
          <div className="flex items-center gap-2">
            {sessionCodesSent > 0 && (
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                {sessionCodesSent >= 2 ? copy.resendLimitReached : `(${sessionCodesSent}/2)`}
              </span>
            )}
            <button
              type="button"
              onClick={handleResendCode}
              disabled={cooldownSeconds > 0 || sessionCodesSent >= 2}
              className="hover:underline disabled:opacity-50 disabled:no-underline font-medium text-rose-600 dark:text-rose-400"
            >
              {sessionCodesSent >= 2
                ? copy.resendLimitReached
                : cooldownSeconds > 0
                  ? `${copy.resendCode} (${cooldownSeconds}s)`
                  : copy.resendCode}
            </button>
          </div>
        )}
      </div>
    </form>
  );

  // Common notification banner block
  const renderAlerts = () => (
    <>
      {error && (
        <div
          role="alert"
          className="p-3 rounded-xl border text-xs font-semibold text-center flex items-center justify-center gap-1.5 border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400"
        >
          <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      {justRegistered && !error && !emailNotVerified && step === 'credentials' && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-semibold text-center space-y-2 ${emailDeliveryFailed
            ? 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300'
            : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
            }`}
        >
          {emailDeliveryFailed ? (
            <>
              <p className="flex items-center justify-center gap-1.5">
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span>{copy.registeredEmailFailed}</span>
              </p>
              <button
                type="button"
                onClick={handleResend}
                disabled={resendState === 'sending' || cooldownSeconds > 0}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold transition border border-amber-500/40 bg-amber-500/15 text-amber-800 dark:text-amber-200 hover:bg-amber-500/25 disabled:opacity-50"
              >
                {cooldownSeconds > 0
                  ? `${cooldownSeconds}s`
                  : resendState === 'sending'
                    ? copy.resending
                    : copy.resendVerification}
              </button>
              {resendState === 'delivery-failed' && (
                <p className="font-medium text-amber-600 dark:text-amber-300 flex items-center justify-center gap-1.5">
                  <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>{copy.codeDeliveryFailed}</span>
                </p>
              )}
              {resendState === 'sent' && (
                <p className="font-medium text-emerald-600 dark:text-emerald-400 flex items-center justify-center gap-1.5">
                  <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{copy.resendSent}</span>
                </p>
              )}
            </>
          ) : (
            <p className="flex items-center justify-center gap-1.5">
              <svg className="w-3.5 h-3.5 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>{copy.registeredSuccess}</span>
            </p>
          )}
        </div>
      )}

      {emailNotVerified && (
        <div role="alert" className="p-3.5 rounded-xl border text-xs space-y-2.5 text-center border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300">
          <p className="font-bold flex items-center justify-center gap-1.5">
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>{copy.emailNotVerified}</span>
          </p>
          <p className="text-[11px] opacity-90">{copy.emailNotVerifiedHint}</p>
          {activationState === 'done' ? (
            <p className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center justify-center gap-1.5">
              <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>{copy.activationSuccess}</span>
            </p>
          ) : (
            <>
              <div className="flex items-center justify-center gap-2">
                <input
                  type="text"
                  id="activation-code"
                  name="activationCode"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  aria-label={copy.codeLabel}
                  maxLength={6}
                  value={activationCode}
                  onChange={(e) => setActivationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder={copy.codePlaceholder}
                  className="w-36 rounded-lg px-3 py-1.5 text-center text-base font-bold tracking-[0.3em] bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={handleActivate}
                  disabled={activationState === 'activating' || activationCode.length !== 6}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-amber-500/40 bg-amber-500/20 hover:bg-amber-500/30 text-amber-900 dark:text-amber-100 transition-colors disabled:opacity-50"
                >
                  {activationState === 'activating' ? copy.verifying : copy.activate}
                </button>
              </div>
              {resendState === 'delivery-failed' && (
                <p className="font-medium text-amber-600 dark:text-amber-300 flex items-center justify-center gap-1.5">
                  <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>{copy.codeDeliveryFailed}</span>
                </p>
              )}
              {resendState === 'sent' ? (
                <p className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center justify-center gap-1.5">
                  <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{copy.resendSent}</span>
                </p>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={resendState === 'sending' || cooldownSeconds > 0}
                  className="px-3 py-1 rounded-lg text-[11px] font-semibold transition border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-800 dark:text-amber-200 disabled:opacity-50"
                >
                  {cooldownSeconds > 0
                    ? `${cooldownSeconds}s`
                    : resendState === 'sending'
                      ? copy.resending
                      : copy.resendVerification}
                </button>
              )}
            </>
          )}
        </div>
      )}
    </>
  );

  return (
    <div className="w-full h-full flex-1 flex flex-col relative overflow-hidden bg-white dark:bg-[#0B0F19]">
      {/* Interactive Segmented Switcher Tabs */}
      <div className="absolute top-3 sm:top-4 left-1/2 -translate-x-1/2 z-40 inline-flex p-1 rounded-2xl bg-slate-100 dark:bg-[#111520] border border-slate-200/90 dark:border-white/10 shadow-md">
        <button
          type="button"
          onClick={() => setPortalType('applicant')}
          className={`px-5 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-1.5 ${portalType === 'applicant'
            ? 'bg-white dark:bg-[#181E2C] text-[#006699] dark:text-[#38BDF8] shadow-sm border border-slate-200/60 dark:border-white/10'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span>{copy.applicantTab}</span>
        </button>

        <button
          type="button"
          onClick={() => setPortalType('staff')}
          className={`px-5 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-1.5 ${portalType === 'staff'
            ? 'bg-white dark:bg-[#181E2C] text-[#006699] dark:text-[#38BDF8] shadow-sm border border-slate-200/60 dark:border-white/10'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          <span>{copy.staffTab}</span>
        </button>
      </div>

      {/* Double Slider Card (Full Screen edge-to-edge layout) */}
      <div
        className={`sliding-auth-card w-full h-full flex-1 relative overflow-hidden bg-white dark:bg-[#0B0F19] transition-all duration-300 ${portalType === 'staff' ? 'staff-mode-active' : ''
          }`}
      >
        {/* ──────────────────────────────────────────────────────────
            PANE 1: Candidate / Applicant Side (Left half)
           ────────────────────────────────────────────────────────── */}
        <div className={`sliding-form-pane pane-applicant pt-20 pb-8 px-6 sm:px-10 flex flex-col items-center justify-start overflow-y-auto ${portalType !== 'applicant' ? 'max-md:hidden' : ''
          }`}>
          <div className="w-full max-w-sm my-auto space-y-4">
            <div>
              <h1 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                {step === 'credentials' ? copy.applicantTitle : copy.codeTitle}
              </h1>
            </div>

            {portalType === 'applicant' && renderAlerts()}

            {step === 'credentials' ? renderCredentialsForm('applicant') : renderMfaForm()}

            {/* Bottom Registration Link */}
            <div className="pt-2 mt-4 border-t border-slate-100 dark:border-white/5 text-center text-xs text-slate-500 dark:text-slate-400">
              <span>{copy.noAccount} </span>
              <Link
                href="/auth/signup?accountType=candidate"
                className="font-bold text-[#006699] dark:text-[#38BDF8] hover:underline"
              >
                {copy.createAccount}
              </Link>
            </div>
          </div>
        </div>

        {/* ──────────────────────────────────────────────────────────
            PANE 2: Company & Staff Side (Right half)
           ────────────────────────────────────────────────────────── */}
        <div className={`sliding-form-pane pane-staff pt-20 pb-8 px-6 sm:px-10 flex flex-col items-center justify-start overflow-y-auto ${portalType !== 'staff' ? 'max-md:hidden' : ''
          }`}>
          <div className="w-full max-w-sm my-auto space-y-4">
            <div>
              <h1 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                {step === 'credentials' ? copy.staffTitle : copy.codeTitle}
              </h1>
            </div>

            {portalType === 'staff' && renderAlerts()}

            {step === 'credentials' ? renderCredentialsForm('staff') : renderMfaForm()}

            {/* Bottom Staff Registration Link */}
            <div className="pt-2 mt-4 border-t border-slate-100 dark:border-white/5 text-center text-xs text-slate-500 dark:text-slate-400">
              <span>{copy.noStaffAccount} </span>
              <Link
                href="/auth/signup?accountType=worker"
                className="font-bold text-[#006699] dark:text-[#38BDF8] hover:underline"
              >
                {copy.createStaffAccount}
              </Link>
            </div>
          </div>
        </div>

        {/* ──────────────────────────────────────────────────────────
            SLIDING OVERLAY CONTAINER (Desktop >= 768px)
            Transforms horizontally between left and right!
           ────────────────────────────────────────────────────────── */}
        <div className="sliding-overlay-box hidden md:block" aria-hidden="true">
          <div className="sliding-overlay-inner bg-gradient-to-br from-[#006699] via-[#1D4ED8] to-[#7C3AED] dark:from-[#004D73] dark:via-[#1E40AF] dark:to-[#6D28D9] text-white shadow-2xl relative">
            {/* Subtle background glow rings */}
            <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-indigo-400/20 blur-3xl pointer-events-none" />

            {/* Left Overlay Content: Visible when Staff Form is active on right */}
            <div className="sliding-overlay-panel overlay-panel-left space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-xl font-bold shadow-md">
                R
              </div>
              <div className="space-y-2 max-w-xs mx-auto">
                <span className="text-[10px] font-mono tracking-widest uppercase bg-white/15 px-3 py-1 rounded-full border border-white/20">
                  {copy.applicantTab}
                </span>
                <h2 className="text-xl font-black tracking-tight leading-tight">
                  {copy.staffOverlayTitle}
                </h2>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setPortalType('applicant')}
                  className="border-2 border-white/90 text-white rounded-full px-7 py-2 font-bold text-xs uppercase tracking-wider hover:bg-white hover:text-[#006699] active:scale-95 transition-all duration-300 shadow-xl"
                >
                  {copy.staffOverlayBtn}
                </button>
              </div>
            </div>

            {/* Right Overlay Content: Visible when Applicant Form is active on left */}
            <div className="sliding-overlay-panel overlay-panel-right space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-xl font-bold shadow-md">
                R
              </div>
              <div className="space-y-2 max-w-xs mx-auto">
                <span className="text-[10px] font-mono tracking-widest uppercase bg-white/15 px-3 py-1 rounded-full border border-white/20">
                  {copy.staffTab}
                </span>
                <h2 className="text-xl font-black tracking-tight leading-tight">
                  {copy.applicantOverlayTitle}
                </h2>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setPortalType('staff')}
                  className="border-2 border-white/90 text-white rounded-full px-7 py-2 font-bold text-xs uppercase tracking-wider hover:bg-white hover:text-[#006699] active:scale-95 transition-all duration-300 shadow-xl"
                >
                  {copy.applicantOverlayBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Switcher Footer (Below card on mobile screens) */}
      <div className="md:hidden p-3 w-full text-center shrink-0">
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#0D1017] border border-slate-200 dark:border-white/10 text-xs text-slate-600 dark:text-slate-400">
          {portalType === 'applicant' ? (
            <p>
              {copy.applicantOverlayTitle}{' '}
              <button
                type="button"
                onClick={() => setPortalType('staff')}
                className="font-bold text-[#006699] dark:text-[#38BDF8] underline ml-1"
              >
                {copy.applicantOverlayBtn}
              </button>
            </p>
          ) : (
            <p>
              {copy.staffOverlayTitle}{' '}
              <button
                type="button"
                onClick={() => setPortalType('applicant')}
                className="font-bold text-[#006699] dark:text-[#38BDF8] underline ml-1"
              >
                {copy.staffOverlayBtn}
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function SignInLoading() {
  const { language } = useLanguage();
  return (
    <div className="min-h-[85vh] flex items-center justify-center text-xs text-slate-500 dark:text-slate-400">
      {SIGN_IN_COPY[language]?.loadingText || 'Loading…'}
    </div>
  );
}

export default function SignIn() {
  return (
    <Suspense fallback={<SignInLoading />}>
      <SignInForm />
    </Suspense>
  );
}

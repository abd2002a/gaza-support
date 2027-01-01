const STORAGE_KEY = "gsb_lang";

export const translations = {
  ar: {
    pageTitle: "جسر دعم غزة | تواصل إنساني مباشر",
    appTitle: "جسر دعم غزة",
    appSubtitle: "تواصل مباشر بين الأسر في غزة والداعمين",
    langToggle: "English",
    safetyBanner:
      "تنبيه مهم: هذا التطبيق للتعارف والتواصل فقط، ولا يتم فيه أي دفع أو تحويل أموال، ولا يضمن وصول الأموال إلى المستفيد.",
    loading: "جاري التحقق من الجلسة...",
    tabLogin: "تسجيل الدخول",
    tabSignup: "إنشاء حساب",
    emailLabel: "البريد الإلكتروني",
    passwordLabel: "كلمة المرور",
    loginSubmit: "دخول",
    forgotPassword: "نسيت كلمة المرور؟",
    signupRoleLabel: "اختر دورك في المنصة",
    donorTitle: "داعم / متبرع",
    donorDesc: "تصفح الطلبات المعتمدة والتواصل",
    recipientTitle: "مستفيد في غزة",
    recipientDesc: "إنشاء طلب دعم بعد مراجعة الإدارة",
    nameLabel: "الاسم المختصر أو اللقب",
    nameHint: "استخدم اسماً أولاً أو لقباً فقط. لا تضع رقم الهوية أو العنوان الدقيق.",
    passwordHint: "6 أحرف على الأقل.",
    disclaimerAccept:
      "أفهم أن التطبيق لا يعالج أي مدفوعات ولا يضمن وصول الأموال أو المساعدات، وأتحمل مسؤولية أي تواصل خارجي.",
    signupSubmit: "إنشاء الحساب وإرسال رابط التفعيل",
    privacyTitle: "الخصوصية والحد الأدنى من البيانات",
    privacyBody:
      "لا يطلب التطبيق صورًا أو وثائق أو أرقام هواتف أو بيانات بنكية. جميع الحسابات تتطلب تأكيد البريد الإلكتروني أولاً.",
    verifyBadge: "بانتظار تفعيل البريد",
    verifyTitle: "يرجى تأكيد بريدك الإلكتروني أولاً",
    verifyDesc:
      "أرسلنا رابط تحقق إلى بريدك الإلكتروني. اضغط على الرابط في رسالتك (تحقق من البريد غير المرغوب فيه أيضاً)، ثم عد واضغط زر التحديث.",
    checkVerifiedBtn: "قمت بالتأكيد — تحديث الحالة",
    resendVerifyBtn: "إعادة إرسال رابط التأكيد",
    logoutBtn: "تسجيل الخروج",
    suspendedBadge: "الحساب موقوف",
    suspendedTitle: "تم إيقاف هذا الحساب من قِبل الإدارة",
    suspendedDesc:
      "لا يمكنك تصفح الملفات أو إنشاء طلب أو إرسال رسائل أثناء إيقاف الحساب.",
    completeRoleTitle: "إكمال إعداد الحساب",
    completeRoleDesc: "اختر دورك وأكمل الاسم المختصر للمتابعة.",
    completeSubmit: "حفظ والمتابعة",
    welcomeLabel: "مرحباً،",
    roleLabels: {
      donor: "داعم",
      recipient: "مستفيد",
      admin: "مشرف (Admin)"
    },
    roleSummaries: {
      donor:
        "حسابك مفعّل كداعم. في المرحلة القادمة ستتمكن من تصفح ملفات المستفيدين المعتمدة وبدء محادثات مباشرة.",
      recipient:
        "حسابك مفعّل كمستفيد. في المرحلة القادمة ستتمكن من إنشاء ملفك ليراجعه المشرف قبل ظهوره للداعمين.",
      admin:
        "أنت مسجل بصلاحية مشرف. في المراحل القادمة ستتمكن من اعتماد الملفات ومراجعة البلاغات وإدارة الإيقاف."
    },
    roadmapTitle: "حالة البناء المرحلي",
    roadmapItems: [
      "المرحلة 1 (نشطة): التسجيل، الأدوار، تأكيد البريد، العربية/الإنجليزية، وقواعد الحماية الأساسية.",
      "المرحلة 2 (قادمة): إنشاء/حذف ملف المستفيد واعتماده من المشرف.",
      "المرحلة 3 (قادمة): تصفح الملفات المعتمدة، المحادثة الفورية، والحظر.",
      "المرحلة 4 (قادمة): البلاغات مع إرفاق رسائل، وتعليق الحسابات."
    ],
    accountTitle: "بيانات الحساب",
    kvRole: "الدور",
    kvEmailStatus: "حالة البريد",
    kvVerified: "مؤكّد",
    kvUid: "معرّف المستخدم",
    editNameLabel: "تحديث الاسم المختصر",
    saveNameBtn: "حفظ الاسم",
    navHome: "الرئيسية",
    navAccount: "الحساب",
    errors: {
      invalidEmail: "يرجى إدخال بريد إلكتروني صحيح.",
      shortPassword: "كلمة المرور يجب أن تكون 6 أحرف على الأقل.",
      shortName: "الاسم المختصر يجب أن يكون بين حرفين و40 حرفاً.",
      mustAcceptDisclaimer: "يجب الموافقة على التنبيه القانوني والأمني للمتابعة.",
      notVerifiedYet: "لم يتم تأكيد البريد الإلكتروني بعد. افتح رابط التفعيل ثم حاول مجدداً.",
      enterEmailForReset: "اكتب بريدك الإلكتروني في حقل الدخول أولاً ثم اضغط نسيت كلمة المرور.",
      generic: "حدث خطأ: "
    },
    success: {
      signupSent: "تم إنشاء الحساب! أرسلنا رابط التأكيد إلى بريدك الإلكتروني.",
      verifyResent: "تمت إعادة إرسال رابط التأكيد إلى بريدك الإلكتروني.",
      resetSent: "تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني.",
      nameUpdated: "تم تحديث الاسم المختصر بنجاح."
    }
  },
  en: {
    pageTitle: "Gaza Support Bridge | Direct Community Connection",
    appTitle: "Gaza Support Bridge",
    appSubtitle: "Direct connection between Gaza families and supporters",
    langToggle: "العربية",
    safetyBanner:
      "Important Warning: This app only facilitates introductions. No payments happen inside the app, and we do not guarantee that money or aid will reach the recipient.",
    loading: "Checking session...",
    tabLogin: "Log In",
    tabSignup: "Sign Up",
    emailLabel: "Email address",
    passwordLabel: "Password",
    loginSubmit: "Log In",
    forgotPassword: "Forgot password?",
    signupRoleLabel: "Choose your role",
    donorTitle: "Donor",
    donorDesc: "Browse approved profiles and chat",
    recipientTitle: "Recipient in Gaza",
    recipientDesc: "Create a profile reviewed by admins",
    nameLabel: "Display nickname",
    nameHint: "Use a first name or nickname only. Do not enter IDs or exact home addresses.",
    passwordHint: "At least 6 characters.",
    disclaimerAccept:
      "I understand this app handles no payments and does not guarantee money or aid will reach the recipient.",
    signupSubmit: "Create Account & Send Verification",
    privacyTitle: "Minimal Data & Privacy",
    privacyBody:
      "No image uploads, ID documents, phone numbers, or bank details are collected. Email verification is required for all users.",
    verifyBadge: "Email Verification Required",
    verifyTitle: "Please verify your email first",
    verifyDesc:
      "We sent a verification link to your email (check spam/junk too). Open the link, then return here and tap Refresh.",
    checkVerifiedBtn: "I've Verified — Refresh Status",
    resendVerifyBtn: "Resend Verification Email",
    logoutBtn: "Log Out",
    suspendedBadge: "Account Suspended",
    suspendedTitle: "This account has been suspended by an admin",
    suspendedDesc:
      "You cannot view profiles, edit data, or chat while your account is suspended.",
    completeRoleTitle: "Finish Account Setup",
    completeRoleDesc: "Choose your role and nickname to continue.",
    completeSubmit: "Save & Continue",
    welcomeLabel: "Welcome,",
    roleLabels: {
      donor: "Donor",
      recipient: "Recipient",
      admin: "Admin"
    },
    roleSummaries: {
      donor:
        "Your donor account is verified. In the next stages you will browse approved profiles and chat directly.",
      recipient:
        "Your recipient account is verified. In the next stages you will create your profile for admin approval.",
      admin:
        "You are signed in as an Admin. Upcoming stages add profile approvals, report review, and user suspension."
    },
    roadmapTitle: "Staged Build Progress",
    roadmapItems: [
      "Stage 1 (Active): Auth, roles, email verification, Arabic/English RTL, and base security rules.",
      "Stage 2 (Next): Recipient profile creation/deletion and admin approval.",
      "Stage 3 (Next): Browse approved profiles, 1-on-1 chat, and user blocking.",
      "Stage 4 (Next): Chat/profile reports with message snapshots and user suspension."
    ],
    accountTitle: "Account Details",
    kvRole: "Role",
    kvEmailStatus: "Email status",
    kvVerified: "Verified",
    kvUid: "User ID",
    editNameLabel: "Update display nickname",
    saveNameBtn: "Save Nickname",
    navHome: "Home",
    navAccount: "Account",
    errors: {
      invalidEmail: "Please enter a valid email address.",
      shortPassword: "Password must be at least 6 characters.",
      shortName: "Nickname must be between 2 and 40 characters.",
      mustAcceptDisclaimer: "You must accept the safety warning to continue.",
      notVerifiedYet: "Email is not verified yet. Click the link in your email first.",
      enterEmailForReset: "Enter your email in the login field first, then tap Forgot password.",
      generic: "Error: "
    },
    success: {
      signupSent: "Account created! Verification email sent.",
      verifyResent: "Verification email resent.",
      resetSent: "Password reset email sent.",
      nameUpdated: "Display nickname updated."
    }
  }
};

export function getSavedLang() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "en" || saved === "ar" ? saved : "ar";
}

export function setSavedLang(lang) {
  localStorage.setItem(STORAGE_KEY, lang);
}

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
        "تصفح الملفات المعتمدة من المشرفين وابدأ محادثة مباشرة مع المستفيدين.",
      recipient:
        "أنشئ ملفك أدناه. يبقى الملف مخفياً عن الداعمين حتى يراجعه المشرف ويوافق عليه.",
      admin:
        "راجع ملفات المستفيدين أدناه للموافقة عليها أو رفضها مع توضيح السبب."
    },
    areas: {
      gaza_city: "مدينة غزة",
      north_gaza: "شمال غزة",
      deir_al_balah: "دير البلح / الوسطى",
      khan_younis: "خان يونس",
      rafah: "رفح"
    },
    needs: {
      food: "غذاء ومياه",
      medical: "علاج ودواء",
      shelter: "مأوى وخيام",
      children: "احتياجات أطفال",
      general: "دعم أساسي عام"
    },
    recipientStatusHeading: "حالة ملفك",
    profileStatuses: {
      none: "لا يوجد ملف بعد",
      pending: "قيد مراجعة المشرف",
      approved: "معتمد (منشور للداعمين)",
      rejected: "مرفوض — يحتاج تعديلاً",
      suspended: "موقوف"
    },
    profileStatusDescs: {
      none: "لم تقم بإنشاء ملف بعد. املأ النموذج أدناه وأرسله للمراجعة.",
      pending: "ملفك مخفي حالياً عن الداعمين بانتظار موافقة المشرف.",
      approved: "ملفك معتمد ويظهر للداعمين. ملاحظة: أي تعديل يعيده إلى حالة المراجعة.",
      rejected: "يرجى مراجعة ملاحظة المشرف وتعديل بياناتك ثم إعادة الإرسال.",
      suspended: "هذا الملف موقوف من قِبل الإدارة."
    },
    adminNoteLabel: "ملاحظة المشرف:",
    profileFormCreateTitle: "إنشاء ملف مستفيد",
    profileFormEditTitle: "تعديل ملفك (يعيد الحالة للمراجعة)",
    profilePrivacyHint:
      "اكتب معلومات مختصرة وآمنة. تجنب وضع أرقام الهوية أو الهاتف أو العنوان التفصيلي.",
    profAliasLabel: "الاسم المعروض في الملف (2–40 حرفاً)",
    profAreaLabel: "المنطقة في غزة",
    profFamilyLabel: "عدد أفراد الأسرة (1–30)",
    profNeedLabel: "الاحتياج الرئيسي",
    profStoryLabel: "نبذة عن الوضع والاحتياج (20–1200 حرف)",
    profStoryHint: "اشرح الوضع بإيجاز دون كتابة معلومات شخصية حساسة أو روابط دفع.",
    saveProfileCreateBtn: "إرسال الملف للمراجعة",
    saveProfileEditBtn: "حفظ التعديلات وإعادة الإرسال للمراجعة",
    deleteProfileAskBtn: "حذف ملفي نهائياً",
    deleteProfileConfirmText: "هل أنت متأكد من حذف ملفك نهائياً؟ لا يمكن التراجع عن هذا الإجراء.",
    deleteProfileConfirmBtn: "نعم، احذف الملف",
    deleteProfileCancelBtn: "إلغاء",
    adminApprovalsTitle: "مراجعة ملفات المستفيدين",
    refreshBtn: "تحديث",
    adminTabPending: "قيد المراجعة",
    adminTabApproved: "المعتمدة",
    adminTabRejected: "المرفوضة",
    adminEmptyList: "لا توجد ملفات في هذا القسم حالياً.",
    adminNotePlaceholder: "ملاحظة للمستفيد (اختياري، أو سبب الرفض - حتى 300 حرف)",
    approveBtn: "موافقة ونشر",
    rejectBtn: "رفض / إخفاء",
    setPendingBtn: "إعادة للمراجعة",
    familyCountLabel: "أفراد الأسرة:",
    // Stage 3: Browsing, Chat & Block
    browseTitle: "تصفح الملفات المعتمدة",
    filterAreaLabel: "المنطقة",
    filterNeedLabel: "الاحتياج",
    filterAll: "الكل",
    searchPlaceholder: "ابحث بالاسم أو الوصف...",
    browseEmpty: "لا توجد ملفات معتمدة مطابقة للبحث حالياً.",
    startChatBtn: "مراسلة",
    blockBtn: "حظر",
    unblockBtn: "إلغاء الحظر",
    chatsTitle: "المحادثات",
    chatsSubtitle: "المحادثات خاصة بين الطرفين فقط ولا يمكن للمشرفين قراءتها.",
    chatsEmpty: "لا توجد محادثات بعد.",
    chatBackBtn: "رجوع",
    chatSafetyNote:
      "تذكير: لا ترسل أموالاً أو بيانات بنكية داخل التطبيق. هذا التطبيق لا يضمن وصول الأموال إلى المستفيد.",
    chatMessagePlaceholder: "اكتب رسالتك هنا (حتى 1000 حرف)...",
    chatSendBtn: "إرسال",
    chatNoMessagesYet: "ابدأ المحادثة برسالة واضحة وآمنة.",
    chatBlockConfirmText:
      "هل تريد حظر هذا المستخدم؟ لن يتمكن أي منكما من إرسال رسائل في هذه المحادثة وسيُخفى ملفه.",
    chatBlockConfirmBtn: "نعم، حظر",
    chatBlockedBanner: "هذا المستخدم محظور حالياً. قم بإلغاء الحظر لاستئناف المراسلة.",
    blockedBadge: "محظور",
    blockedListTitle: "المستخدمون المحظورون",
    blockedListDesc: "لن تتلقى رسائل من المستخدمين المحظورين ولن تظهر ملفاتهم لك.",
    blockedEmpty: "قائمة الحظر فارغة.",
    roadmapTitle: "حالة البناء المرحلي",
    roadmapItems: [
      "المرحلة 1 (مكتملة): التسجيل، الأدوار، تأكيد البريد، العربية/الإنجليزية.",
      "المرحلة 2 (مكتملة): إنشاء/حذف ملف المستفيد واعتماده من المشرف.",
      "المرحلة 3 (نشطة): تصفح الملفات المعتمدة، المحادثة الفورية، والحظر.",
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
    navChats: "المحادثات",
    navAccount: "الحساب",
    errors: {
      invalidEmail: "يرجى إدخال بريد إلكتروني صحيح.",
      shortPassword: "كلمة المرور يجب أن تكون 6 أحرف على الأقل.",
      shortName: "الاسم المختصر يجب أن يكون بين حرفين و40 حرفاً.",
      mustAcceptDisclaimer: "يجب الموافقة على التنبيه القانوني والأمني للمتابعة.",
      notVerifiedYet: "لم يتم تأكيد البريد الإلكتروني بعد. افتح رابط التفعيل ثم حاول مجدداً.",
      enterEmailForReset: "اكتب بريدك الإلكتروني في حقل الدخول أولاً ثم اضغط نسيت كلمة المرور.",
      invalidAlias: "الاسم المعروض يجب أن يكون بين حرفين و40 حرفاً.",
      invalidFamilySize: "عدد أفراد الأسرة يجب أن يكون رقماً صحيحاً بين 1 و 30.",
      invalidStory: "الوصف يجب أن يكون بين 20 و 1200 حرف.",
      adminNoteTooLong: "ملاحظة المشرف يجب ألا تتجاوز 300 حرف.",
      profileChangedConflict: "تم تعديل هذا الملف من قِبل المستفيد بعد تحميل الصفحة. تم تحديث القائمة — راجع النسخة الجديدة.",
      emptyMessage: "اكتب رسالة بين 1 و 1000 حرف.",
      chatBlockedOrDenied: "تعذر إرسال الرسالة: قد يكون أحد الطرفين محظوراً أو الحساب موقوفاً أو الملف لم يعد معتمداً.",
      generic: "حدث خطأ: "
    },
    success: {
      signupSent: "تم إنشاء الحساب! أرسلنا رابط التأكيد إلى بريدك الإلكتروني.",
      verifyResent: "تمت إعادة إرسال رابط التأكيد إلى بريدك الإلكتروني.",
      resetSent: "تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني.",
      nameUpdated: "تم تحديث الاسم المختصر بنجاح.",
      profileSaved: "تم حفظ الملف وإرساله لمراجعة المشرف.",
      profileDeleted: "تم حذف ملفك بنجاح.",
      adminUpdated: "تم تحديث حالة الملف بنجاح.",
      userBlocked: "تم حظر المستخدم.",
      userUnblocked: "تم إلغاء الحظر عن المستخدم."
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
        "Browse admin-approved profiles and start a direct 1-on-1 chat.",
      recipient:
        "Create your profile below. It stays hidden from donors until an admin approves it.",
      admin:
        "Review submitted recipient profiles below to approve or reject them."
    },
    areas: {
      gaza_city: "Gaza City",
      north_gaza: "North Gaza",
      deir_al_balah: "Deir al-Balah / Middle",
      khan_younis: "Khan Younis",
      rafah: "Rafah"
    },
    needs: {
      food: "Food & Water",
      medical: "Medical & Medicine",
      shelter: "Shelter & Tents",
      children: "Children's Needs",
      general: "General Essential Support"
    },
    recipientStatusHeading: "Your Profile Status",
    profileStatuses: {
      none: "Not Created Yet",
      pending: "Pending Admin Review",
      approved: "Approved (Live to Donors)",
      rejected: "Rejected — Needs Edits",
      suspended: "Suspended"
    },
    profileStatusDescs: {
      none: "You haven't created a profile yet. Fill out the form below to submit for review.",
      pending: "Your profile is hidden from donors until an admin approves it.",
      approved: "Your profile is approved and visible to donors. Editing it resets status to Pending.",
      rejected: "Please read the admin note below, update your profile, and resubmit.",
      suspended: "This profile has been suspended by an admin."
    },
    adminNoteLabel: "Admin note:",
    profileFormCreateTitle: "Create Recipient Profile",
    profileFormEditTitle: "Edit Profile (Resets to Pending)",
    profilePrivacyHint:
      "Keep details brief and safe. Never share ID numbers, phone numbers, or exact street addresses.",
    profAliasLabel: "Profile display alias (2–40 chars)",
    profAreaLabel: "Area in Gaza",
    profFamilyLabel: "Household size (1–30)",
    profNeedLabel: "Primary need",
    profStoryLabel: "Situation & needs (20–1200 chars)",
    profStoryHint: "Describe your situation briefly without sensitive personal data or payment links.",
    saveProfileCreateBtn: "Submit Profile for Approval",
    saveProfileEditBtn: "Save & Resubmit for Approval",
    deleteProfileAskBtn: "Delete My Profile Permanently",
    deleteProfileConfirmText: "Are you sure you want to permanently delete your profile? This cannot be undone.",
    deleteProfileConfirmBtn: "Yes, Delete Profile",
    deleteProfileCancelBtn: "Cancel",
    adminApprovalsTitle: "Recipient Profile Approvals",
    refreshBtn: "Refresh",
    adminTabPending: "Pending",
    adminTabApproved: "Approved",
    adminTabRejected: "Rejected",
    adminEmptyList: "No profiles in this queue.",
    adminNotePlaceholder: "Optional note for recipient (max 300 chars)",
    approveBtn: "Approve",
    rejectBtn: "Reject",
    setPendingBtn: "Move to Pending",
    familyCountLabel: "Household:",
    browseTitle: "Approved Profiles",
    filterAreaLabel: "Area",
    filterNeedLabel: "Need",
    filterAll: "All",
    searchPlaceholder: "Search alias or story...",
    browseEmpty: "No approved profiles match your filters.",
    startChatBtn: "Chat",
    blockBtn: "Block",
    unblockBtn: "Unblock",
    chatsTitle: "Chats",
    chatsSubtitle: "Private 1-on-1 conversations. Admins cannot read chats.",
    chatsEmpty: "No conversations yet.",
    chatBackBtn: "Back",
    chatSafetyNote:
      "Reminder: Do not send payments or banking info in-app. This app cannot guarantee money reaches the recipient.",
    chatMessagePlaceholder: "Write a message (max 1000 chars)...",
    chatSendBtn: "Send",
    chatNoMessagesYet: "Start the conversation respectfully and safely.",
    chatBlockConfirmText:
      "Block this user? Neither of you will be able to send messages in this chat and their profile will be hidden.",
    chatBlockConfirmBtn: "Yes, Block",
    chatBlockedBanner: "You blocked this user. Unblock them to send messages again.",
    blockedBadge: "Blocked",
    blockedListTitle: "Blocked Users",
    blockedListDesc: "Blocked users cannot message you and their profiles are hidden from you.",
    blockedEmpty: "No blocked users.",
    roadmapTitle: "Staged Build Progress",
    roadmapItems: [
      "Stage 1 (Done): Auth, roles, email verification, Arabic/English RTL.",
      "Stage 2 (Done): Recipient profile creation/deletion & admin approval.",
      "Stage 3 (Active): Browse approved profiles, 1-on-1 chat, and user blocking.",
      "Stage 4 (Next): Chat/profile reports with message snapshots & user suspension."
    ],
    accountTitle: "Account Details",
    kvRole: "Role",
    kvEmailStatus: "Email status",
    kvVerified: "Verified",
    kvUid: "User ID",
    editNameLabel: "Update display nickname",
    saveNameBtn: "Save Nickname",
    navHome: "Home",
    navChats: "Chats",
    navAccount: "Account",
    errors: {
      invalidEmail: "Please enter a valid email address.",
      shortPassword: "Password must be at least 6 characters.",
      shortName: "Nickname must be between 2 and 40 characters.",
      mustAcceptDisclaimer: "You must accept the safety warning to continue.",
      notVerifiedYet: "Email is not verified yet. Click the link in your email first.",
      enterEmailForReset: "Enter your email in the login field first, then tap Forgot password.",
      invalidAlias: "Profile alias must be between 2 and 40 characters.",
      invalidFamilySize: "Household size must be a whole number between 1 and 30.",
      invalidStory: "Description must be between 20 and 1200 characters.",
      adminNoteTooLong: "Admin note cannot exceed 300 characters.",
      profileChangedConflict: "This profile was edited after you loaded it. Refreshing the queue so you can review the latest version.",
      emptyMessage: "Please write a message between 1 and 1000 characters.",
      chatBlockedOrDenied: "Message blocked: one of you blocked the other, an account is suspended, or the profile is no longer approved.",
      generic: "Error: "
    },
    success: {
      signupSent: "Account created! Verification email sent.",
      verifyResent: "Verification email resent.",
      resetSent: "Password reset email sent.",
      nameUpdated: "Display nickname updated.",
      profileSaved: "Profile saved and submitted for admin review.",
      profileDeleted: "Your profile has been deleted.",
      adminUpdated: "Profile review status updated.",
      userBlocked: "User blocked.",
      userUnblocked: "User unblocked."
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

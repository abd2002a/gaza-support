import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
import { auth, db } from "./firebase-config.js";
import { getSavedLang, setSavedLang, translations } from "./i18n.js";

let currentLang = getSavedLang();
let currentAuthUser = null;
let currentUserProfile = null;
let activePanel = "panel-home";

const $ = (id) => document.getElementById(id);

const views = {
  loading: $("view-loading"),
  auth: $("view-auth"),
  verify: $("view-verify-email"),
  suspended: $("view-suspended"),
  completeRole: $("view-complete-role"),
  dashboard: $("view-dashboard")
};

function t() {
  return translations[currentLang];
}

function showFeedback(message, type = "error") {
  const box = $("feedback-box");
  box.textContent = message;
  box.className = `feedback-box ${type}`;
}

function clearFeedback() {
  const box = $("feedback-box");
  box.textContent = "";
  box.className = "feedback-box hidden";
}

function showOnlyView(viewKey) {
  Object.entries(views).forEach(([key, el]) => {
    el.classList.toggle("hidden", key !== viewKey);
  });
  const showBottomNav = viewKey === "dashboard";
  $("bottom-nav").classList.toggle("hidden", !showBottomNav);
}

function applyLanguage() {
  const dict = t();
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.title = dict.pageTitle;

  $("app-title").textContent = dict.appTitle;
  $("app-subtitle").textContent = dict.appSubtitle;
  $("lang-toggle-btn").textContent = dict.langToggle;
  $("safety-banner-text").textContent = dict.safetyBanner;
  $("loading-text").textContent = dict.loading;

  $("tab-login").textContent = dict.tabLogin;
  $("tab-signup").textContent = dict.tabSignup;
  $("lbl-login-email").textContent = dict.emailLabel;
  $("lbl-login-password").textContent = dict.passwordLabel;
  $("btn-login-submit").textContent = dict.loginSubmit;
  $("btn-forgot-password").textContent = dict.forgotPassword;

  $("lbl-signup-role").textContent = dict.signupRoleLabel;
  $("role-donor-title").textContent = dict.donorTitle;
  $("role-donor-desc").textContent = dict.donorDesc;
  $("role-recipient-title").textContent = dict.recipientTitle;
  $("role-recipient-desc").textContent = dict.recipientDesc;
  $("lbl-signup-name").textContent = dict.nameLabel;
  $("hint-signup-name").textContent = dict.nameHint;
  $("lbl-signup-email").textContent = dict.emailLabel;
  $("lbl-signup-password").textContent = dict.passwordLabel;
  $("hint-signup-password").textContent = dict.passwordHint;
  $("lbl-signup-disclaimer").textContent = dict.disclaimerAccept;
  $("btn-signup-submit").textContent = dict.signupSubmit;

  $("privacy-note-title").textContent = dict.privacyTitle;
  $("privacy-note-body").textContent = dict.privacyBody;

  $("verify-badge").textContent = dict.verifyBadge;
  $("verify-title").textContent = dict.verifyTitle;
  $("verify-desc").textContent = dict.verifyDesc;
  $("btn-check-verified").textContent = dict.checkVerifiedBtn;
  $("btn-resend-verification").textContent = dict.resendVerifyBtn;
  $("btn-verify-logout").textContent = dict.logoutBtn;

  $("suspended-badge").textContent = dict.suspendedBadge;
  $("suspended-title").textContent = dict.suspendedTitle;
  $("suspended-desc").textContent = dict.suspendedDesc;
  $("btn-suspended-logout").textContent = dict.logoutBtn;

  $("complete-role-title").textContent = dict.completeRoleTitle;
  $("complete-role-desc").textContent = dict.completeRoleDesc;
  $("lbl-complete-role").textContent = dict.signupRoleLabel;
  $("complete-donor-title").textContent = dict.donorTitle;
  $("complete-recipient-title").textContent = dict.recipientTitle;
  $("lbl-complete-name").textContent = dict.nameLabel;
  $("lbl-complete-disclaimer").textContent = dict.disclaimerAccept;
  $("btn-complete-submit").textContent = dict.completeSubmit;

  $("welcome-label").textContent = dict.welcomeLabel;
  $("roadmap-title").textContent = dict.roadmapTitle;
  $("account-title").textContent = dict.accountTitle;
  $("kv-role-label").textContent = dict.kvRole;
  $("kv-email-status-label").textContent = dict.kvEmailStatus;
  $("kv-email-status-value").textContent = dict.kvVerified;
  $("kv-uid-label").textContent = dict.kvUid;
  $("lbl-edit-name").textContent = dict.editNameLabel;
  $("btn-save-name").textContent = dict.saveNameBtn;
  $("btn-logout").textContent = dict.logoutBtn;
  $("nav-home").textContent = dict.navHome;
  $("nav-account").textContent = dict.navAccount;

  const list = $("stage-status-list");
  list.innerHTML = "";
  dict.roadmapItems.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });

  if (currentUserProfile) {
    renderDashboardData();
  }
}

function renderDashboardData() {
  if (!currentUserProfile || !currentAuthUser) return;
  const dict = t();
  const role = currentUserProfile.role;

  $("user-display-heading").textContent = currentUserProfile.displayName || "";
  $("user-role-badge").textContent = dict.roleLabels[role] || role;
  $("role-summary-text").textContent = dict.roleSummaries[role] || "";
  $("kv-role-value").textContent = dict.roleLabels[role] || role;
  $("kv-uid-value").textContent = currentAuthUser.uid;
  $("edit-display-name").value = currentUserProfile.displayName || "";
}

function switchAuthTab(tab) {
  clearFeedback();
  const isLogin = tab === "login";
  $("tab-login").classList.toggle("active", isLogin);
  $("tab-signup").classList.toggle("active", !isLogin);
  $("tab-login").setAttribute("aria-selected", String(isLogin));
  $("tab-signup").setAttribute("aria-selected", String(!isLogin));
  $("login-form").classList.toggle("hidden", !isLogin);
  $("signup-form").classList.toggle("hidden", isLogin);
}

function switchDashboardPanel(panelId) {
  activePanel = panelId;
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("hidden", panel.id !== panelId);
  });
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.panel === panelId);
  });
}

async function loadUserAndRoute(user) {
  currentAuthUser = user;
  currentUserProfile = null;

  if (!user) {
    showOnlyView("auth");
    return;
  }

  if (!user.emailVerified) {
    $("verify-email-address").textContent = user.email || "";
    showOnlyView("verify");
    return;
  }

  try {
    const snap = await getDoc(doc(db, "users", user.uid));
    if (!snap.exists()) {
      showOnlyView("completeRole");
      return;
    }

    currentUserProfile = snap.data();
    if (currentUserProfile.suspended === true) {
      showOnlyView("suspended");
      return;
    }

    renderDashboardData();
    switchDashboardPanel(activePanel);
    showOnlyView("dashboard");
  } catch (err) {
    showFeedback(t().errors.generic + err.message, "error");
    showOnlyView("auth");
  }
}

// --- Event Listeners ---
$("lang-toggle-btn").addEventListener("click", () => {
  currentLang = currentLang === "ar" ? "en" : "ar";
  setSavedLang(currentLang);
  applyLanguage();
});

$("tab-login").addEventListener("click", () => switchAuthTab("login"));
$("tab-signup").addEventListener("click", () => switchAuthTab("signup"));

$("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearFeedback();
  const email = $("login-email").value.trim();
  const password = $("login-password").value;
  if (!email) return showFeedback(t().errors.invalidEmail, "error");
  if (password.length < 6) return showFeedback(t().errors.shortPassword, "error");

  const btn = $("btn-login-submit");
  btn.disabled = true;
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (err) {
    showFeedback(t().errors.generic + err.message, "error");
  } finally {
    btn.disabled = false;
  }
});

$("btn-forgot-password").addEventListener("click", async () => {
  clearFeedback();
  const email = $("login-email").value.trim();
  if (!email) {
    showFeedback(t().errors.enterEmailForReset, "error");
    return;
  }
  try {
    await sendPasswordResetEmail(auth, email);
    showFeedback(t().success.resetSent, "success");
  } catch (err) {
    showFeedback(t().errors.generic + err.message, "error");
  }
});

$("signup-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearFeedback();

  const role = document.querySelector('input[name="signup-role"]:checked')?.value;
  const displayName = $("signup-name").value.trim();
  const email = $("signup-email").value.trim();
  const password = $("signup-password").value;
  const accepted = $("signup-disclaimer-check").checked;

  if (displayName.length < 2 || displayName.length > 40) {
    return showFeedback(t().errors.shortName, "error");
  }
  if (!email) return showFeedback(t().errors.invalidEmail, "error");
  if (password.length < 6) return showFeedback(t().errors.shortPassword, "error");
  if (!accepted) return showFeedback(t().errors.mustAcceptDisclaimer, "error");

  const safeRole = role === "recipient" ? "recipient" : "donor";
  const btn = $("btn-signup-submit");
  btn.disabled = true;

  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, "users", cred.user.uid), {
      uid: cred.user.uid,
      role: safeRole,
      displayName,
      suspended: false,
      acceptedDisclaimerAt: serverTimestamp(),
      createdAt: serverTimestamp()
    });
    await sendEmailVerification(cred.user);
    showFeedback(t().success.signupSent, "success");
  } catch (err) {
    showFeedback(t().errors.generic + err.message, "error");
  } finally {
    btn.disabled = false;
  }
});

$("complete-role-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearFeedback();
  if (!currentAuthUser) return;

  const role = document.querySelector('input[name="complete-role"]:checked')?.value;
  const displayName = $("complete-name").value.trim();
  const accepted = $("complete-disclaimer-check").checked;

  if (displayName.length < 2 || displayName.length > 40) {
    return showFeedback(t().errors.shortName, "error");
  }
  if (!accepted) return showFeedback(t().errors.mustAcceptDisclaimer, "error");

  const safeRole = role === "recipient" ? "recipient" : "donor";
  try {
    await setDoc(doc(db, "users", currentAuthUser.uid), {
      uid: currentAuthUser.uid,
      role: safeRole,
      displayName,
      suspended: false,
      acceptedDisclaimerAt: serverTimestamp(),
      createdAt: serverTimestamp()
    });
    await loadUserAndRoute(currentAuthUser);
  } catch (err) {
    showFeedback(t().errors.generic + err.message, "error");
  }
});

$("btn-check-verified").addEventListener("click", async () => {
  clearFeedback();
  if (!auth.currentUser) return;
  try {
    await auth.currentUser.reload();
    // Force refresh ID token so Firestore rules see email_verified == true immediately
    await auth.currentUser.getIdToken(true);
    if (!auth.currentUser.emailVerified) {
      showFeedback(t().errors.notVerifiedYet, "error");
      return;
    }
    await loadUserAndRoute(auth.currentUser);
  } catch (err) {
    showFeedback(t().errors.generic + err.message, "error");
  }
});

$("btn-resend-verification").addEventListener("click", async () => {
  clearFeedback();
  if (!auth.currentUser) return;
  try {
    await sendEmailVerification(auth.currentUser);
    showFeedback(t().success.verifyResent, "success");
  } catch (err) {
    showFeedback(t().errors.generic + err.message, "error");
  }
});

$("update-name-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearFeedback();
  if (!currentAuthUser) return;

  const displayName = $("edit-display-name").value.trim();
  if (displayName.length < 2 || displayName.length > 40) {
    return showFeedback(t().errors.shortName, "error");
  }

  try {
    await updateDoc(doc(db, "users", currentAuthUser.uid), { displayName });
    currentUserProfile.displayName = displayName;
    renderDashboardData();
    showFeedback(t().success.nameUpdated, "success");
  } catch (err) {
    showFeedback(t().errors.generic + err.message, "error");
  }
});

[$("btn-logout"), $("btn-verify-logout"), $("btn-suspended-logout")].forEach((btn) => {
  btn.addEventListener("click", async () => {
    clearFeedback();
    await signOut(auth);
  });
});

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => switchDashboardPanel(btn.dataset.panel));
});

// Initialize
applyLanguage();
onAuthStateChanged(auth, (user) => {
  loadUserAndRoute(user);
});

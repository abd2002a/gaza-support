import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
import { auth, db } from "./firebase-config.js";
import { getSavedLang, setSavedLang, translations } from "./i18n.js";

let currentLang = getSavedLang();
let currentAuthUser = null;
let currentUserProfile = null;
let currentRecipientProfile = null;
let activePanel = "panel-home";
let adminFilterStatus = "pending";
let adminProfilesCache = [];

// Stage 3 state
let approvedProfilesCache = [];
let blockedUsersMap = new Map(); // targetUid -> { blockedUid, label, createdAt }
let chatsListCache = [];
let chatsUnsubscribe = null;
let messagesUnsubscribe = null;
let activeChat = null; // { chatId, donorUid, recipientUid, donorName, recipientAlias, existsInDb }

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
  $("bottom-nav").classList.toggle("hidden", viewKey !== "dashboard");
}

function populateSelectOptions(selectEl, mapObj, includeAll = false) {
  const prev = selectEl.value;
  Array.from(selectEl.options).forEach((opt) => {
    if (includeAll && opt.value === "all") {
      opt.textContent = t().filterAll;
    } else if (mapObj[opt.value]) {
      opt.textContent = mapObj[opt.value];
    }
  });
  if (prev) selectEl.value = prev;
}

function updateStoryCounter() {
  const len = $("prof-story").value.length;
  $("prof-story-count").textContent = `${len} / 1200`;
}

function cleanupListeners() {
  if (chatsUnsubscribe) {
    chatsUnsubscribe();
    chatsUnsubscribe = null;
  }
  if (messagesUnsubscribe) {
    messagesUnsubscribe();
    messagesUnsubscribe = null;
  }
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

  // Stage 2 labels
  $("recipient-status-heading").textContent = dict.recipientStatusHeading;
  $("recipient-admin-note-label").textContent = dict.adminNoteLabel;
  $("profile-privacy-hint").textContent = dict.profilePrivacyHint;
  $("lbl-prof-alias").textContent = dict.profAliasLabel;
  $("lbl-prof-area").textContent = dict.profAreaLabel;
  $("lbl-prof-family").textContent = dict.profFamilyLabel;
  $("lbl-prof-need").textContent = dict.profNeedLabel;
  $("lbl-prof-story").textContent = dict.profStoryLabel;
  $("hint-prof-story").textContent = dict.profStoryHint;
  populateSelectOptions($("prof-area"), dict.areas);
  populateSelectOptions($("prof-need"), dict.needs);
  $("btn-delete-profile-ask").textContent = dict.deleteProfileAskBtn;
  $("delete-profile-confirm-text").textContent = dict.deleteProfileConfirmText;
  $("btn-delete-profile-confirm").textContent = dict.deleteProfileConfirmBtn;
  $("btn-delete-profile-cancel").textContent = dict.deleteProfileCancelBtn;

  $("admin-approvals-title").textContent = dict.adminApprovalsTitle;
  $("btn-admin-refresh").textContent = dict.refreshBtn;
  $("tab-admin-pending").textContent = dict.adminTabPending;
  $("tab-admin-approved").textContent = dict.adminTabApproved;
  $("tab-admin-rejected").textContent = dict.adminTabRejected;

  // Stage 3 labels
  $("browse-title").textContent = dict.browseTitle;
  $("btn-browse-refresh").textContent = dict.refreshBtn;
  $("lbl-filter-area").textContent = dict.filterAreaLabel;
  $("lbl-filter-need").textContent = dict.filterNeedLabel;
  populateSelectOptions($("filter-area"), dict.areas, true);
  populateSelectOptions($("filter-need"), dict.needs, true);
  $("filter-search").placeholder = dict.searchPlaceholder;

  $("chats-title").textContent = dict.chatsTitle;
  $("chats-subtitle").textContent = dict.chatsSubtitle;
  $("btn-chat-back").textContent = dict.chatBackBtn;
  $("chat-safety-note").textContent = dict.chatSafetyNote;
  $("chat-message-input").placeholder = dict.chatMessagePlaceholder;
  $("btn-chat-send").textContent = dict.chatSendBtn;
  $("chat-block-confirm-text").textContent = dict.chatBlockConfirmText;
  $("btn-chat-block-confirm").textContent = dict.chatBlockConfirmBtn;
  $("btn-chat-block-cancel").textContent = dict.deleteProfileCancelBtn;
  $("chat-blocked-text").textContent = dict.chatBlockedBanner;
  $("blocked-list-title").textContent = dict.blockedListTitle;
  $("blocked-list-desc").textContent = dict.blockedListDesc;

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
  $("nav-chats").textContent = dict.navChats;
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

function getStatusBadgeClass(status) {
  if (status === "approved") return "status-badge badge-success";
  if (status === "rejected" || status === "suspended") return "status-badge badge-danger";
  if (status === "pending") return "status-badge badge-warning";
  return "status-badge";
}

function renderRecipientWorkspace() {
  const dict = t();
  const prof = currentRecipientProfile;
  const status = prof ? prof.status : "none";

  $("recipient-status-badge").textContent = dict.profileStatuses[status] || status;
  $("recipient-status-badge").className = getStatusBadgeClass(status);
  $("recipient-status-desc").textContent = dict.profileStatusDescs[status] || "";

  if (prof && prof.adminNote) {
    $("recipient-admin-note-text").textContent = prof.adminNote;
    $("recipient-admin-note-box").classList.remove("hidden");
  } else {
    $("recipient-admin-note-box").classList.add("hidden");
  }

  if (prof) {
    $("profile-form-heading").textContent = dict.profileFormEditTitle;
    $("btn-save-profile").textContent = dict.saveProfileEditBtn;
    $("prof-alias").value = prof.displayAlias || "";
    $("prof-area").value = prof.area || "gaza_city";
    $("prof-family").value = prof.familySize ?? 1;
    $("prof-need").value = prof.needCategory || "food";
    $("prof-story").value = prof.story || "";
    $("delete-profile-zone").classList.remove("hidden");
  } else {
    $("profile-form-heading").textContent = dict.profileFormCreateTitle;
    $("btn-save-profile").textContent = dict.saveProfileCreateBtn;
    $("prof-alias").value = currentUserProfile?.displayName || "";
    $("prof-area").value = "gaza_city";
    $("prof-family").value = 4;
    $("prof-need").value = "food";
    $("prof-story").value = "";
    $("delete-profile-zone").classList.add("hidden");
    $("delete-profile-confirm-box").classList.add("hidden");
  }
  updateStoryCounter();
}

function renderAdminProfilesList() {
  const dict = t();
  const container = $("admin-profiles-list");
  container.innerHTML = "";

  if (!adminProfilesCache.length) {
    const empty = document.createElement("p");
    empty.className = "muted-text";
    empty.textContent = dict.adminEmptyList;
    container.appendChild(empty);
    return;
  }

  adminProfilesCache.forEach((prof) => {
    const card = document.createElement("article");
    card.className = "sub-card";

    const header = document.createElement("div");
    header.className = "card-header-row";

    const title = document.createElement("strong");
    title.textContent = prof.displayAlias;

    const badge = document.createElement("span");
    badge.className = getStatusBadgeClass(prof.status);
    badge.textContent = dict.profileStatuses[prof.status] || prof.status;

    header.append(title, badge);

    const chips = document.createElement("div");
    chips.className = "meta-chips";

    const areaChip = document.createElement("span");
    areaChip.className = "meta-chip";
    areaChip.textContent = dict.areas[prof.area] || prof.area;

    const needChip = document.createElement("span");
    needChip.className = "meta-chip";
    needChip.textContent = dict.needs[prof.needCategory] || prof.needCategory;

    const famChip = document.createElement("span");
    famChip.className = "meta-chip";
    famChip.textContent = `${dict.familyCountLabel} ${prof.familySize}`;

    chips.append(areaChip, needChip, famChip);

    const story = document.createElement("p");
    story.className = "story-preview";
    story.textContent = prof.story;

    const uidMeta = document.createElement("p");
    uidMeta.className = "mono-text muted-text";
    uidMeta.textContent = `UID: ${prof.uid}`;

    const noteField = document.createElement("div");
    noteField.className = "field";
    const noteInput = document.createElement("input");
    noteInput.type = "text";
    noteInput.maxLength = 300;
    noteInput.placeholder = dict.adminNotePlaceholder;
    noteInput.value = prof.adminNote || "";
    noteField.appendChild(noteInput);

    const btnRow = document.createElement("div");
    btnRow.className = "btn-row-2";

    const approveBtn = document.createElement("button");
    approveBtn.type = "button";
    approveBtn.className = "btn btn-primary";
    approveBtn.textContent = dict.approveBtn;
    approveBtn.disabled = prof.status === "approved";
    approveBtn.addEventListener("click", () =>
      reviewProfile(prof.uid, "approved", noteInput.value, prof.updatedAt, approveBtn, rejectBtn)
    );

    const rejectBtn = document.createElement("button");
    rejectBtn.type = "button";
    rejectBtn.className = "btn btn-danger-outline";
    rejectBtn.textContent = prof.status === "rejected" ? dict.setPendingBtn : dict.rejectBtn;
    const nextRejectStatus = prof.status === "rejected" ? "pending" : "rejected";
    rejectBtn.addEventListener("click", () =>
      reviewProfile(prof.uid, nextRejectStatus, noteInput.value, prof.updatedAt, approveBtn, rejectBtn)
    );

    btnRow.append(approveBtn, rejectBtn);
    card.append(header, chips, story, uidMeta, noteField, btnRow);
    container.appendChild(card);
  });
}

// --- Stage 3: Donor Browsing ---
function renderApprovedProfiles() {
  const dict = t();
  const container = $("approved-profiles-list");
  container.innerHTML = "";

  const areaVal = $("filter-area").value || "all";
  const needVal = $("filter-need").value || "all";
  const term = $("filter-search").value.trim().toLowerCase();

  const filtered = approvedProfilesCache.filter((prof) => {
    if (blockedUsersMap.has(prof.uid)) return false;
    if (areaVal !== "all" && prof.area !== areaVal) return false;
    if (needVal !== "all" && prof.needCategory !== needVal) return false;
    if (term) {
      const hay = `${prof.displayAlias} ${prof.story}`.toLowerCase();
      if (!hay.includes(term)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "muted-text";
    empty.textContent = dict.browseEmpty;
    container.appendChild(empty);
    return;
  }

  filtered.forEach((prof) => {
    const card = document.createElement("article");
    card.className = "sub-card";

    const header = document.createElement("div");
    header.className = "card-header-row";
    const title = document.createElement("strong");
    title.textContent = prof.displayAlias;
    header.appendChild(title);

    const chips = document.createElement("div");
    chips.className = "meta-chips";

    const areaChip = document.createElement("span");
    areaChip.className = "meta-chip";
    areaChip.textContent = dict.areas[prof.area] || prof.area;

    const needChip = document.createElement("span");
    needChip.className = "meta-chip";
    needChip.textContent = dict.needs[prof.needCategory] || prof.needCategory;

    const famChip = document.createElement("span");
    famChip.className = "meta-chip";
    famChip.textContent = `${dict.familyCountLabel} ${prof.familySize}`;

    chips.append(areaChip, needChip, famChip);

    const story = document.createElement("p");
    story.className = "story-preview";
    story.textContent = prof.story;

    const btnRow = document.createElement("div");
    btnRow.className = "btn-row-2";

    const chatBtn = document.createElement("button");
    chatBtn.type = "button";
    chatBtn.className = "btn btn-primary";
    chatBtn.textContent = dict.startChatBtn;
    chatBtn.addEventListener("click", () => openChatWithRecipient(prof));

    const blockBtn = document.createElement("button");
    blockBtn.type = "button";
    blockBtn.className = "btn btn-danger-outline";
    blockBtn.textContent = dict.blockBtn;
    blockBtn.addEventListener("click", async () => {
      blockBtn.disabled = true;
      await blockUser(prof.uid, prof.displayAlias);
      blockBtn.disabled = false;
    });

    btnRow.append(chatBtn, blockBtn);
    card.append(header, chips, story, btnRow);
    container.appendChild(card);
  });
}

// --- Stage 3: Blocking ---
async function loadBlockedUsers() {
  if (!currentAuthUser || currentUserProfile?.role === "admin") {
    blockedUsersMap.clear();
    return;
  }
  const snap = await getDocs(collection(db, "users", currentAuthUser.uid, "blocked"));
  blockedUsersMap.clear();
  snap.forEach((d) => {
    blockedUsersMap.set(d.id, d.data());
  });
  renderBlockedUsersList();
}

function renderBlockedUsersList() {
  const dict = t();
  const container = $("blocked-users-list");
  container.innerHTML = "";

  if (!blockedUsersMap.size) {
    const empty = document.createElement("p");
    empty.className = "muted-text";
    empty.textContent = dict.blockedEmpty;
    container.appendChild(empty);
    return;
  }

  blockedUsersMap.forEach((entry, targetUid) => {
    const row = document.createElement("div");
    row.className = "blocked-row";

    const name = document.createElement("strong");
    name.textContent = entry.label || targetUid;

    const unblockBtn = document.createElement("button");
    unblockBtn.type = "button";
    unblockBtn.className = "btn-mini";
    unblockBtn.textContent = dict.unblockBtn;
    unblockBtn.addEventListener("click", async () => {
      unblockBtn.disabled = true;
      await unblockUser(targetUid);
    });

    row.append(name, unblockBtn);
    container.appendChild(row);
  });
}

async function blockUser(targetUid, rawLabel) {
  clearFeedback();
  if (!currentAuthUser || targetUid === currentAuthUser.uid) return;
  const label = (rawLabel || "User").trim().slice(0, 40) || "User";
  try {
    await setDoc(doc(db, "users", currentAuthUser.uid, "blocked", targetUid), {
      blockedUid: targetUid,
      label,
      createdAt: serverTimestamp()
    });
    blockedUsersMap.set(targetUid, { blockedUid: targetUid, label });
    renderBlockedUsersList();
    if (currentUserProfile?.role === "donor") {
      renderApprovedProfiles();
    }
    renderChatsInbox();
    if (activeChat) {
      updateChatRoomBlockUI();
    }
    showFeedback(t().success.userBlocked, "success");
  } catch (err) {
    showFeedback(t().errors.generic + err.message, "error");
  }
}

async function unblockUser(targetUid) {
  clearFeedback();
  if (!currentAuthUser) return;
  try {
    await deleteDoc(doc(db, "users", currentAuthUser.uid, "blocked", targetUid));
    blockedUsersMap.delete(targetUid);
    renderBlockedUsersList();
    if (currentUserProfile?.role === "donor") {
      renderApprovedProfiles();
    }
    renderChatsInbox();
    if (activeChat) {
      updateChatRoomBlockUI();
    }
    showFeedback(t().success.userUnblocked, "success");
  } catch (err) {
    showFeedback(t().errors.generic + err.message, "error");
  }
}

// --- Stage 3: Chats & Messaging ---
function getPeerInfo(chat) {
  const isMeDonor = currentAuthUser?.uid === chat.donorUid;
  return {
    peerUid: isMeDonor ? chat.recipientUid : chat.donorUid,
    peerName: isMeDonor ? chat.recipientAlias : chat.donorName,
    peerRoleLabel: isMeDonor ? t().roleLabels.recipient : t().roleLabels.donor
  };
}

function subscribeToUserChats() {
  if (chatsUnsubscribe) {
    chatsUnsubscribe();
    chatsUnsubscribe = null;
  }
  if (!currentAuthUser || currentUserProfile?.role === "admin") return;

  const q = query(
    collection(db, "chats"),
    where("participants", "array-contains", currentAuthUser.uid)
  );
  chatsUnsubscribe = onSnapshot(
    q,
    (snap) => {
      const rows = [];
      snap.forEach((d) => rows.push({ chatId: d.id, ...d.data() }));
      rows.sort((a, b) => {
        const aMs = a.lastMessageAt?.toMillis ? a.lastMessageAt.toMillis() : 0;
        const bMs = b.lastMessageAt?.toMillis ? b.lastMessageAt.toMillis() : 0;
        return bMs - aMs;
      });
      chatsListCache = rows;
      renderChatsInbox();
    },
    (err) => {
      showFeedback(t().errors.generic + err.message, "error");
    }
  );
}

function renderChatsInbox() {
  const dict = t();
  const container = $("chat-list");
  container.innerHTML = "";

  if (!chatsListCache.length) {
    const empty = document.createElement("p");
    empty.className = "muted-text";
    empty.textContent = dict.chatsEmpty;
    container.appendChild(empty);
    return;
  }

  chatsListCache.forEach((chat) => {
    const { peerUid, peerName, peerRoleLabel } = getPeerInfo(chat);
    const isBlocked = blockedUsersMap.has(peerUid);

    const item = document.createElement("button");
    item.type = "button";
    item.className = "chat-inbox-item";

    const top = document.createElement("div");
    top.className = "chat-inbox-top";

    const title = document.createElement("strong");
    title.textContent = `${peerName} (${peerRoleLabel})`;

    top.appendChild(title);
    if (isBlocked) {
      const b = document.createElement("span");
      b.className = "status-badge badge-danger";
      b.textContent = dict.blockedBadge;
      top.appendChild(b);
    }

    const preview = document.createElement("span");
    preview.className = "chat-last-msg";
    preview.textContent = chat.lastMessage || dict.chatNoMessagesYet;

    item.append(top, preview);
    item.addEventListener("click", () => {
      openChatRoom({ ...chat, existsInDb: true });
    });
    container.appendChild(item);
  });
}

function updateChatRoomBlockUI() {
  if (!activeChat) return;
  const dict = t();
  const { peerUid, peerName, peerRoleLabel } = getPeerInfo(activeChat);
  const blocked = blockedUsersMap.has(peerUid);

  $("chat-peer-name").textContent = peerName;
  $("chat-peer-role").textContent = peerRoleLabel;
  $("btn-chat-block-toggle").textContent = blocked ? dict.unblockBtn : dict.blockBtn;
  $("chat-block-confirm-box").classList.add("hidden");
  $("chat-blocked-banner").classList.toggle("hidden", !blocked);
  $("chat-send-form").classList.toggle("hidden", blocked);
}

async function openChatWithRecipient(prof) {
  clearFeedback();
  if (!currentAuthUser || currentUserProfile?.role !== "donor") return;

  const chatId = `${currentAuthUser.uid}_${prof.uid}`;
  let chatObj = {
    chatId,
    participants: [currentAuthUser.uid, prof.uid],
    donorUid: currentAuthUser.uid,
    recipientUid: prof.uid,
    donorName: currentUserProfile.displayName,
    recipientAlias: prof.displayAlias,
    existsInDb: false
  };

  try {
    const existing = await getDoc(doc(db, "chats", chatId));
    if (existing.exists()) {
      chatObj = { chatId, ...existing.data(), existsInDb: true };
    }
  } catch (err) {
    return showFeedback(t().errors.generic + err.message, "error");
  }

  switchDashboardPanel("panel-chats");
  openChatRoom(chatObj);
}

function openChatRoom(chatObj) {
  activeChat = chatObj;
  $("chat-inbox-view").classList.add("hidden");
  $("chat-room-view").classList.remove("hidden");
  $("chat-message-input").value = "";
  updateChatRoomBlockUI();

  if (messagesUnsubscribe) {
    messagesUnsubscribe();
    messagesUnsubscribe = null;
  }

  const msgBox = $("chat-messages-box");
  msgBox.innerHTML = "";

  if (!chatObj.existsInDb) {
    const p = document.createElement("p");
    p.className = "muted-text";
    p.textContent = t().chatNoMessagesYet;
    msgBox.appendChild(p);
    return;
  }

  const q = query(
    collection(db, "chats", chatObj.chatId, "messages"),
    orderBy("createdAt", "asc")
  );
  messagesUnsubscribe = onSnapshot(
    q,
    (snap) => {
      msgBox.innerHTML = "";
      if (snap.empty) {
        const p = document.createElement("p");
        p.className = "muted-text";
        p.textContent = t().chatNoMessagesYet;
        msgBox.appendChild(p);
        return;
      }
      snap.forEach((d) => {
        const m = d.data();
        const isMine = m.senderUid === currentAuthUser?.uid;
        const bubble = document.createElement("div");
        bubble.className = `msg-bubble ${isMine ? "msg-mine" : "msg-theirs"}`;
        bubble.textContent = m.text;

        const meta = document.createElement("span");
        meta.className = "msg-meta";
        const timeStr = m.createdAt?.toDate
          ? m.createdAt.toDate().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
          : "...";
        meta.textContent = `${m.senderName} • ${timeStr}`;

        bubble.appendChild(meta);
        msgBox.appendChild(bubble);
      });
      msgBox.scrollTop = msgBox.scrollHeight;
    },
    (err) => {
      showFeedback(t().errors.generic + err.message, "error");
    }
  );
}

function closeChatRoom() {
  if (messagesUnsubscribe) {
    messagesUnsubscribe();
    messagesUnsubscribe = null;
  }
  activeChat = null;
  $("chat-room-view").classList.add("hidden");
  $("chat-inbox-view").classList.remove("hidden");
}

// --- Data Loaders ---
async function loadRecipientProfile() {
  if (!currentAuthUser) return;
  const snap = await getDoc(doc(db, "profiles", currentAuthUser.uid));
  currentRecipientProfile = snap.exists() ? snap.data() : null;
  renderRecipientWorkspace();
}

async function loadAdminProfiles() {
  const q = query(collection(db, "profiles"), where("status", "==", adminFilterStatus));
  const snap = await getDocs(q);
  const rows = [];
  snap.forEach((d) => rows.push(d.data()));
  rows.sort((a, b) => {
    const aMs = a.updatedAt?.toMillis ? a.updatedAt.toMillis() : 0;
    const bMs = b.updatedAt?.toMillis ? b.updatedAt.toMillis() : 0;
    return bMs - aMs;
  });
  adminProfilesCache = rows;
  renderAdminProfilesList();
}

async function loadApprovedProfiles() {
  const q = query(collection(db, "profiles"), where("status", "==", "approved"));
  const snap = await getDocs(q);
  const rows = [];
  snap.forEach((d) => rows.push(d.data()));
  rows.sort((a, b) => {
    const aMs = a.updatedAt?.toMillis ? a.updatedAt.toMillis() : 0;
    const bMs = b.updatedAt?.toMillis ? b.updatedAt.toMillis() : 0;
    return bMs - aMs;
  });
  approvedProfilesCache = rows;
  renderApprovedProfiles();
}

async function reviewProfile(targetUid, newStatus, rawNote, expectedUpdatedAt, btnA, btnB) {
  clearFeedback();
  const adminNote = rawNote.trim();
  if (adminNote.length > 300) {
    return showFeedback(t().errors.adminNoteTooLong, "error");
  }
  if (!expectedUpdatedAt) {
    showFeedback(t().errors.profileChangedConflict, "error");
    await loadAdminProfiles();
    return;
  }

  btnA.disabled = true;
  btnB.disabled = true;
  try {
    await updateDoc(doc(db, "profiles", targetUid), {
      status: newStatus,
      adminNote,
      reviewedBy: currentAuthUser.uid,
      reviewedAt: serverTimestamp(),
      reviewedVersion: expectedUpdatedAt
    });
    showFeedback(t().success.adminUpdated, "success");
    await loadAdminProfiles();
  } catch (err) {
    if (err.code === "permission-denied") {
      showFeedback(t().errors.profileChangedConflict, "error");
      await loadAdminProfiles();
      return;
    }
    showFeedback(t().errors.generic + err.message, "error");
    btnA.disabled = false;
    btnB.disabled = false;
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

  $("recipient-workspace").classList.toggle("hidden", role !== "recipient");
  $("admin-workspace").classList.toggle("hidden", role !== "admin");
  $("donor-workspace").classList.toggle("hidden", role !== "donor");

  const canChat = role === "donor" || role === "recipient";
  $("nav-chats").classList.toggle("hidden", !canChat);
  $("blocked-users-card").classList.toggle("hidden", !canChat);

  if (!canChat && activePanel === "panel-chats") {
    activePanel = "panel-home";
  }

  if (role === "recipient") {
    renderRecipientWorkspace();
  } else if (role === "admin") {
    renderAdminProfilesList();
  } else if (role === "donor") {
    renderApprovedProfiles();
  }

  if (canChat) {
    renderChatsInbox();
    renderBlockedUsersList();
    if (activeChat) updateChatRoomBlockUI();
  }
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
  if (panelId !== "panel-chats" && activeChat) {
    closeChatRoom();
  }
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("hidden", panel.id !== panelId);
  });
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.panel === panelId);
  });
}

async function loadUserAndRoute(user) {
  cleanupListeners();
  closeChatRoom();
  currentAuthUser = user;
  currentUserProfile = null;
  currentRecipientProfile = null;
  adminProfilesCache = [];
  approvedProfilesCache = [];
  blockedUsersMap.clear();
  chatsListCache = [];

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

    if (currentUserProfile.role === "recipient") {
      await Promise.all([loadRecipientProfile(), loadBlockedUsers()]);
      subscribeToUserChats();
    } else if (currentUserProfile.role === "donor") {
      await loadBlockedUsers();
      await loadApprovedProfiles();
      subscribeToUserChats();
    } else if (currentUserProfile.role === "admin") {
      await loadAdminProfiles();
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
    return showFeedback(t().errors.enterEmailForReset, "error");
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
    await auth.currentUser.getIdToken(true);
    if (!auth.currentUser.emailVerified) {
      return showFeedback(t().errors.notVerifiedYet, "error");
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

// Stage 2: Recipient Profile Create/Update/Delete
$("prof-story").addEventListener("input", updateStoryCounter);

$("recipient-profile-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearFeedback();
  if (!currentAuthUser || currentUserProfile?.role !== "recipient") return;

  const displayAlias = $("prof-alias").value.trim();
  const area = $("prof-area").value;
  const familySize = Number.parseInt($("prof-family").value, 10);
  const needCategory = $("prof-need").value;
  const story = $("prof-story").value.trim();

  if (displayAlias.length < 2 || displayAlias.length > 40) {
    return showFeedback(t().errors.invalidAlias, "error");
  }
  if (!Number.isInteger(familySize) || familySize < 1 || familySize > 30) {
    return showFeedback(t().errors.invalidFamilySize, "error");
  }
  if (story.length < 20 || story.length > 1200) {
    return showFeedback(t().errors.invalidStory, "error");
  }

  const btn = $("btn-save-profile");
  btn.disabled = true;
  const profileRef = doc(db, "profiles", currentAuthUser.uid);

  try {
    if (!currentRecipientProfile) {
      await setDoc(profileRef, {
        uid: currentAuthUser.uid,
        displayAlias,
        area,
        familySize,
        needCategory,
        story,
        status: "pending",
        adminNote: "",
        reviewedBy: null,
        reviewedAt: null,
        reviewedVersion: null,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } else {
      await updateDoc(profileRef, {
        displayAlias,
        area,
        familySize,
        needCategory,
        story,
        status: "pending",
        adminNote: "",
        reviewedBy: null,
        reviewedAt: null,
        reviewedVersion: null,
        updatedAt: serverTimestamp()
      });
    }
    await loadRecipientProfile();
    showFeedback(t().success.profileSaved, "success");
  } catch (err) {
    showFeedback(t().errors.generic + err.message, "error");
  } finally {
    btn.disabled = false;
  }
});

$("btn-delete-profile-ask").addEventListener("click", () => {
  $("delete-profile-confirm-box").classList.remove("hidden");
});

$("btn-delete-profile-cancel").addEventListener("click", () => {
  $("delete-profile-confirm-box").classList.add("hidden");
});

$("btn-delete-profile-confirm").addEventListener("click", async () => {
  clearFeedback();
  if (!currentAuthUser) return;
  const btn = $("btn-delete-profile-confirm");
  btn.disabled = true;
  try {
    await deleteDoc(doc(db, "profiles", currentAuthUser.uid));
    currentRecipientProfile = null;
    renderRecipientWorkspace();
    showFeedback(t().success.profileDeleted, "success");
  } catch (err) {
    showFeedback(t().errors.generic + err.message, "error");
  } finally {
    btn.disabled = false;
  }
});

// Stage 2: Admin Queue Controls
document.querySelectorAll("[data-admin-status]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    clearFeedback();
    adminFilterStatus = btn.dataset.adminStatus;
    document.querySelectorAll("[data-admin-status]").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });
    try {
      await loadAdminProfiles();
    } catch (err) {
      showFeedback(t().errors.generic + err.message, "error");
    }
  });
});

$("btn-admin-refresh").addEventListener("click", async () => {
  clearFeedback();
  try {
    await loadAdminProfiles();
  } catch (err) {
    showFeedback(t().errors.generic + err.message, "error");
  }
});

// Stage 3: Browse Filters & Refresh
$("btn-browse-refresh").addEventListener("click", async () => {
  clearFeedback();
  try {
    await loadApprovedProfiles();
  } catch (err) {
    showFeedback(t().errors.generic + err.message, "error");
  }
});

$("filter-area").addEventListener("change", renderApprovedProfiles);
$("filter-need").addEventListener("change", renderApprovedProfiles);
$("filter-search").addEventListener("input", renderApprovedProfiles);

// Stage 3: Chat Room Controls
$("btn-chat-back").addEventListener("click", closeChatRoom);

$("btn-chat-block-toggle").addEventListener("click", () => {
  if (!activeChat) return;
  const { peerUid, peerName } = getPeerInfo(activeChat);
  if (blockedUsersMap.has(peerUid)) {
    unblockUser(peerUid);
  } else {
    $("chat-block-confirm-box").classList.remove("hidden");
    $("btn-chat-block-confirm").dataset.targetUid = peerUid;
    $("btn-chat-block-confirm").dataset.targetName = peerName;
  }
});

$("btn-chat-block-cancel").addEventListener("click", () => {
  $("chat-block-confirm-box").classList.add("hidden");
});

$("btn-chat-block-confirm").addEventListener("click", async () => {
  const targetUid = $("btn-chat-block-confirm").dataset.targetUid;
  const targetName = $("btn-chat-block-confirm").dataset.targetName;
  $("chat-block-confirm-box").classList.add("hidden");
  await blockUser(targetUid, targetName);
});

$("chat-send-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearFeedback();
  if (!activeChat || !currentAuthUser || !currentUserProfile) return;

  const text = $("chat-message-input").value.trim();
  if (text.length < 1 || text.length > 1000) {
    return showFeedback(t().errors.emptyMessage, "error");
  }

  const sendBtn = $("btn-chat-send");
  sendBtn.disabled = true;

  const chatRef = doc(db, "chats", activeChat.chatId);
  const preview = Array.from(text).slice(0, 140).join("");
  const senderName = Array.from(currentUserProfile.displayName || "User").slice(0, 40).join("");

  try {
    if (!activeChat.existsInDb) {
      await setDoc(chatRef, {
        participants: [activeChat.donorUid, activeChat.recipientUid],
        donorUid: activeChat.donorUid,
        recipientUid: activeChat.recipientUid,
        donorName: activeChat.donorName.slice(0, 40),
        recipientAlias: activeChat.recipientAlias.slice(0, 40),
        lastMessage: preview,
        lastMessageAt: serverTimestamp(),
        createdAt: serverTimestamp()
      });
      await addDoc(collection(db, "chats", activeChat.chatId, "messages"), {
        senderUid: currentAuthUser.uid,
        senderName,
        text,
        createdAt: serverTimestamp()
      });
      activeChat.existsInDb = true;
      openChatRoom(activeChat);
    } else {
      const batch = writeBatch(db);
      const newMsgRef = doc(collection(db, "chats", activeChat.chatId, "messages"));
      batch.set(newMsgRef, {
        senderUid: currentAuthUser.uid,
        senderName,
        text,
        createdAt: serverTimestamp()
      });
      batch.update(chatRef, {
        lastMessage: preview,
        lastMessageAt: serverTimestamp()
      });
      await batch.commit();
    }
    $("chat-message-input").value = "";
  } catch (err) {
    if (err.code === "permission-denied") {
      showFeedback(t().errors.chatBlockedOrDenied, "error");
    } else {
      showFeedback(t().errors.generic + err.message, "error");
    }
  } finally {
    sendBtn.disabled = false;
  }
});

[$("btn-logout"), $("btn-verify-logout"), $("btn-suspended-logout")].forEach((btn) => {
  btn.addEventListener("click", async () => {
    clearFeedback();
    cleanupListeners();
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

(function () {
  "use strict";

  const STORAGE_KEY = "repeti_ci_demo_v2";
  const CATALOG = window.REPETI_CATALOG;
  const CLASS_GROUPS = CATALOG.groups;
  const SUBJECTS_BY_CLASS = CATALOG.subjectsByClass;
  function makeDemoOfferings(classes, subjects) {
    return classes.reduce(function (offers, className) {
      (SUBJECTS_BY_CLASS[className] || []).forEach(function (subject) {
        if (subjects.indexOf(subject) !== -1) offers.push({ className: className, subject: subject });
      });
      return offers;
    }, []);
  }
  const DEMO_PROFILES = [
    { id: "demo-awa", name: "Awa K.", initials: "AK", classes: ["CP1", "CP2", "CE1", "CE2", "CM1", "CM2", "6e", "5e"], offerings: [], zone: "Cocody", experience: "4 ans", rate: 30000, availability: "Après l’école", bio: "Une méthode progressive, avec des exercices adaptés au rythme de l’élève.", status: "Profil fictif", demo: true },
    { id: "demo-kouame", name: "Kouamé D.", initials: "KD", classes: ["CE2", "CM1", "CM2", "6e", "5e", "4e"], offerings: [], zone: "Yopougon", experience: "3 ans", rate: 25000, availability: "Mercredi et samedi", bio: "Accompagnement régulier pour renforcer la compréhension et la confiance.", status: "Profil fictif", demo: true },
    { id: "demo-mariam", name: "Mariam S.", initials: "MS", classes: ["4e", "3e", "2nde C", "1ère D", "Terminale D"], offerings: [], zone: "Marcory", experience: "5 ans", rate: 40000, availability: "Week-end", bio: "Reprise des notions et préparation aux évaluations avec un suivi structuré.", status: "Profil fictif", demo: true }
  ];
  DEMO_PROFILES[0].offerings = makeDemoOfferings(DEMO_PROFILES[0].classes, ["Mathématiques", "Français"]);
  DEMO_PROFILES[1].offerings = makeDemoOfferings(DEMO_PROFILES[1].classes, ["Français", "Anglais"]);
  DEMO_PROFILES[2].offerings = makeDemoOfferings(DEMO_PROFILES[2].classes, ["Mathématiques", "Physique-Chimie", "SVT"]);
  DEMO_PROFILES.forEach(function (profile) {
    profile.subjects = Array.from(new Set(profile.offerings.map(function (offer) { return offer.subject; })));
  });
  const LABELS = { home: "Accueil", directory: "Profils de démo", parent: "Parcours parent", tutor: "Parcours répétiteur", admin: "Administration" };

  function readState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        requests: Array.isArray(parsed.requests) ? parsed.requests : [],
        tutors: Array.isArray(parsed.tutors) ? parsed.tutors : [],
        interests: Array.isArray(parsed.interests) ? parsed.interests : [],
        bannerDismissed: Boolean(parsed.bannerDismissed)
      };
    } catch (_) {
      return { requests: [], tutors: [], interests: [], bannerDismissed: false };
    }
  }

  let state = readState();
  let activeFilters = { subject: "", level: "", zone: "" };
  let toastTimer = null;

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (_) { showToast("Le navigateur ne permet pas d’enregistrer cette démonstration."); }
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function money(value) {
    const number = Number(value || 0);
    return number ? new Intl.NumberFormat("fr-FR").format(number) + " F" : "À discuter";
  }

  function allProfiles() { return DEMO_PROFILES.concat(state.tutors); }
  function isListable(profile) { return profile.demo === true || profile.verificationStatus === "verified"; }
  function profileOffers(profile, className, subject) {
    return Array.isArray(profile.offerings) && profile.offerings.some(function (offer) {
      return offer.className === className && offer.subject === subject;
    });
  }
  function initials(name) {
    return String(name || "R").trim().split(/\s+/).slice(0, 2).map(function (part) { return part.charAt(0).toUpperCase(); }).join("") || "R";
  }

  function profileCard(profile) {
    const tags = (profile.subjects || []).slice(0, 3).map(function (subject) { return "<span class='subject-tag'>" + escapeHtml(subject) + "</span>"; }).join("");
    const levels = (profile.classes || profile.levels || []).join(" · ");
    const safeStatus = profile.demo ? "Profil fictif" : (profile.status || "À examiner");
    return "<article class='profile-card'>" +
      "<div class='profile-top'><span class='profile-avatar'>" + escapeHtml(profile.initials || initials(profile.name)) + "</span><div class='profile-name'><h3>" + escapeHtml(profile.name) + "</h3><span>" + escapeHtml(levels) + "</span></div><span class='profile-badge'>" + escapeHtml(safeStatus) + "</span></div>" +
      "<div class='profile-subjects'>" + tags + "</div>" +
      "<div class='profile-meta'><span><i>⌖</i>" + escapeHtml(profile.zone) + "</span><span><i>◷</i>" + escapeHtml(profile.experience || "Expérience à préciser") + "</span><span><i>▦</i>" + escapeHtml(profile.availability || "À convenir") + "</span><span><i>✓</i>" + (profile.demo ? "Exemple fictif" : "Vérification à effectuer") + "</span></div>" +
      "<div class='profile-bottom'><span><small class='rate-label'>TARIF INDICATIF</small><b class='rate-value'>" + escapeHtml(money(profile.rate)) + " <small>/ mois</small></b></span><button class='profile-action' data-action='profile-details' data-id='" + escapeHtml(profile.id) + "'>Voir le profil</button></div>" +
      "</article>";
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    const messageNode = document.getElementById("toast-message");
    if (!toast || !messageNode) return;
    messageNode.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove("show"); }, 4200);
  }

  function showView(view) {
    if (!LABELS[view]) return;
    document.querySelectorAll(".page[data-page]").forEach(function (page) {
      const active = page.dataset.page === view;
      page.hidden = !active;
      page.classList.toggle("active", active);
    });
    document.querySelectorAll("[data-view]").forEach(function (button) {
      button.classList.toggle("active", button.dataset.view === view);
    });
    const crumb = document.getElementById("current-crumb");
    if (crumb) crumb.textContent = LABELS[view];
    window.scrollTo({ top: 0, behavior: "smooth" });
    renderAll();
  }

  function matchProfiles(request) {
    const requestedSubjects = request.subjects || [];
    return allProfiles().filter(isListable).map(function (profile) {
      const matchedSubjects = requestedSubjects.filter(function (subject) { return profileOffers(profile, request.level, subject); });
      let score = 0;
      score += matchedSubjects.length * 4;
      if (profile.zone === request.zone) score += 2;
      if (request.budget && Number(profile.rate) && Number(profile.rate) <= Number(request.budget)) score += 1;
      return { profile: profile, score: score, matchedSubjects: matchedSubjects };
    }).filter(function (item) { return item.matchedSubjects.length > 0; }).sort(function (a, b) { return b.score - a.score; }).slice(0, 3).map(function (item) { return item.profile; });
  }

  function renderProfiles(container, profiles) {
    if (!container) return;
    container.innerHTML = profiles.length ? profiles.map(profileCard).join("") : "";
  }

  function renderDirectory() {
    const container = document.getElementById("directory-profiles");
    const empty = document.getElementById("directory-empty");
    if (!container || !empty) return;
    const profiles = allProfiles().filter(function (profile) {
      if (!isListable(profile)) return false;
      const classNames = activeFilters.level ? [activeFilters.level] : (profile.classes || []);
      const classMatch = !activeFilters.level || classNames.indexOf(activeFilters.level) !== -1;
      const subjectMatch = !activeFilters.subject || classNames.some(function (className) { return profileOffers(profile, className, activeFilters.subject); });
      return classMatch && subjectMatch && (!activeFilters.zone || profile.zone === activeFilters.zone);
    });
    renderProfiles(container, profiles);
    empty.hidden = profiles.length > 0;
    const count = document.getElementById("directory-count");
    if (count) count.textContent = String(profiles.length).padStart(2, "0") + (profiles.length === 1 ? " profil fictif" : " profils fictifs");
  }

  function renderRequests() {
    const parentList = document.getElementById("parent-request-list");
    const adminRequests = document.getElementById("admin-requests");
    if (parentList) {
      if (!state.requests.length && !state.interests.length) {
        parentList.innerHTML = "<div class='request-empty'><span>▤</span><span><b>Aucune demande pour le moment</b><small>Les demandes créées dans cette démonstration apparaîtront ici.</small></span></div>";
      } else {
        const rows = state.requests.map(function (item) {
          const subjects = (item.subjects || []).join(", ");
          return "<div class='request-row'><span class='request-symbol'>＋</span><span class='request-detail'><b>" + escapeHtml(item.level) + " · " + escapeHtml(item.zone) + "</b><small>" + escapeHtml(subjects) + " · " + escapeHtml(item.createdAt) + "</small></span><span class='status-pill " + (item.status === "Nouvelle demande" ? "status-new" : "") + "'>" + escapeHtml(item.status) + "</span></div>";
        });
        const interestRows = state.interests.map(function (item) {
          const profile = allProfiles().find(function (candidate) { return candidate.id === item.profileId; });
          return "<div class='request-row'><span class='request-symbol'>◎</span><span class='request-detail'><b>Entretien demandé · " + escapeHtml(profile ? profile.name : "Profil") + "</b><small>Intérêt enregistré dans cette démo</small></span><span class='status-pill status-new'>" + escapeHtml(item.status) + "</span></div>";
        });
        parentList.innerHTML = rows.concat(interestRows).join("");
      }
    }
    if (adminRequests) {
      const entries = state.requests.map(function (item) { return { type: "request", id: item.id, title: item.level + " · " + item.zone, detail: (item.subjects || []).join(", "), status: item.status }; }).concat(state.interests.map(function (item) {
        const profile = allProfiles().find(function (candidate) { return candidate.id === item.profileId; });
        return { type: "interest", id: item.id, title: "Entretien · " + (profile ? profile.name : "Profil"), detail: "Demande d’un parent", status: item.status };
      }));
      if (!entries.length) adminRequests.innerHTML = "<div class='admin-empty'><span>＋</span>Aucune demande enregistrée dans cette démo.</div>";
      else adminRequests.innerHTML = entries.map(function (item) {
        const isPending = item.status === "Nouvelle demande" || item.status === "Entretien demandé";
        return "<div class='admin-row'><span class='admin-row-avatar'>" + (item.type === "request" ? "＋" : "◎") + "</span><span class='admin-row-info'><b>" + escapeHtml(item.title) + "</b><small>" + escapeHtml(item.detail || "Détail à convenir") + " · " + escapeHtml(item.status) + "</small></span><button class='approve-button " + (!isPending ? "approved" : "") + "' data-action='admin-request-update' data-type='" + item.type + "' data-id='" + escapeHtml(item.id) + "'>" + (isPending ? "Traiter" : "Consulté") + "</button></div>";
      }).join("");
    }
  }

  function renderTutors() {
    const tutorList = document.getElementById("tutor-profile-list");
    const adminList = document.getElementById("admin-tutors");
    if (tutorList) {
      if (!state.tutors.length) tutorList.innerHTML = "<div class='request-empty'><span>♧</span><span><b>Aucun profil créé dans cette démo</b><small>Un profil de test ajouté ici apparaîtra dans l’espace d’administration.</small></span></div>";
      else tutorList.innerHTML = state.tutors.map(function (profile) {
        return "<div class='request-row'><span class='profile-avatar'>" + escapeHtml(profile.initials) + "</span><span class='request-detail'><b>" + escapeHtml(profile.name) + " · " + escapeHtml(profile.zone) + "</b><small>" + escapeHtml(profile.subjects.join(", ")) + " · " + escapeHtml((profile.classes || []).join(" / ")) + "</small></span><span class='status-pill status-new'>" + escapeHtml(profile.status) + "</span></div>";
      }).join("");
    }
    if (adminList) {
      if (!state.tutors.length) adminList.innerHTML = "<div class='admin-empty'><span>♧</span>Aucun profil saisi dans cette démo.</div>";
      else adminList.innerHTML = state.tutors.map(function (profile) {
        const checked = profile.status === "Consulté (démo)";
        return "<div class='admin-row'><span class='admin-row-avatar'>" + escapeHtml(profile.initials) + "</span><span class='admin-row-info'><b>" + escapeHtml(profile.name) + "</b><small>" + escapeHtml(profile.subjects.join(", ")) + " · " + escapeHtml(profile.zone) + "</small></span><button class='approve-button " + (checked ? "approved" : "") + "' data-action='mark-profile-seen' data-id='" + escapeHtml(profile.id) + "'>" + (checked ? "Consulté" : "Examiner") + "</button></div>";
      }).join("");
    }
  }

  function renderAdminMetrics() {
    const tutorCount = document.getElementById("admin-tutor-count");
    const requestCount = document.getElementById("admin-request-count");
    const pendingCount = document.getElementById("admin-pending-count");
    const metricTutors = document.getElementById("metric-tutors");
    const metricRequests = document.getElementById("metric-requests");
    const pending = state.tutors.filter(function (profile) { return profile.status !== "Consulté (démo)"; }).length + state.requests.filter(function (item) { return item.status === "Nouvelle demande"; }).length;
    if (tutorCount) tutorCount.textContent = String(DEMO_PROFILES.length + state.tutors.length).padStart(2, "0");
    if (requestCount) requestCount.textContent = String(state.requests.length + state.interests.length).padStart(2, "0");
    if (pendingCount) pendingCount.textContent = String(pending).padStart(2, "0");
    if (metricTutors) metricTutors.textContent = String(DEMO_PROFILES.length + state.tutors.length).padStart(2, "0");
    if (metricRequests) metricRequests.textContent = String(state.requests.length + state.interests.length).padStart(2, "0");
  }

  function renderAll() {
    renderProfiles(document.getElementById("home-profiles"), allProfiles().slice(0, 3));
    renderDirectory();
    renderRequests();
    renderTutors();
    renderAdminMetrics();
    const banner = document.querySelector(".demo-banner");
    if (banner && state.bannerDismissed) banner.hidden = true;
  }

  function profileById(id) { return allProfiles().find(function (profile) { return profile.id === id; }); }

  function openProfile(id) {
    const profile = profileById(id);
    if (!profile) return;
    const dialog = document.getElementById("profile-dialog");
    const content = document.getElementById("dialog-content");
    const status = profile.demo ? "Profil fictif" : (profile.status || "À examiner");
    content.innerHTML = "<div class='dialog-profile-head'><span class='profile-avatar'>" + escapeHtml(profile.initials || initials(profile.name)) + "</span><span><h2>" + escapeHtml(profile.name) + "</h2><p>" + escapeHtml(status) + " · Profil de démonstration</p></span></div>" +
      "<div class='profile-subjects'>" + (profile.subjects || []).map(function (subject) { return "<span class='subject-tag'>" + escapeHtml(subject) + "</span>"; }).join("") + "</div>" +
      "<p class='dialog-body'>" + escapeHtml(profile.bio || "Présentation à compléter.") + "</p>" +
      "<div class='dialog-facts'><div class='dialog-fact'><small>CLASSES</small><b>" + escapeHtml((profile.classes || profile.levels || []).join(" · ")) + "</b></div><div class='dialog-fact'><small>ZONE</small><b>" + escapeHtml(profile.zone) + "</b></div><div class='dialog-fact'><small>EXPÉRIENCE</small><b>" + escapeHtml(profile.experience || "À préciser") + "</b></div><div class='dialog-fact'><small>TARIF INDICATIF</small><b>" + escapeHtml(money(profile.rate)) + " / mois</b></div></div>" +
      "<p class='dialog-body'>Aucun numéro ni document personnel n’est affiché dans ce prototype.</p><div class='dialog-actions'><button class='button button-outline' data-action='close-dialog'>Fermer</button><button class='button button-primary' data-action='request-interview' data-id='" + escapeHtml(profile.id) + "'>Demander un entretien</button></div>";
    if (dialog && typeof dialog.showModal === "function") dialog.showModal();
  }

  function addInterest(profileId) {
    const profile = profileById(profileId);
    if (!profile) return;
    const exists = state.interests.some(function (item) { return item.profileId === profileId && item.status === "Entretien demandé"; });
    if (!exists) state.interests.push({ id: "i-" + Date.now(), profileId: profileId, status: "Entretien demandé", createdAt: new Date().toISOString() });
    saveState();
    const dialog = document.getElementById("profile-dialog");
    if (dialog && dialog.open) dialog.close();
    renderAll();
    showToast("Demande d’entretien enregistrée dans cette démonstration.");
  }

  function formatDate(date) {
    return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short" }).format(date).replace(".", "");
  }

  function allClasses() { return CLASS_GROUPS.reduce(function (classes, group) { return classes.concat(group.classes); }, []); }
  function classOptionsMarkup() {
    return CLASS_GROUPS.map(function (group) {
      return "<optgroup label='" + escapeHtml(group.label) + "'>" + group.classes.map(function (className) {
        return "<option value='" + escapeHtml(className) + "'>" + escapeHtml(className) + "</option>";
      }).join("") + "</optgroup>";
    }).join("");
  }
  function checkboxMarkup(name, value, label) {
    return "<label class='check-card'><input type='checkbox' name='" + escapeHtml(name) + "' value='" + escapeHtml(value) + "' /><span class='custom-check'></span><span>" + escapeHtml(label) + "</span></label>";
  }
  function renderParentSubjectOptions() {
    const form = document.getElementById("parent-request-form");
    const level = form && form.querySelector("select[name='level']");
    const grid = form && form.querySelector(".checkbox-grid");
    if (!level || !grid) return;
    const subjects = SUBJECTS_BY_CLASS[level.value] || [];
    grid.innerHTML = subjects.length ? subjects.map(function (subject) { return checkboxMarkup("subjects", subject, subject); }).join("") + "<p class='field-help catalog-note'>Catalogue indicatif : les langues et certaines options dépendent de la classe et de l’établissement.</p>" : "<p class='field-help'>Choisis d’abord la classe pour afficher les matières correspondantes.</p>";
  }
  function selectedTutorClasses() {
    const form = document.getElementById("tutor-profile-form");
    return form ? Array.from(form.querySelectorAll("input[name='classes']:checked")).map(function (input) { return input.value; }) : [];
  }
  function renderTutorSubjectOptions() {
    const form = document.getElementById("tutor-profile-form");
    const grid = form && form.querySelector("#tutor-subject-options");
    if (!grid) return;
    const classes = selectedTutorClasses();
    if (!classes.length) {
      grid.innerHTML = "<p class='field-help'>Sélectionne une ou plusieurs classes pour afficher leurs matières.</p>";
      return;
    }
    grid.innerHTML = classes.map(function (className) {
      const offerings = (SUBJECTS_BY_CLASS[className] || []).map(function (subject) {
        const value = JSON.stringify({ className: className, subject: subject });
        return checkboxMarkup("offerings", value, subject);
      }).join("");
      return "<section class='class-subject-group'><h4>" + escapeHtml(className) + "</h4><div class='checkbox-grid'>" + offerings + "</div></section>";
    }).join("") + "<p class='field-help catalog-note'>Catalogue indicatif : les langues et certaines options dépendent de la classe et de l’établissement.</p>";
  }
  function renderFilterSubjects() {
    const className = document.getElementById("filter-level").value;
    const select = document.getElementById("filter-subject");
    const classes = className ? [className] : allClasses();
    const subjects = Array.from(new Set(classes.reduce(function (all, item) { return all.concat(SUBJECTS_BY_CLASS[item] || []); }, [])));
    const prior = select.value;
    select.innerHTML = "<option value=''>Toutes les matières</option>" + subjects.map(function (subject) {
      return "<option value='" + escapeHtml(subject) + "'>" + escapeHtml(subject) + "</option>";
    }).join("");
    if (subjects.indexOf(prior) !== -1) select.value = prior;
    else activeFilters.subject = "";
  }
  function setupCatalogInputs() {
    const parentLevel = document.querySelector("#parent-request-form select[name='level']");
    const filterLevel = document.getElementById("filter-level");
    const tutorForm = document.getElementById("tutor-profile-form");
    if (parentLevel) {
      parentLevel.innerHTML = "<option value=''>Choisir la classe</option>" + classOptionsMarkup();
      parentLevel.addEventListener("change", renderParentSubjectOptions);
      renderParentSubjectOptions();
    }
    if (filterLevel) {
      filterLevel.innerHTML = "<option value=''>Tous les niveaux</option>" + classOptionsMarkup();
      filterLevel.addEventListener("change", renderFilterSubjects);
    }
    if (tutorForm) {
      const oldLevel = tutorForm.querySelector("select[name='level']");
      const oldLevelLabel = oldLevel && oldLevel.closest("label");
      if (oldLevelLabel) {
        const fieldset = document.createElement("fieldset");
        fieldset.className = "full-field";
        fieldset.innerHTML = "<legend>Classes enseignées <em>*</em></legend><div class='checkbox-grid' id='tutor-class-options'></div><small class='field-help'>Choisis chaque classe séparément pour associer les bonnes matières.</small>";
        fieldset.querySelector("#tutor-class-options").innerHTML = CLASS_GROUPS.map(function (group) {
          return "<div class='class-option-group'><b>" + escapeHtml(group.label) + "</b><div class='checkbox-grid'>" + group.classes.map(function (className) { return checkboxMarkup("classes", className, className); }).join("") + "</div></div>";
        }).join("");
        oldLevelLabel.replaceWith(fieldset);
        fieldset.addEventListener("change", renderTutorSubjectOptions);
      }
      const subjectFieldset = Array.from(tutorForm.querySelectorAll("fieldset")).find(function (item) { return item.querySelector("legend") && item.querySelector("legend").textContent.indexOf("Matières enseignées") !== -1; });
      if (subjectFieldset) {
        const subjectGrid = subjectFieldset.querySelector(".checkbox-grid");
        if (subjectGrid) { subjectGrid.id = "tutor-subject-options"; subjectGrid.className = "class-subject-groups"; }
      }
      renderTutorSubjectOptions();
    }
    renderFilterSubjects();
  }

  document.addEventListener("click", function (event) {
    const viewButton = event.target.closest("[data-view]");
    if (viewButton) { event.preventDefault(); showView(viewButton.dataset.view); return; }
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    const action = actionButton.dataset.action;
    if (action === "close-toast") document.getElementById("toast").classList.remove("show");
    if (action === "profile-details") openProfile(actionButton.dataset.id);
    if (action === "request-interview") addInterest(actionButton.dataset.id);
    if (action === "close-dialog") { const dialog = document.getElementById("profile-dialog"); if (dialog.open) dialog.close(); }
    if (action === "show-privacy") document.getElementById("privacy-dialog").showModal();
    if (action === "close-privacy") { const dialog = document.getElementById("privacy-dialog"); if (dialog.open) dialog.close(); }
    if (action === "dismiss-banner") { state.bannerDismissed = true; saveState(); const banner = document.querySelector(".demo-banner"); if (banner) banner.hidden = true; }
    if (action === "mark-profile-seen") {
      const profile = state.tutors.find(function (item) { return item.id === actionButton.dataset.id; });
      if (profile) { profile.status = profile.status === "Consulté (démo)" ? "À examiner" : "Consulté (démo)"; saveState(); renderAll(); showToast("Statut modifié dans la démonstration."); }
    }
    if (action === "admin-request-update") {
      const id = actionButton.dataset.id;
      if (actionButton.dataset.type === "request") {
        const request = state.requests.find(function (item) { return item.id === id; });
        if (request) request.status = request.status === "Nouvelle demande" ? "Profils à proposer" : "Nouvelle demande";
      } else {
        const interest = state.interests.find(function (item) { return item.id === id; });
        if (interest) interest.status = interest.status === "Entretien demandé" ? "Suivi par l’équipe" : "Entretien demandé";
      }
      saveState(); renderAll(); showToast("Suivi mis à jour dans cette démonstration.");
    }
    if (action === "clear-filters") {
      activeFilters = { subject: "", level: "", zone: "" };
      ["filter-subject", "filter-level", "filter-zone"].forEach(function (id) { const el = document.getElementById(id); if (el) el.value = ""; });
      renderDirectory();
    }
  });

  document.addEventListener("submit", function (event) {
    if (event.target.id === "parent-request-form") {
      event.preventDefault();
      const form = event.target;
      const data = new FormData(form);
      const subjects = Array.from(form.querySelectorAll("input[name='subjects']:checked")).map(function (input) { return input.value; });
      if (!subjects.length) { showToast("Choisis au moins une matière pour continuer."); return; }
      const request = {
        id: "r-" + Date.now(), level: data.get("level"), zone: data.get("zone"), subjects: subjects,
        budget: data.get("budget"), availability: data.get("availability"), note: data.get("note"),
        status: "Nouvelle demande", createdAt: formatDate(new Date())
      };
      state.requests.unshift(request);
      saveState();
      const matches = matchProfiles(request);
      const resultList = document.getElementById("parent-match-list");
      const results = document.getElementById("parent-matches");
      renderProfiles(resultList, matches);
      results.hidden = false;
      renderAll();
      showToast(matches.length ? "Demande créée. Voici des profils fictifs pertinents." : "Demande créée. Aucun profil de démonstration ne correspond encore exactement.");
      results.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (event.target.id === "tutor-profile-form") {
      event.preventDefault();
      const form = event.target;
      const data = new FormData(form);
      const classes = Array.from(form.querySelectorAll("input[name='classes']:checked")).map(function (input) { return input.value; });
      const offerings = Array.from(form.querySelectorAll("input[name='offerings']:checked")).map(function (input) {
        try { return JSON.parse(input.value); } catch (_) { return null; }
      }).filter(Boolean);
      if (!classes.length) { showToast("Choisis au moins une classe."); return; }
      if (!offerings.length) { showToast("Choisis au moins une matière pour une classe."); return; }
      const profile = {
        id: "user-" + Date.now(), name: data.get("name"), initials: initials(data.get("name")),
        subjects: Array.from(new Set(offerings.map(function (offer) { return offer.subject; }))), classes: classes, offerings: offerings,
        zone: data.get("zone"), experience: data.get("experience") || "À préciser", rate: data.get("rate"),
        availability: data.get("availability"), bio: data.get("bio"), status: "En attente — démo", verificationStatus: "pending", demo: false
      };
      state.tutors.unshift(profile);
      saveState();
      form.reset();
      renderTutorSubjectOptions();
      renderAll();
      showToast("Profil de démonstration enregistré sur cet appareil. Il n’est pas publié ni vérifié.");
      document.getElementById("tutor-profile-list").scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  document.getElementById("apply-filters").addEventListener("click", function () {
    activeFilters = {
      subject: document.getElementById("filter-subject").value,
      level: document.getElementById("filter-level").value,
      zone: document.getElementById("filter-zone").value
    };
    renderDirectory();
  });

  document.getElementById("clear-filters").addEventListener("click", function () {
    activeFilters = { subject: "", level: "", zone: "" };
    ["filter-subject", "filter-level", "filter-zone"].forEach(function (id) { const el = document.getElementById(id); if (el) el.value = ""; });
    renderFilterSubjects();
    renderDirectory();
  });

  document.querySelectorAll("dialog").forEach(function (dialog) {
    dialog.addEventListener("click", function (event) {
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  });

  setupCatalogInputs();
  renderAll();
})();

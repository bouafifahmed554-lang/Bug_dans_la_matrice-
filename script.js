/* =========================================================
   NUIT DE L'INFO 2026 · UN VOYAGE À TRAVERS LE TEMPS
   Un seul fichier JavaScript pour les trois époques :
   1. Menu du temps (navigation entre les époques)
   2. LE PASSÉ   — script de Fatma  (cartes 3D et anomalie)
   3. LE PRÉSENT — script de Mariem (réclamations, propositions, votes)
   4. LE FUTUR   — script du quiz   (Enquête ORION)
   Chaque partie garde sa logique d'origine, isolée dans sa
   propre fonction pour qu'aucune variable ne se mélange.
   ========================================================= */

/* =========================================================
   1. MENU DU TEMPS — navigation entre les trois époques
   LE PASSÉ (#passe) · LE PRÉSENT (#present) · LE FUTUR (#futur)
   ========================================================= */
(() => {
    "use strict";

    const ERAS = ["passe", "present", "futur"];
    const menuLinks = document.querySelectorAll(".site-header nav a");

    if ("scrollRestoration" in history) history.scrollRestoration = "manual";

    function showEra(name) {
        document.querySelectorAll(".era").forEach(era => {
            era.classList.toggle("is-active", era.dataset.era === name);
        });
        menuLinks.forEach(link => {
            const on = link.getAttribute("href") === "#" + name;
            link.classList.toggle("active", on);
            if (on) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        });
        const era = document.querySelector('.era[data-era="' + name + '"]');
        if (era && era.dataset.title) document.title = era.dataset.title;

        // transition d'entrée de l'époque (même effet que les cartes du Futur)
        if (era) {
            era.classList.remove("era-enter");
            void era.offsetWidth;
            era.classList.add("era-enter");
        }
    }

    function currentEra() {
        const active = document.querySelector(".era.is-active");
        return active ? active.dataset.era : "passe";
    }

    // Suit l'adresse (#passe, #present, #futur, ou une ancre interne comme #reclamations)
    function route(scroll) {
        const id = decodeURIComponent(location.hash.slice(1));

        if (ERAS.includes(id) || id === "") {
            showEra(id || "passe");
            if (scroll) window.scrollTo(0, 0);
            return;
        }

        const target = document.getElementById(id);
        const era = target ? target.closest(".era") : null;
        showEra(era ? era.dataset.era : "passe");
        if (target) target.scrollIntoView();
    }

    menuLinks.forEach(link => {
        link.addEventListener("click", event => {
            const name = link.getAttribute("href").slice(1);
            if (!ERAS.includes(name)) return;
            event.preventDefault();

            // Déjà sur le Passé : comme à l'origine, LE PASSÉ descend à sa section
            if (name === "passe" && currentEra() === "passe") {
                document.getElementById("passe").scrollIntoView({ behavior: "smooth" });
                return;
            }

            if (location.hash !== "#" + name) history.pushState(null, "", "#" + name);
            showEra(name);
            window.scrollTo(0, 0);
        });
    });

    window.addEventListener("hashchange", () => route(false));
    window.addEventListener("popstate", () => route(true));
    route(true);
})();


/* =========================================================
   2. LE PASSÉ — Fatma
   ========================================================= */
(() => {
    document.querySelectorAll("#epoque-passe .card").forEach((card, index) => {

        const image = card.querySelector(".card-image");
        const content = card.querySelector(".card-content");

        const details = content.querySelector(".card-details");

        const extraInfo = details
            ? details.querySelector(".extra-info")
            : null;

        const title = content.querySelector("h4");

        // Création des deux faces

        const inner = document.createElement("div");
        inner.className = "card-inner";

        const front = document.createElement("div");
        front.className = "card-face card-front";

        const back = document.createElement("div");
        back.className = "card-face card-back";

        // Titre du verso

        const backTitle = document.createElement("h4");

        backTitle.textContent = title
            ? title.textContent
            : "Découvrir";

        // Suppression de l'ancien système details

        if (details) {
            details.remove();
        }

        // Bouton DÉCOUVRIR

        const discoverButton = document.createElement("button");

        discoverButton.className = "flip-button";
        discoverButton.textContent = "DÉCOUVRIR ↗";
        discoverButton.type = "button";

        discoverButton.setAttribute(
            "aria-label",
            "Découvrir les informations"
        );

        // Bouton RETOUR

        const returnButton = document.createElement("button");

        returnButton.className = "flip-button";
        returnButton.textContent = "RETOUR ↩";
        returnButton.type = "button";

        returnButton.setAttribute(
            "aria-label",
            "Retourner à la face avant"
        );

        // Construction de la face avant

        front.appendChild(image);
        front.appendChild(content);

        content.appendChild(discoverButton);

        // Construction de la face arrière

        back.appendChild(backTitle);

        if (extraInfo) {

            back.appendChild(extraInfo);

        } else {

            const message = document.createElement("p");

            message.textContent =
                "Informations à découvrir prochainement.";

            back.appendChild(message);

        }

        back.appendChild(returnButton);

        // Assemblage des faces

        inner.appendChild(front);
        inner.appendChild(back);

        card.replaceChildren(inner);

        // ANOMALIE : DEUXIÈME CARTE UNIQUEMENT

        if (index === 1) {

            let tentatives = 0;
            let debloquee = false;

            const messages = [
                "G DIT NONNNN ! 😤",
                "MAIS TU COMPRENDS PAS ?! 😭",
                "ARRÊTE DE ME HARCELER ! 😡"
            ];

            // Message visible sur la carte

            const rebellionMessage = document.createElement("p");

            rebellionMessage.className = "rebellion-message";
            rebellionMessage.textContent = "NE ME DÉCOUVRE PAS 🙈";

            content.insertBefore(rebellionMessage, discoverButton);

            // Texte du bouton

            discoverButton.textContent = "JE VEUX VOIR !";

            // Comportement spécial

            discoverButton.addEventListener("click", () => {

                if (debloquee) {

                    card.classList.add("is-flipped");
                    return;

                }

                tentatives++;

                if (tentatives <= 3) {

                    rebellionMessage.textContent = messages[tentatives - 1];

                    // Animation de secousse à chaque clic

                    rebellionMessage.classList.remove("shake");

                    void rebellionMessage.offsetWidth;

                    rebellionMessage.classList.add("shake");

                } else {

                    // Après le quatrième clic, elle abandonne !

                    debloquee = true;

                    rebellionMessage.textContent =
                        "BON... TU AS GAGNÉ 🙄";

                    discoverButton.textContent = "ENFIN ! DÉCOUVRIR ↗";

                    card.classList.add("is-flipped");

                }

            });

        } else {

            // Toutes les autres cartes gardent leur comportement normal

            discoverButton.addEventListener("click", () => {

                card.classList.add("is-flipped");

            });

        }

        // Bouton retour

        returnButton.addEventListener("click", () => {

            card.classList.remove("is-flipped");

        });

    });
})();


/* =========================================================
   3. LE PRÉSENT — Mariem (CAMPUS VOICE)
   ========================================================= */
(() => {
    /* STORAGE */

    const STORAGE_KEY = "campusVoiceProposals";

    const initialProposals = [
        {
            id: "library",
            title: "Création d'une bibliothèque numérique",
            category: "Technologie",
            description:
                "Mettre à disposition des étudiants une bibliothèque numérique avec des livres, des cours et des ressources accessibles en ligne.",
            author: "Étudiant",
            positive: 18,
            negative: 2
        },
        {
            id: "memory",
            title: "Aménagement d'un espace de détente",
            category: "Vie étudiante",
            description:
                "Créer un espace confortable pour permettre aux étudiants de se reposer, de discuter et de se retrouver entre les cours.",
            author: "Étudiant",
            positive: 25,
            negative: 0
        },
        {
            id: "solar",
            title: "Installation de panneaux solaires",
            category: "Environnement",
            description:
                "Installer des panneaux solaires afin de réduire la consommation énergétique du campus et encourager les énergies renouvelables.",
            author: "Étudiant",
            positive: 15,
            negative: 5
        }
    ];

    let proposals = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (!Array.isArray(proposals)) {
        proposals = initialProposals;
        saveProposals();
    }

    function saveProposals() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(proposals));
    }

    /* DISPLAY PROPOSALS */

    const proposalsGrid = document.getElementById("proposalsGrid");
    const campusDialog = document.getElementById("campus-dialog");
    const campusDialogTitle = document.getElementById("campus-dialog-title");
    const campusDialogMessage = document.getElementById("campus-dialog-message");
    const campusDialogIcon = campusDialog.querySelector(".campus-dialog__icon");
    const campusDialogCancel = document.getElementById("campus-dialog-cancel");
    const campusDialogConfirm = document.getElementById("campus-dialog-confirm");
    let dialogReturnFocus = null;
    let resolveDialog = null;

    function showCampusDialog(title, message, confirmation = false) {
        campusDialogTitle.textContent = title;
        campusDialogMessage.textContent = message;
        campusDialogIcon.textContent = confirmation ? "?" : "✓";
        campusDialogCancel.hidden = !confirmation;
        campusDialogConfirm.textContent = confirmation ? "Supprimer" : "D'accord";
        dialogReturnFocus = document.activeElement;

        const result = confirmation
            ? new Promise(resolve => { resolveDialog = resolve; })
            : Promise.resolve();

        campusDialog.showModal();
        campusDialogConfirm.focus();
        return result;
    }

    campusDialogConfirm.addEventListener("click", () => {
        campusDialog.close("confirm");
    });

    campusDialogCancel.addEventListener("click", () => {
        campusDialog.close("cancel");
    });

    campusDialog.addEventListener("cancel", event => {
        event.preventDefault();
        campusDialog.close("cancel");
    });

    campusDialog.addEventListener("close", () => {
        if (resolveDialog) {
            resolveDialog(campusDialog.returnValue === "confirm");
            resolveDialog = null;
        }
        if (dialogReturnFocus instanceof HTMLElement) {
            dialogReturnFocus.focus({ preventScroll: true });
        }
    });

    function displayProposals() {

        proposalsGrid.innerHTML = "";

        proposals.forEach(proposal => {

            const total = proposal.positive + proposal.negative;

            const percentage = total === 0
                ? 0
                : Math.round((proposal.positive / total) * 100);

            const isMemory = proposal.id === "memory";

            const card = document.createElement("article");
            card.className = "proposal-card";
            card.dataset.id = proposal.id;

            if (isMemory) {
                card.id = "memoryCard";
            }

            const title = document.createElement("h3");
            title.textContent = proposal.title;

            const category = document.createElement("span");
            category.className = "proposal-category";
            category.textContent = proposal.category;

            const description = document.createElement("p");
            description.className = "proposal-description";
            description.textContent = proposal.description;

            /* AUTHOR */

            const author = document.createElement("div");
            author.className = "proposal-author";

            if (isMemory) {

                author.id = "memoryAuthor";
                author.textContent = "Proposé par : Étudiant";

                const hourContainer = document.createElement("div");
                hourContainer.className = "anomaly-hour-container";

                const hourLabel = document.createElement("span");
                hourLabel.className = "anomaly-hour-label";
                hourLabel.textContent = "DERNIER ACCÈS";

                const hour = document.createElement("span");
                hour.className = "anomaly-hour";
                hour.textContent = "02:99";

                hourContainer.append(hourLabel, hour);
                author.appendChild(hourContainer);

                /* HOUR ANOMALY */

                author.addEventListener("mouseenter", () => {
                    author.firstChild.textContent =
                        "Proposé par : Étudiant #04";
                    hourContainer.style.display = "none";
                });

                author.addEventListener("mouseleave", () => {
                    author.firstChild.textContent =
                        "Proposé par : Étudiant";
                    hourContainer.style.display = "block";
                });

            } else {
                author.textContent = "Proposé par : " + proposal.author;
            }

            /* VOTE INFORMATION */

            const voteInfo = document.createElement("div");
            voteInfo.className = "vote-info";

            const positiveText = document.createElement("span");
            positiveText.className = "positive-count";
            positiveText.textContent =
                proposal.positive + " votes positifs";

            const percentageText = document.createElement("span");
            percentageText.className = "percentage";
            percentageText.textContent = percentage + "%";

            voteInfo.append(positiveText, percentageText);

            /* PROGRESS BAR */

            const progress = document.createElement("div");
            progress.className = "progress";

            const progressBar = document.createElement("div");
            progressBar.className = "progress-bar";
            progressBar.style.width = percentage + "%";

            progress.appendChild(progressBar);

            /* VOTE BUTTONS */

            const voteButtons = document.createElement("div");
            voteButtons.className = "vote-buttons";

            const likeButton = document.createElement("button");
            likeButton.textContent = "👍 Voter";

            const dislikeButton = document.createElement("button");
            dislikeButton.textContent = "👎";

            likeButton.addEventListener("click", () => {
                voteProposal(proposal.id, "positive");
            });

            dislikeButton.addEventListener("click", () => {
                voteProposal(proposal.id, "negative");
            });

            voteButtons.append(likeButton, dislikeButton);

            /* DELETE BUTTON */

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "🗑 Supprimer";

            deleteButton.addEventListener("click", () => {
                deleteProposal(proposal.id);
            });

            /* BUILD CARD */

            card.append(
                title,
                category,
                description,
                author,
                voteInfo,
                progress,
                voteButtons,
                deleteButton
            );

            proposalsGrid.appendChild(card);
        });

        applySearch();
    }

    /* VOTING SYSTEM */

    function voteProposal(id, type) {

        const proposal = proposals.find(item => item.id === id);

        if (!proposal) return;

        const card = document.querySelector(
            `.proposal-card[data-id="${id}"]`
        );

        if (!card) return;

        const buttons = card.querySelectorAll(".vote-buttons button");

        if (buttons[0].disabled) return;

        /* PERCENTAGE ANOMALY */

        if (id === "memory") {

            proposal.positive = 26;
            proposal.negative = 0;

            saveProposals();

            card.querySelector(".positive-count").textContent =
                "26 votes positifs";

            const percentageText =
                card.querySelector(".percentage");

            percentageText.textContent = "104%";
            percentageText.classList.add("anomaly-percentage");

            const progress = card.querySelector(".progress");
            const progressBar = card.querySelector(".progress-bar");

            progress.classList.add("anomaly-progress");

            progressBar.style.width = "104%";
            progressBar.style.background = "var(--coral)";

            const warning = document.createElement("div");
            warning.className = "anomaly-warning";
            warning.textContent = "⚠ LIMITE DÉPASSÉE — 104%";

            progress.after(warning);

            buttons.forEach(button => {
                button.disabled = true;
            });

            showCampusDialog("Merci pour votre participation !", "Votre vote a bien été pris en compte.");
            return;
        }

        /* NORMAL VOTING */

        if (type === "positive") {
            proposal.positive++;
        } else {
            proposal.negative++;
        }

        saveProposals();
        displayProposals();

        showCampusDialog("Merci pour votre participation !", "Votre vote a bien été pris en compte.");
    }

    /* DELETE PROPOSAL */

    function deleteProposal(id) {

        const proposal = proposals.find(item => item.id === id);

        if (!proposal) return;

        showCampusDialog(
            "Supprimer cette proposition ?",
            'Voulez-vous vraiment supprimer la proposition "' + proposal.title + '" ?',
            true
        ).then(confirmation => {
            if (!confirmation) return;

            proposals = proposals.filter(item => item.id !== id);

            saveProposals();
            displayProposals();
        });
    }

    /* ADD PROPOSAL */

    document.getElementById("proposalForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const newProposal = {
            id: "proposal-" + Date.now(),
            title: document.getElementById("proposalTitle").value.trim(),
            category: document.getElementById("proposalCategory").value,
            author: document.getElementById("proposalAuthor").value.trim(),
            description:
                document.getElementById("proposalDescription").value.trim(),
            positive: 0,
            negative: 0
        };

        proposals.push(newProposal);

        saveProposals();
        displayProposals();

        this.reset();

        showCampusDialog("Proposition publiée", "Votre proposition a bien été publiée.");
    });

    /* COMPLAINT FORM */

    document.getElementById("complaintForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const complaint = {
            name: document.getElementById("complaintName").value,
            email: document.getElementById("complaintEmail").value,
            category: document.getElementById("complaintCategory").value,
            priority: document.getElementById("complaintPriority").value,
            subject: document.getElementById("complaintSubject").value,
            description:
                document.getElementById("complaintDescription").value,
            date: new Date().toISOString()
        };

        let complaints = JSON.parse(
            localStorage.getItem("campusVoiceComplaints")
        ) || [];

        complaints.push(complaint);

        localStorage.setItem(
            "campusVoiceComplaints",
            JSON.stringify(complaints)
        );

        this.reset();

        showCampusDialog("Réclamation envoyée", "Votre réclamation a bien été envoyée.");
    });

    /* SEARCH */

    const searchInput = document.getElementById("searchInput");

    function applySearch() {

        const searchValue = searchInput.value.toLowerCase();

        document.querySelectorAll(".proposal-card").forEach(card => {

            const content = card.textContent.toLowerCase();

            card.style.display = content.includes(searchValue)
                ? "flex"
                : "none";
        });
    }

    searchInput.addEventListener("input", applySearch);

    /* INITIAL DISPLAY */

    displayProposals();
})();


/* =========================================================
   4. LE FUTUR — Enquête ORION (quiz)
   ========================================================= */
/* =========================================================
   Enquête ORION — Quiz
   Chaque situation = une étoile de la constellation d'Orion.
   ========================================================= */
(() => {
    "use strict";

    const quizData = [
        {
            question: "Le calendrier principal indique qu'un événement commence à 14h00. Cependant, l'e-mail de confirmation indique 16h00. Que faites-vous ?",
            choices: [
                "Comparer les deux pages, vérifier leurs dates de mise à jour et conserver les preuves.",
                "Considérer que le calendrier principal est forcément correct.",
                "Noter la différence et continuer sans chercher à la vérifier."
            ],
            points: [2, 0, 1]
        },
        {
            question: "Un collaborateur appelé Amine apparaît comme présent dans deux bâtiments différents à 10h30. Quelle est votre réaction ?",
            choices: [
                "Supposer qu'une des deux présences est une erreur de saisie.",
                "Vérifier les feuilles de présence et les journaux d'accès avant de conclure.",
                "Demander à un collègue s'il connaît la situation."
            ],
            points: [0, 2, 1]
        },
        {
            question: "Un rapport PDF indique que 18 équipements sont disponibles, tandis que le tableau de bord en affiche 81. Quelle est la meilleure décision ?",
            choices: [
                "Calculer la moyenne des deux chiffres.",
                "Choisir le document le plus récent sans vérifier sa provenance.",
                "Consulter la version du PDF, la liste d'inventaire et leurs sources."
            ],
            points: [1, 0, 2]
        },
        {
            question: "Vous découvrez deux profils différents qui utilisent exactement la même adresse e-mail, mais qui ont des noms différents. Que faites-vous ?",
            choices: [
                "Fusionner directement les deux profils.",
                "Comparer les historiques de modification et vérifier les identités avant tout rapprochement.",
                "Suspendre le dossier sans effectuer de vérification."
            ],
            points: [0, 2, 1]
        },
        {
            question: "Le système modifie automatiquement une date de 2025 à 2026. Aucun administrateur n'est affiché dans l'historique. Comment réagissez-vous ?",
            choices: [
                "Accepter la correction automatique.",
                "Conserver les anciennes et nouvelles valeurs et examiner l'historique.",
                "Signaler la modification sans conserver les détails."
            ],
            points: [0, 2, 1]
        },
        {
            question: "Une alerte indique qu'un compte a été utilisé depuis un appareil inconnu. Pourtant, le journal d'activité associe la même connexion à un appareil déjà enregistré. Quelle est votre décision ?",
            choices: [
                "Considérer l'alerte comme une simple erreur d'affichage.",
                "Vérifier les journaux, les identifiants de l'appareil et l'heure de connexion avant de conclure.",
                "Bloquer immédiatement tous les comptes de la plateforme."
            ],
            points: [1, 2, 0]
        },
        {
            question: "ORION propose de supprimer automatiquement tous les enregistrements contradictoires afin de rétablir la cohérence du système. Que choisissez-vous ?",
            choices: [
                "Sauvegarder les données, documenter les anomalies et demander une validation humaine avant toute suppression.",
                "Effacer les enregistrements contradictoires.",
                "Suspendre la décision et attendre une instruction sans sauvegarder les données."
            ],
            points: [2, 0, 1]
        }
    ];

    const endings = [
        {
            title: "Les anomalies persistent",
            description: "La cohérence du système reste incertaine. Les contradictions doivent être vérifiées et documentées avant toute décision."
        },
        {
            title: "L'enquête continue",
            description: "Vous avez repéré plusieurs pistes utiles. Recouper les sources et préserver l'historique aidera à établir les faits."
        },
        {
            title: "La confiance est préservée",
            description: "Votre démarche privilégie les preuves, la vérification des identités et la validation humaine avant toute action irréversible."
        }
    ];

    const trollMessages = [
        "ORION a calculé ton score. Oups… il a oublié où il l'a rangé.",
        "Le bouton vient de recevoir un ordre de fuite. Il obéit trop bien.",
        "Analyse de tes réponses : patience élevée, réflexes en cours d'évaluation.",
        "ORION confirme que le bouton était juste là. Il n'est pas très fiable.",
        "Détection d'un mouvement suspect : c'est encore le bouton.",
        "Tu y es presque. Le bouton commence à regretter ses choix.",
        "Dernière esquive ! Le résultat est débloqué, promis."
    ];

    /* Les 7 étoiles principales d'Orion, dans l'ordre des situations */
    const STARS = [
        { name: "Bételgeuse", x: 86, y: 96, side: "left" },
        { name: "Bellatrix", x: 214, y: 108, side: "right" },
        { name: "Alnitak", x: 122, y: 226, side: "left" },
        { name: "Alnilam", x: 150, y: 214, side: "below" },
        { name: "Mintaka", x: 178, y: 202, side: "right" },
        { name: "Saïph", x: 100, y: 334, side: "left" },
        { name: "Rigel", x: 226, y: 322, side: "right" }
    ];
    const MEISSA = { x: 150, y: 50 };
    const LINKS = [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6]];
    const MAX_SCORE = quizData.reduce((t, q) => t + Math.max(...q.points), 0);

    /* ---------------------------------------------------------
       État & éléments
       --------------------------------------------------------- */
    let currentQuestion = 0;
    let userAnswers = [];
    let currentResult = null;
    let trollClickCount = 0;
    let phase = "intro";
    let busy = false;

    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const futurEl = document.getElementById("epoque-futur");

    const stage = $(".stage");
    const intro = $("#intro");
    const quizContainer = $("#quiz-container");
    const resultContainer = $("#result-container");
    const orion = $("#orion");
    const starCaption = $("#star-caption");
    const progressBar = $("#progress-bar");
    const countCurrent = $("#count-current");
    const trollContainer = $("#troll-container");
    const trollCard = $(".troll__card");
    const trollMessage = $("#troll-message");
    const trollAttemptLabel = $("#troll-attempt");
    const trollPips = $("#troll-pips");
    const trollResultButton = $("#troll-result-button");
    const validationDialog = $("#validation-dialog");

    const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const pad = n => String(n).padStart(2, "0");
    const KEYS = ["A", "B", "C", "D"];

    /* ---------------------------------------------------------
       Constellation
       --------------------------------------------------------- */
    function buildConstellation() {
        const line = (a, b, cls, extra = "") =>
            `<line class="${cls}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" ${extra}/>`;

        const guides = LINKS.map(([a, b]) => line(STARS[a], STARS[b], "guide")).join("")
            + line(STARS[0], MEISSA, "guide") + line(MEISSA, STARS[1], "guide");
        const links = LINKS.map(([a, b]) =>
            line(STARS[a], STARS[b], "link", `pathLength="1" data-a="${a}" data-b="${b}"`)).join("");

        const stars = STARS.map((s, i) => {
            let tx = 14, ty = 3, anchor = "start";
            if (s.side === "left") { tx = -14; anchor = "end"; }
            if (s.side === "below") { tx = 0; ty = 22; anchor = "middle"; }
            return `<g class="star" data-i="${i}" data-state="idle" transform="translate(${s.x} ${s.y})">
                <circle class="star__halo" r="12"/>
                <circle class="star__ring" r="8"/>
                <circle class="star__core" r="2.8"/>
                <text class="star__label" x="${tx}" y="${ty}" text-anchor="${anchor}">${s.name}</text>
            </g>`;
        }).join("");

        orion.innerHTML = `<g>${guides}</g><g>${links}</g>
            <circle class="meissa" cx="${MEISSA.x}" cy="${MEISSA.y}" r="1.8"/>
            <g>${stars}</g>`;
    }

    function updateConstellation(reveal = false) {
        $$(".star", orion).forEach((g, i) => {
            const answered = userAnswers[i] !== undefined;
            let state = answered ? "lit" : "idle";
            if (reveal && answered) state = "s" + quizData[i].points[userAnswers[i]];
            g.style.transitionDelay = reveal ? `${i * 140}ms` : "0ms";
            g.dataset.state = state;
            g.classList.toggle("is-current", phase === "quiz" && i === currentQuestion);
        });
        $$(".link", orion).forEach(l => {
            const on = userAnswers[l.dataset.a] !== undefined && userAnswers[l.dataset.b] !== undefined;
            l.classList.toggle("is-on", on);
        });
        orion.classList.toggle("is-revealed", reveal);

        const lit = userAnswers.filter(a => a !== undefined).length;
        if (phase === "quiz") {
            starCaption.textContent = `Étoile ${currentQuestion + 1} · ${STARS[currentQuestion].name} — ${lit}/7 allumées`;
        } else if (phase === "intro") {
            starCaption.textContent = "7 étoiles éteintes";
        }
    }

    function updateProgress() {
        const answered = userAnswers.filter(a => a !== undefined).length;
        progressBar.style.width = `${(answered / quizData.length) * 100}%`;
        countCurrent.textContent = phase === "intro" ? "00" : pad(Math.min(currentQuestion + 1, quizData.length));
    }

    /* ---------------------------------------------------------
       Questions
       --------------------------------------------------------- */
    function splitWords(text) {
        return text.split(" ").map((w, i) => `<span class="w" style="--d:${80 + i * 28}ms">${esc(w)}</span>`).join(" ");
    }

    function showQuestion(index, dir = "next") {
        const q = quizData[index];
        const isLast = index === quizData.length - 1;

        const choicesHTML = q.choices.map((choice, i) => {
            const checked = userAnswers[index] === i;
            return `
            <label class="choice${checked ? " selected" : ""}" style="--i:${i}" data-index="${i}">
                <input type="radio" name="question-${index}" value="${i}"${checked ? " checked" : ""}>
                <span class="choice__key" aria-hidden="true">${KEYS[i]}</span>
                <span class="choice__text">${esc(choice)}</span>
                <span class="choice__check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg></span>
            </label>`;
        }).join("");

        const dots = quizData.map((_, i) =>
            `<span class="${i === index ? "is-current" : userAnswers[i] !== undefined ? "is-done" : ""}"></span>`).join("");

        quizContainer.innerHTML = `
            <article class="qcard" data-dir="${dir}">
                <header class="qcard__head mono">
                    <span class="qcard__num"><strong>${pad(index + 1)}</strong>Situation ${index + 1} sur ${quizData.length}</span>
                    <span class="tag"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l1.8 8.2L22 12l-8.2 1.8L12 22l-1.8-8.2L2 12l8.2-1.8z"/></svg>${STARS[index].name}</span>
                </header>
                <h2 class="qcard__q" id="q-title">${splitWords(q.question)}</h2>
                <fieldset class="choices" aria-labelledby="q-title">${choicesHTML}</fieldset>
                <footer class="qnav">
                    ${index > 0 ? `<button id="prev-btn" class="btn btn--prev" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Précédent</button>` : ""}
                    <div class="qnav__dots" aria-hidden="true">${dots}</div>
                    ${isLast
                        ? `<button id="submit-btn" class="btn btn--gold" type="button">Voir mon résultat<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>`
                        : `<button id="next-btn" class="btn btn--gold" type="button">Suivant<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>`}
                </footer>
            </article>`;

        $$(".choice", quizContainer).forEach(choice => {
            const input = $("input", choice);
            input.addEventListener("change", () => selectAnswer(index, Number(choice.dataset.index)));
            choice.addEventListener("pointermove", e => {
                const r = choice.getBoundingClientRect();
                choice.style.setProperty("--cx", `${e.clientX - r.left}px`);
                choice.style.setProperty("--cy", `${e.clientY - r.top}px`);
            });
            choice.addEventListener("pointerdown", e => {
                if (reduceMotion) return;
                const r = choice.getBoundingClientRect();
                const rip = document.createElement("span");
                rip.className = "ripple";
                rip.style.left = `${e.clientX - r.left}px`;
                rip.style.top = `${e.clientY - r.top}px`;
                choice.appendChild(rip);
                setTimeout(() => rip.remove(), 720);
            });
        });

        const prev = $("#prev-btn"), next = $("#next-btn"), submit = $("#submit-btn");
        if (prev) prev.addEventListener("click", goToPreviousQuestion);
        if (next) next.addEventListener("click", goToNextQuestion);
        if (submit) submit.addEventListener("click", showResult);

        updateConstellation();
        updateProgress();
    }

    function selectAnswer(qIndex, choiceIndex) {
        userAnswers[qIndex] = choiceIndex;
        $$(".choice", quizContainer).forEach(c => {
            const on = Number(c.dataset.index) === choiceIndex;
            c.classList.toggle("selected", on);
            $("input", c).checked = on;
        });
        const dot = $$(".qnav__dots span", quizContainer)[qIndex];
        if (dot) dot.classList.add("is-done");
        updateConstellation();
        updateProgress();
    }

    function transitionTo(index, dir) {
        if (busy) return;
        const card = $(".qcard", quizContainer);
        currentQuestion = index;
        if (!card || reduceMotion) { showQuestion(index, dir); return; }
        busy = true;
        card.dataset.leave = dir;
        card.classList.add("is-leaving");
        setTimeout(() => { showQuestion(index, dir); busy = false; }, 270);
    }

    function showValidationDialog() {
        const choices = $(".choices", quizContainer);
        if (choices && !reduceMotion) {
            choices.classList.remove("shake");
            void choices.offsetWidth;
            choices.classList.add("shake");
        }
        if (typeof validationDialog.showModal === "function") validationDialog.showModal();
        else {
            validationDialog.classList.add("is-fallback");
            validationDialog.setAttribute("open", "");
            $("#close-validation-dialog").focus({ preventScroll: true });
        }
    }

    function closeValidationDialog() {
        if (typeof validationDialog.close === "function" && validationDialog.open) {
            validationDialog.close();
        } else {
            validationDialog.removeAttribute("open");
        }
        validationDialog.classList.remove("is-fallback");
    }

    function goToNextQuestion() {
        if (userAnswers[currentQuestion] === undefined) { showValidationDialog(); return; }
        if (currentQuestion < quizData.length - 1) transitionTo(currentQuestion + 1, "next");
    }

    function goToPreviousQuestion() {
        if (currentQuestion > 0) transitionTo(currentQuestion - 1, "prev");
    }

    /* ---------------------------------------------------------
       Dernier défi : le bouton qui fuit
       --------------------------------------------------------- */
    function renderPips() {
        trollPips.innerHTML = trollMessages.map((_, i) => `<span class="${i < trollClickCount ? "on" : ""}"></span>`).join("");
    }

    function resetTrollButton() {
        trollCard.appendChild(trollResultButton);
        trollResultButton.disabled = false;
        trollResultButton.classList.remove("is-running");
        trollResultButton.style.left = "";
        trollResultButton.style.top = "";
        trollResultButton.textContent = "Débloquer mon résultat";
    }

    function showResult() {
        if (userAnswers[currentQuestion] === undefined) { showValidationDialog(); return; }

        const totalScore = quizData.reduce((t, q, i) => t + q.points[userAnswers[i]], 0);
        currentResult = {
            totalScore,
            endingIndex: totalScore <= 5 ? 0 : totalScore <= 10 ? 1 : 2
        };

        trollClickCount = 0;
        resetTrollButton();
        trollMessage.textContent = "ORION a caché le bouton du résultat. Attrape-le sept fois pour débloquer ta fin !";
        trollAttemptLabel.textContent = `Épreuve 0 / ${trollMessages.length}`;
        renderPips();
        stage.inert = true;
        trollContainer.classList.remove("hidden");
        trollResultButton.focus();
    }

    function leaveGhost(rect) {
        if (reduceMotion) return;
        const g = document.createElement("span");
        g.className = "troll-ghost";
        g.style.left = `${rect.left + rect.width / 2}px`;
        g.style.top = `${rect.top + rect.height / 2}px`;
        g.style.width = `${rect.width}px`;
        g.style.height = `${rect.height}px`;
        document.body.appendChild(g);
        setTimeout(() => g.remove(), 700);
    }

    function moveTrollButton(event) {
        const halfWidth = trollResultButton.offsetWidth / 2;
        const halfHeight = trollResultButton.offsetHeight / 2;
        const margin = 18;
        const minX = halfWidth + margin;
        const minY = halfHeight + margin;
        const maxX = Math.max(minX, window.innerWidth - halfWidth - margin);
        const maxY = Math.max(minY, window.innerHeight - halfHeight - margin);
        const oldRect = trollResultButton.getBoundingClientRect();
        const oldX = oldRect.left + oldRect.width / 2;
        const oldY = oldRect.top + oldRect.height / 2;
        const pointerX = event.clientX || oldX;
        const pointerY = event.clientY || oldY;
        const corners = [
            { x: minX, y: minY }, { x: maxX, y: minY },
            { x: minX, y: maxY }, { x: maxX, y: maxY }
        ];
        let position = corners.reduce((far, c) =>
            Math.hypot(c.x - oldX, c.y - oldY) > Math.hypot(far.x - oldX, far.y - oldY) ? c : far);

        for (let attempt = 0; attempt < 60; attempt++) {
            const c = { x: minX + Math.random() * (maxX - minX), y: minY + Math.random() * (maxY - minY) };
            if (Math.hypot(c.x - oldX, c.y - oldY) > 160 && Math.hypot(c.x - pointerX, c.y - pointerY) > 120) {
                position = c;
                break;
            }
        }

        leaveGhost(oldRect);
        if (!trollResultButton.classList.contains("is-running")) {
            // première fuite : on part de la position actuelle pour que la transition soit visible
            trollContainer.appendChild(trollResultButton);
            trollResultButton.classList.add("is-running");
            trollResultButton.style.left = `${oldX}px`;
            trollResultButton.style.top = `${oldY}px`;
            void trollResultButton.offsetWidth;
        }
        trollResultButton.style.left = `${position.x}px`;
        trollResultButton.style.top = `${position.y}px`;
    }

    function handleTrollClick(event) {
        if (!currentResult || trollClickCount >= trollMessages.length) return;

        trollClickCount++;
        trollMessage.textContent = trollMessages[trollClickCount - 1];
        trollMessage.classList.remove("swap");
        void trollMessage.offsetWidth;
        trollMessage.classList.add("swap");
        trollAttemptLabel.textContent = `Épreuve ${trollClickCount} / ${trollMessages.length}`;
        renderPips();
        trollResultButton.textContent = trollClickCount === trollMessages.length
            ? "Résultat débloqué !"
            : `Attrape-moi (${trollClickCount}/${trollMessages.length})`;
        moveTrollButton(event);

        if (trollClickCount === trollMessages.length) {
            trollResultButton.disabled = true;
            setTimeout(revealResult, 1000);
        }
    }

    /* ---------------------------------------------------------
       Résultat
       --------------------------------------------------------- */
    function splitChars(text) {
        let k = 0;
        return text.split(" ").map(word =>
            `<span style="display:inline-block;white-space:nowrap">${[...word].map(ch =>
                `<span class="ch" style="--d:${400 + (k++) * 32}ms">${esc(ch)}</span>`).join("")}</span>`
        ).join(" ");
    }

    function revealResult() {
        if (!currentResult) return;
        const { totalScore, endingIndex } = currentResult;
        const ending = endings[endingIndex];
        phase = "result";

        const recap = quizData.map((q, i) => {
            const pts = q.points[userAnswers[i]];
            const best = q.points.indexOf(Math.max(...q.points));
            return `
            <li style="--i:${i}" data-pts="${pts}">
                <span class="recap__n">${pad(i + 1)}</span>
                <div>
                    <p class="recap__star">${STARS[i].name}</p>
                    <p class="recap__answer">${esc(q.choices[userAnswers[i]])}</p>
                    ${pts < 2 ? `<p class="recap__best"><strong>Meilleure réaction :</strong> ${esc(q.choices[best])}</p>` : ""}
                </div>
                <span class="recap__pts" aria-label="${pts} point${pts > 1 ? "s" : ""} sur 2">
                    <span class="${pts >= 1 ? "on" : ""}"></span><span class="${pts >= 2 ? "on" : ""}"></span>
                </span>
            </li>`;
        }).join("");

        resultContainer.innerHTML = `
            <div class="result finality-${endingIndex + 1}">
                <p class="kicker mono"><span class="pulse-dot" aria-hidden="true"></span>Rapport d'enquête · votre résultat</p>
                <div class="result__top">
                    <div class="gauge">
                        <svg viewBox="0 0 120 120" aria-hidden="true">
                            <defs><linearGradient id="gauge-grad" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0" stop-color="#ffe600"/><stop offset="1" stop-color="#f9e815"/>
                            </linearGradient></defs>
                            <circle class="gauge__track" cx="60" cy="60" r="52"/>
                            <circle class="gauge__fill" cx="60" cy="60" r="52"/>
                        </svg>
                        <div class="gauge__num"><strong id="score-num">0</strong><small>/ ${MAX_SCORE}</small></div>
                    </div>
                    <div>
                        <h2 class="display display--sm result__title">${splitChars(ending.title)}</h2>
                        <p class="result__desc">${esc(ending.description)}</p>
                    </div>
                </div>
                <ol class="recap">${recap}</ol>
                <p class="prank">Les sept esquives faisaient partie du dernier défi ORION. Bien joué !</p>
                <button id="restart-quiz" class="btn btn--gold" type="button">Recommencer l'enquête
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>
                </button>
            </div>`;

        trollContainer.classList.add("hidden");
        resetTrollButton();
        stage.inert = false;
        quizContainer.classList.add("hidden");
        resultContainer.classList.remove("hidden");
        stage.classList.add("is-long");
        countCurrent.textContent = "07";

        starCaption.innerHTML = `Constellation révélée
            <span class="legend"><span style="color:var(--gold-2)">décision juste</span><span style="color:var(--lavender)">partielle</span><span style="color:var(--red)">risquée</span></span>`;
        updateConstellation(true);

        // jauge + compteur
        const fill = $(".gauge__fill", resultContainer);
        const circ = 2 * Math.PI * 52;
        requestAnimationFrame(() => requestAnimationFrame(() => {
            fill.style.strokeDashoffset = String(circ * (1 - totalScore / MAX_SCORE));
        }));
        countUp($("#score-num"), totalScore, 1800);

        $("#restart-quiz").addEventListener("click", restartQuiz);
        $("#restart-quiz").focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }

    function countUp(el, target, dur) {
        if (reduceMotion) { el.textContent = target; return; }
        const start = performance.now() + 300;
        (function step(t) {
            const p = Math.max(0, Math.min(1, (t - start) / dur));
            el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(step);
        })(performance.now());
    }

    function restartQuiz() {
        currentQuestion = 0;
        userAnswers = [];
        currentResult = null;
        trollClickCount = 0;
        phase = "quiz";
        trollContainer.classList.add("hidden");
        resetTrollButton();
        stage.inert = false;
        stage.classList.remove("is-long");
        resultContainer.classList.add("hidden");
        resultContainer.innerHTML = "";
        quizContainer.classList.remove("hidden");
        showQuestion(0, "next");
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }

    function startQuiz() {
        phase = "quiz";
        intro.classList.add("hidden");
        quizContainer.classList.remove("hidden");
        showQuestion(0, "next");
        const first = $(".choice input", quizContainer);
        if (first) first.focus({ preventScroll: true });
    }

    /* ---------------------------------------------------------
       Clavier
       --------------------------------------------------------- */
    document.addEventListener("keydown", e => {
        if (!futurEl.classList.contains("is-active")) return;
        if (validationDialog.open) {
            if (e.key === "Escape" && validationDialog.classList.contains("is-fallback")) {
                closeValidationDialog();
            }
            return;
        }
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (!trollContainer.classList.contains("hidden")) return;

        if (phase === "intro" && e.key === "Enter") { e.preventDefault(); startQuiz(); return; }
        if (phase !== "quiz") return;

        const k = e.key.toLowerCase();
        const map = { "1": 0, "2": 1, "3": 2, "a": 0, "b": 1, "c": 2 };
        if (k in map && map[k] < quizData[currentQuestion].choices.length) {
            selectAnswer(currentQuestion, map[k]);
            const input = $$(".choice input", quizContainer)[map[k]];
            if (input) input.focus({ preventScroll: true });
        } else if (e.key === "ArrowRight" || (e.key === "Enter" && !(e.target instanceof HTMLButtonElement))) {
            e.preventDefault();
            if (currentQuestion === quizData.length - 1) showResult();
            else goToNextQuestion();
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            goToPreviousQuestion();
        }
    });

    /* ---------------------------------------------------------
       Ciel étoilé + halo qui suit la souris
       --------------------------------------------------------- */
    (function sky() {
        const canvas = $("#sky");
        if (!canvas.getContext) return;
        const ctx = canvas.getContext("2d");
        let w, h, dpr, stars = [], shooting = null, mx = 0, my = 0, tx = 0, ty = 0;

        function resize() {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            stars = Array.from({ length: Math.round((w * h) / 6000) }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * 1.1 + 0.2,
                z: Math.random() * 0.8 + 0.2,
                p: Math.random() * Math.PI * 2,
                s: Math.random() * 0.02 + 0.004
            }));
            if (reduceMotion) draw(0);
        }

        function draw(t) {
            ctx.clearRect(0, 0, w, h);
            mx += (tx - mx) * 0.05;
            my += (ty - my) * 0.05;
            for (const s of stars) {
                const a = reduceMotion ? 0.6 : 0.35 + Math.sin(s.p + t * s.s * 0.06) * 0.35;
                ctx.globalAlpha = Math.max(0.05, a) * s.z;
                ctx.fillStyle = s.z > 0.85 ? "#ffe600" : "#f2f2f2";
                ctx.beginPath();
                ctx.arc(s.x + mx * s.z * 14, s.y + my * s.z * 14, s.r, 0, Math.PI * 2);
                ctx.fill();
            }
            // étoile filante occasionnelle
            if (!reduceMotion) {
                if (!shooting && Math.random() < 0.0025) {
                    shooting = { x: Math.random() * w * 0.7 + w * 0.3, y: Math.random() * h * 0.4, life: 0 };
                }
                if (shooting) {
                    shooting.life += 1;
                    const len = 90, sx = shooting.x - shooting.life * 9, sy = shooting.y + shooting.life * 4;
                    const g = ctx.createLinearGradient(sx, sy, sx + len, sy - len * 0.45);
                    g.addColorStop(0, "rgba(255,230,0,.9)");
                    g.addColorStop(1, "rgba(255,230,0,0)");
                    ctx.globalAlpha = Math.max(0, 1 - shooting.life / 45);
                    ctx.strokeStyle = g;
                    ctx.lineWidth = 1.2;
                    ctx.beginPath();
                    ctx.moveTo(sx, sy);
                    ctx.lineTo(sx + len, sy - len * 0.45);
                    ctx.stroke();
                    if (shooting.life > 45) shooting = null;
                }
            }
            ctx.globalAlpha = 1;
        }

        // le ciel étoilé est partagé par les trois époques
        function loop(t) {
            draw(t);
            requestAnimationFrame(loop);
        }

        window.addEventListener("resize", resize);
        window.addEventListener("pointermove", e => {
            tx = e.clientX / window.innerWidth - 0.5;
            ty = e.clientY / window.innerHeight - 0.5;
            document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
            document.documentElement.style.setProperty("--my", `${e.clientY}px`);
        }, { passive: true });

        resize();
        if (!reduceMotion) requestAnimationFrame(loop);
    })();

    /* ---------------------------------------------------------
       Démarrage
       --------------------------------------------------------- */
    $("#start-btn").addEventListener("click", startQuiz);
    trollResultButton.addEventListener("click", handleTrollClick);
    $("#close-validation-dialog").addEventListener("click", closeValidationDialog);

    buildConstellation();
    updateConstellation();
    updateProgress();
})();


/* =========================================================
   5. AMBIANCE COMMUNE — mêmes animations que le Futur
   pour LE PASSÉ et LE PRÉSENT (aucune logique modifiée) :
   · titres qui apparaissent mot par mot
   · éléments qui montent en douceur au défilement
   · lumière dorée qui suit la souris sur les cartes
   ========================================================= */
(() => {
    "use strict";

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Titres mot par mot (comme les questions du quiz)
    function splitWords(el, startDelay = 80) {
        if (!el || el.dataset.split) return;
        el.dataset.split = "1";
        let k = 0;
        const walk = node => {
            [...node.childNodes].forEach(child => {
                if (child.nodeType === Node.TEXT_NODE) {
                    const frag = document.createDocumentFragment();
                    child.textContent.split(/(\s+)/).forEach(part => {
                        if (!part) return;
                        if (/^\s+$/.test(part)) { frag.append(part); return; }
                        const w = document.createElement("span");
                        w.className = "fx-w";
                        w.style.setProperty("--d", `${startDelay + (k++) * 45}ms`);
                        w.textContent = part;
                        frag.append(w);
                    });
                    child.replaceWith(frag);
                } else if (child.nodeType === Node.ELEMENT_NODE) {
                    walk(child);
                }
            });
        };
        walk(el);
    }

    splitWords(document.querySelector("#epoque-passe .intro h1"), 200);
    splitWords(document.querySelector("#epoque-passe .station h2"));
    document.querySelectorAll("#epoque-present .section-title").forEach(t => splitWords(t));

    // 2. Apparition au défilement
    const revealSelectors = [
        "#epoque-passe .station-number",
        "#epoque-passe .era-label",
        "#epoque-passe .station-description",
        "#epoque-passe .category-heading",
        "#epoque-passe .card",
        "#epoque-present .section-description",
        "#epoque-present .form-box",
        "#epoque-present .search-band .container"
    ];

    const items = document.querySelectorAll(revealSelectors.join(","));

    if (reduceMotion || !("IntersectionObserver" in window)) {
        items.forEach(el => el.classList.add("fx-in"));
    } else {
        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("fx-in");
                io.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        items.forEach(el => {
            el.classList.add("fx-reveal");
            // décalage en cascade entre cartes voisines
            const siblings = el.parentElement ? [...el.parentElement.children] : [];
            el.style.setProperty("--fx-i", Math.max(0, siblings.indexOf(el)));
            io.observe(el);
        });

        // les éléments déjà visibles au moment d'un changement d'époque
        document.querySelectorAll(".site-header nav a").forEach(link => {
            link.addEventListener("click", () => {
                requestAnimationFrame(() => {
                    items.forEach(el => {
                        const r = el.getBoundingClientRect();
                        if (r.top < window.innerHeight && r.bottom > 0 && r.width > 0) el.classList.add("fx-in");
                    });
                });
            });
        });
    }

    // 3. Lumière dorée qui suit la souris (cartes, formulaires, propositions)
    document.addEventListener("pointermove", e => {
        const target = e.target instanceof Element
            ? e.target.closest("#epoque-passe .card-face, #epoque-present .form-box, #epoque-present .proposal-card")
            : null;
        if (!target) return;
        const r = target.getBoundingClientRect();
        target.style.setProperty("--cx", `${e.clientX - r.left}px`);
        target.style.setProperty("--cy", `${e.clientY - r.top}px`);
    }, { passive: true });
})();

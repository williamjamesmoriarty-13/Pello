import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────────────────────
   Page de téléchargement de Pello. Un seul fichier, aucune dépendance.
   Modifie seulement le bloc APP et le MESSAGE juste en dessous.
   ───────────────────────────────────────────────────────────── */
const APP = {
  nom: "Pello",
  version: "2.1.0",
  taille: "≈ 127 Mo", // à ajuster avec le poids réel de ton APK
  apk: "https://github.com/williamjamesmoriarty-13/Pello/releases/download/v2/perllilo-v2.1.apk", // chemin ou lien du fichier APK (mets-le dans public/ si tu utilises Vite)
};
const MESSAGE = "Fait à la main, avec de la laine et des cailloux.";

/* ───── Contenu : tutoriel de toutes les pages ───── */
const GROUPES = [
  ["tout", "Tout"],
  ["debut", "Démarrer"],
  ["collec", "Collection"],
  ["ciel", "Ciel"],
  ["carte", "Carte"],
  ["plus", "Plus"],
  ["reglages", "Réglages"],
];

const TUTO = [
  {
    id: "lancement", g: "debut", e: "😴", t: "Le premier lancement",
    r: "Moins d’une minute, et tu peux tout passer.",
    s: [
      "Réveille le nounours en touchant le bouton.",
      "Dis-lui ton prénom, puis choisis son nom (des idées sont proposées).",
      "Choisis tes collections : pierres, coquillages, fleurs, ciels, fossiles, ou une à toi.",
      "Choisis l’ambiance : jour, nuit ou automatique.",
    ],
    a: "« Passer l’introduction » est toujours en bas. Rien n’est définitif : l’apparence se change dans les réglages.",
  },
  {
    id: "plus-bouton", g: "debut", e: "➕", t: "Le gros bouton rose",
    r: "Il est au milieu de la barre du bas.",
    s: [
      "Touche le bouton : quatre bulles s’ouvrent en éventail.",
      "Trouvaille, Nounours, Ciel ou Lieu rêvé : touche celle qui te plaît.",
      "Pour fermer sans rien faire, touche à côté.",
    ],
  },
  {
    id: "accueil", g: "collec", e: "🪨", t: "L’accueil : ta collection",
    r: "Le premier onglet de la barre du bas.",
    s: [
      "Le nounours en haut réagit quand tu le touches.",
      "Le « trésor du jour » met en avant une de tes trouvailles : touche-le pour l’ouvrir.",
      "La barre de recherche cherche dans les noms, les lieux, les notes et les étiquettes.",
      "Les pastilles de couleur filtrent par collection.",
      "« Tes chiffres » se plie et se déplie. La mosaïque « ciels du mois » mène à l’onglet Ciel.",
      "Touche une carte pour l’ouvrir. Tire la liste vers le bas pour tout mélanger et redécouvrir.",
    ],
  },
  {
    id: "trier", g: "collec", e: "🪵", t: "Trier, filtrer, étagère",
    r: "Le bouton ⚙️ à droite de la recherche.",
    s: [
      "Trie par plus récent, plus ancien, nom, lieu ou favoris.",
      "Passe de la grille à l’étagère en bois : tes trouvailles posées comme dans une vitrine.",
      "Filtre par période, par favoris, par lieu ou par étiquettes.",
      "« Tout effacer » remet tout à zéro.",
    ],
  },
  {
    id: "selection", g: "collec", e: "✅", t: "Choisir plusieurs trouvailles",
    r: "Un appui long sur une carte, et c’est parti.",
    s: [
      "Appuie longtemps sur une carte, puis touche les autres.",
      "Déplacer les envoie dans une autre collection.",
      "Exporter crée une sauvegarde de la sélection.",
      "Supprimer les met à la corbeille, avec 10 secondes pour annuler.",
      "Le ✕ quitte la sélection.",
    ],
  },
  {
    id: "collections", g: "collec", e: "🧺", t: "Créer ses collections",
    r: "Coquillages, fleurs, plumes… autant que tu veux.",
    s: [
      "Sur l’accueil, touche « ＋ Collection » tout au bout des pastilles, ou va dans Réglages, puis « Gérer mes collections ».",
      "Donne un nom, choisis un emoji et une couleur. Des idées toutes prêtes sont proposées.",
      "Active « fiche géologique » si ce sont des pierres : la dureté et l’éclat apparaîtront sur leurs fiches.",
      "Touche une collection pour la modifier. Si tu en supprimes une, ses trouvailles passent dans « Autres », rien n’est perdu.",
    ],
  },
  {
    id: "ajout", g: "collec", e: "📷", t: "Ajouter une trouvaille",
    r: "Deux gestes : le + puis Trouvaille.",
    s: [
      "Rien ne s’ouvre tout seul : touche « Prendre une photo » ou « Choisir dans la galerie » pour utiliser une image que tu as déjà.",
      "Le nom est facultatif. Choisis la collection et la rareté.",
      "« Plus de détails » ajoute un type, des notes et des étiquettes.",
      "Touche Enregistrer. Le lieu s’ajoute tout seul quelques secondes après.",
      "Plusieurs photos d’un coup ? Touche « Plusieurs » : chacune devient un brouillon marqué « à compléter ».",
    ],
    a: "Tout est facultatif sauf la photo.",
  },
  {
    id: "nounours", g: "collec", e: "🧸", t: "Ajouter un nounours",
    r: "Le + puis Nounours : il a son propre formulaire.",
    s: [
      "Prends-le en photo.",
      "Donne-lui un nom, une espèce, une couleur et une matière.",
      "Note qui te l’a offert, d’où il vient et la date d’arrivée.",
      "Raconte son histoire dans « Souvenir » et marque-le 💖 s’il est ton préféré.",
    ],
  },
  {
    id: "fiche", g: "collec", e: "🔎", t: "La fiche d’une trouvaille",
    r: "Touche une carte pour l’ouvrir.",
    s: [
      "Jusqu’à 6 photos : glisse pour les parcourir, touche pour le plein écran, pince ou double-touche pour zoomer.",
      "Un appui long sur une photo : la mettre en première ou la supprimer.",
      "Le cœur en haut marque un favori.",
      "Tout s’enregistre tout seul pendant que tu écris.",
      "Lieu : « 📍 Ici, maintenant » note où tu es, « 🗺️ Sur la carte » l’affiche sur la carte.",
      "Pour les pierres, tape un type connu (quartz, basalte…) : la fiche géologique se remplit, et tu corriges comme tu veux.",
      "En bas : partager en image, dupliquer, supprimer.",
    ],
  },
  {
    id: "corbeille", g: "collec", e: "🗑️", t: "La corbeille",
    r: "Rien n’est perdu tout de suite.",
    s: [
      "Une trouvaille supprimée reste 30 jours dans Réglages, puis Corbeille.",
      "« Rendre » la remet dans ta collection. Le ✕ l’efface pour de bon.",
    ],
  },
  {
    id: "ciel-cal", g: "ciel", e: "🗓️", t: "Le calendrier des ciels",
    r: "L’onglet Ciel, avec le soleil.",
    s: [
      "Chaque jour rempli devient une pastille de la couleur de son ciel.",
      "Touche un jour pour l’ouvrir ou le remplir. Aujourd’hui est entouré, les jours à venir sont grisés.",
      "Les flèches changent de mois.",
      "Bascule sur « Mur de ciels » pour voir toutes tes photos en grand.",
    ],
  },
  {
    id: "ciel-jour", g: "ciel", e: "🌅", t: "Remplir un ciel",
    r: "Une entrée par jour, modifiable à volonté.",
    s: [
      "Touche + puis Ciel, ou le bouton « Remplir le ciel d’aujourd’hui ».",
      "Prends une photo : Pello en sort une palette de 5 couleurs tout seul.",
      "Touche une couleur pour en faire celle du jour. Un appui long la copie.",
      "Ajoute une humeur et une note, puis Enregistrer.",
    ],
  },
  {
    id: "ciel-data", g: "ciel", e: "🌙", t: "Le ciel aujourd’hui",
    r: "La carte tout en bas de l’onglet Ciel.",
    s: [
      "Elle donne l’heure du lever et du coucher du soleil, la durée du jour et la phase de la lune.",
      "Elle te montre aussi le ciel de la même date l’an dernier, s’il existe.",
      "Tout est calculé sur ton téléphone, sans réseau. Si besoin, touche « Utiliser ma position ».",
    ],
  },
  {
    id: "doree", g: "ciel", e: "🌇", t: "L’heure dorée",
    r: "Un petit rappel, jamais insistant.",
    s: [
      "Active-la dans Réglages, section Heure dorée, et accepte les notifications.",
      "Choisis lever, coucher ou les deux, les jours de la semaine et tes heures de silence.",
      "Pello te prévient 20 minutes avant. Si tu ne postes rien, il ne te relance pas.",
    ],
  },
  {
    id: "carte-finds", g: "carte", e: "📍", t: "La carte de tes trouvailles",
    r: "L’onglet Carte.",
    s: [
      "Chaque trouvaille est une épingle, de la couleur de sa collection.",
      "Quand elles sont nombreuses, elles se regroupent : touche un groupe pour zoomer.",
      "Touche une épingle : une carte apparaît, touche-la pour ouvrir la fiche.",
      "Filtre par collection ou par période. Le bouton 📍 te recentre.",
    ],
  },
  {
    id: "carte-gratter", g: "carte", e: "☁️", t: "La carte à gratter",
    r: "Bascule en haut de la carte.",
    s: [
      "Les pays visités se colorent. Les pays rêvés restent grisés.",
      "Le compteur dit « X pays visités, Y à rêver ».",
      "Pour gratter un pays : dans Rêves de voyage, passe le statut sur « Parti ».",
    ],
  },
  {
    id: "carte-off", g: "carte", e: "📥", t: "Les cartes hors-ligne",
    r: "Pour les road trips et les campings.",
    s: [
      "Zoome sur la région qui t’intéresse, puis touche 📥.",
      "Pello annonce le poids approximatif avant de télécharger.",
      "Donne un nom à la zone et touche Télécharger. Elle marchera sans réseau.",
      "Tu peux supprimer une zone à tout moment.",
    ],
  },
  {
    id: "arbi", g: "plus", e: "💌", t: "Arbi",
    r: "Le premier bouton de l’onglet Plus.",
    s: ["Touche-le pour lire le petit message qui t’attend."],
  },
  {
    id: "reves", g: "plus", e: "🧭", t: "Rêves de voyage",
    r: "Plus, puis Rêves de voyage.",
    s: [
      "« Ajouter un rêve » : choisis un pays, puis une ville (ou écris ton propre lieu), puis un statut (rêvé, en préparation, parti).",
      "Ajoute la saison idéale, un budget en ariary, des notes et une photo.",
      "Filtre ta liste par statut.",
      "Passer un rêve sur « Parti » gratte le pays sur la carte.",
    ],
  },
  {
    id: "itineraire", g: "plus", e: "🛣️", t: "Itinéraire de rêve",
    r: "Dans Rêves de voyage, bouton Itinéraire.",
    s: [
      "Touche tes étapes dans l’ordre du voyage.",
      "Pello estime la distance, la durée au volant et le nombre d’étapes. Il n’y a pas de navigation.",
      "Enregistre l’itinéraire ou exporte-le en image.",
    ],
  },
  {
    id: "tricot", g: "plus", e: "🧶", t: "Crochet et tricot", r: "Plus, puis Crochet et tricot.",
    s: [
      "Crée un projet : nom, laine, aiguilles ou crochet.",
      "Le compteur a de très gros boutons +1 et −1, faciles à toucher sans regarder. Le téléphone vibre à chaque rang et l’écran reste allumé.",
      "L’alerte de motif te prévient tous les N rangs avec ton message.",
      "Écris tes notes, ajoute une photo (appareil ou galerie).",
      "Quand c’est fini, touche « Projet terminé » : il rejoint tes réalisations.",
    ],
  },
  {
    id: "crea", g: "plus", e: "🪡", t: "Broderie, couture et random shit", r: "Trois autres ateliers dans Plus, section Créer.",
    s: [
      "Broderie, Couture, et « Random shit I make out of boredom » fonctionnent comme le crochet : un projet avec photo, notes, matériaux et outils.",
      "La broderie a aussi un compteur de points. La couture et les créations par ennui n’en ont pas.",
      "Un projet terminé rejoint « Mes réalisations ».",
    ],
  },
  {
    id: "planner", g: "plus", e: "🗓️", t: "Daily planner", r: "Plus, section Organiser.",
    s: [
      "Choisis un jour dans la bande de la semaine. Les flèches changent de semaine, et un point rose marque les jours déjà remplis.",
      "Ajoute des tâches, avec une heure si tu veux. Touche une tâche pour la cocher.",
      "Une tâche pas faite ? Appui long : « À demain ». Ou glisse toutes les non faites d’un coup.",
      "Note ton humeur, ta petite joie du jour et tes notes libres.",
    ],
    a: "Il n’y a jamais de retard affiché : ce qui n’est pas fait se glisse simplement au lendemain.",
  },
  {
    id: "camping", g: "plus", e: "🏕️", t: "Camping",
    r: "Des listes prêtes à cocher.",
    s: [
      "« Nouvelle liste » propose des modèles : week-end, road trip, randonnée ou liste vide.",
      "Touche une ligne pour la cocher. Les conseils courts sont sous chaque ligne.",
      "Ajoute tes propres éléments. Un appui long retire une ligne.",
      "« Tout décocher » repart de zéro. Aucun rappel automatique.",
    ],
  },
  {
    id: "anime", g: "plus", e: "📺", t: "Anime, manga, manhwa et manhua", r: "Trois listes : en cours, à voir, terminé.",
    s: [
      "Ajoute un titre, choisis anime, manga, manhwa ou manhua, puis le statut et où tu en es (épisode ou chapitre).",
      "Donne une note sur 5 étoiles et ton appréciation.",
      "Garde tes citations préférées : elles restent privées.",
    ],
  },
  {
    id: "books", g: "plus", e: "📚", t: "Books", r: "Les mêmes listes : en cours, à lire, terminé.",
    s: [
      "Ajoute le titre et l’auteur·rice, puis choisis un genre : straight romance, fantasy / fantastique, danmei, BL et m/m romance, horreur et thriller, ou autre.",
      "Note où tu en es, donne une note sur 5 étoiles et ton appréciation.",
      "Filtre ta liste par genre pour retrouver une envie précise.",
    ],
  },
  {
    id: "films", g: "plus", e: "🎬", t: "Films et séries", r: "Même principe que les livres.",
    s: [
      "Choisis film ou série, le statut, et où tu en es (saison, épisode).",
      "Ajoute une note et ton appréciation.",
    ],
  },
  {
    id: "bilan", g: "plus", e: "🎞️", t: "Le bilan de l’année",
    r: "Plus joli en décembre, disponible toute l’année.",
    s: [
      "Glisse les pages : tes trouvailles, ton plus beau ciel, ton lieu préféré, la palette de ton année, un souvenir au hasard.",
      "« Partager cette page » l’envoie en image.",
    ],
  },
  {
    id: "fiertes", g: "plus", e: "🏅", t: "Les petites fiertés",
    r: "Des médailles qui arrivent toutes seules.",
    s: [
      "Elles se débloquent quand tu fais des choses que tu aimais déjà faire.",
      "Il n’y a ni série à tenir ni retard : elles ne sont jamais obligatoires.",
    ],
  },
  {
    id: "apparence", g: "reglages", e: "🎨", t: "L’apparence",
    r: "Plus, puis Réglages.",
    s: [
      "Choisis Auto, Jour ou Nuit.",
      "Change la couleur d’accent parmi cinq.",
      "Agrandis le texte si tu veux, et réduis les animations si elles te fatiguent.",
    ],
  },
  {
    id: "sauvegarde", g: "reglages", e: "💾", t: "Sauvegarder et restaurer",
    r: "Tes données ne sont que sur ton téléphone : une sauvegarde les protège.",
    s: [
      "« Sauvegarder tout » crée un seul fichier (données et photos) à ranger où tu veux : Drive, Fichiers…",
      "« Restaurer une sauvegarde » remplace le contenu actuel par celui du fichier.",
      "« Album PDF » fabrique un livre de ta collection, pour l’imprimer ou l’offrir.",
      "Un rappel mensuel est possible, jamais obligatoire.",
      "Nouveau téléphone ? Sauvegarde sur l’ancien, restaure sur le nouveau.",
    ],
  },
  {
    id: "verrou", g: "reglages", e: "🔒", t: "Le verrouillage",
    r: "Réglages, section Confidentialité.",
    s: [
      "Active-le pour demander ton empreinte, ton visage ou ton code.",
      "Il est demandé au lancement et quand tu reviens après 30 secondes d’absence.",
    ],
    a: "Il faut avoir réglé un code ou une empreinte sur le téléphone avant.",
  },
];

const ETAPES_INSTALL = [
  ["Télécharge le fichier", "Touche le bouton « Télécharger Pello ». Le fichier se range dans tes téléchargements."],
  ["Ouvre-le", "Touche la notification de fin de téléchargement, ou ouvre le fichier depuis l’appli Fichiers. Si Android dit que l’installation est bloquée, touche Paramètres et autorise ton navigateur à installer des applis. C’est normal pour une appli qui ne vient pas du Play Store."],
  ["Installe", "Touche Installer. Si Play Protect s’inquiète, touche « Installer quand même »."],
  ["Ouvre Pello", "Le nounours dort. À toi de le réveiller."],
];

const FAQ = [
  ["Où vont mes photos et mes données ?", "Nulle part. Il n’y a ni compte ni publicité, et rien n’est envoyé sur internet. Tout reste sur ton téléphone, et il n’en sort que si tu fais une sauvegarde."],
  ["Ça marche sans internet ?", "Oui, tout marche, même en pleine nature. Seul le fond de carte a besoin du réseau la première fois que tu regardes une zone. Télécharge-la ensuite pour l’avoir hors-ligne."],
  ["Pourquoi Pello demande l’accès à l’appareil photo, à la position, aux notifications ?", "Pour prendre tes photos, noter où tu as trouvé tes trésors, et te prévenir à l’heure dorée si tu le veux. Chaque demande arrive au moment où elle sert, jamais toutes d’un coup. Tu peux refuser : le reste marche quand même."],
  ["Comment mettre à jour l’appli ?", "Télécharge la nouvelle version ici et installe-la par-dessus l’ancienne. Tes données restent. Fais une sauvegarde avant, par prudence."],
  ["Et sur iPhone ?", "Pour l’instant, Pello existe seulement sur Android."],
];

/* ───── Petits éléments ───── */
const Chevron = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="pl-chev">
    <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ETOILES = [
  [8, 10, 0], [22, 24, 1.2], [38, 8, 2.1], [57, 18, 0.6], [74, 9, 1.7], [90, 22, 0.3],
  [14, 42, 2.4], [84, 46, 1], [5, 64, 1.5], [93, 70, 2.2], [30, 56, 0.9], [66, 58, 1.9],
];

function Cadeau({ ouvert, onToggle }) {
  const ink = "#2B2140";
  const glisse = "transform .7s cubic-bezier(.3,1.5,.5,1)";
  return (
    <button type="button" className="pl-cadeau" onClick={onToggle} aria-pressed={ouvert}
      aria-label={ouvert ? "Refermer le cadeau" : "Ouvrir le cadeau"}>
      <svg viewBox="0 0 220 200" role="img" aria-hidden="true">
        <ellipse cx="110" cy="190" rx="78" ry="8" fill="#000" opacity=".25" />
        <g style={{ transform: ouvert ? "translateY(0)" : "translateY(72px)", transition: glisse }}>
          <circle cx="82" cy="74" r="15" fill="#B9A4FF" stroke={ink} strokeWidth="4" />
          <circle cx="138" cy="74" r="15" fill="#B9A4FF" stroke={ink} strokeWidth="4" />
          <circle cx="110" cy="100" r="36" fill="#B9A4FF" stroke={ink} strokeWidth="4" />
          <circle cx="97" cy="96" r="4" fill={ink} />
          <circle cx="123" cy="96" r="4" fill={ink} />
        </g>
        <rect x="45" y="108" width="130" height="78" rx="10" fill="#FF9EC4" stroke={ink} strokeWidth="4" />
        <rect x="100" y="108" width="20" height="78" fill="#FFE38A" stroke={ink} strokeWidth="4" />
        <g style={{ transform: ouvert ? "translate(-26px,-78px) rotate(-22deg)" : "translate(0,0) rotate(0)", transformOrigin: "110px 98px", transition: glisse }}>
          <rect x="38" y="84" width="144" height="30" rx="10" fill="#FF7FB0" stroke={ink} strokeWidth="4" />
          <rect x="100" y="84" width="20" height="30" fill="#FFE38A" stroke={ink} strokeWidth="4" />
          <ellipse cx="90" cy="76" rx="20" ry="11" fill="#FFE38A" stroke={ink} strokeWidth="4" transform="rotate(-18 90 76)" />
          <ellipse cx="130" cy="76" rx="20" ry="11" fill="#FFE38A" stroke={ink} strokeWidth="4" transform="rotate(18 130 76)" />
          <circle cx="110" cy="80" r="9" fill="#FFE38A" stroke={ink} strokeWidth="4" />
        </g>
        <g style={{ opacity: ouvert ? 1 : 0, transition: "opacity .5s .25s" }} fill="#FFE38A" stroke={ink} strokeWidth="2.5" strokeLinejoin="round">
          <path d="M30 52l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
          <path d="M190 40l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
          <path d="M184 110l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" />
        </g>
      </svg>
    </button>
  );
}

/* ───── Page ───── */
export default function PelloDownload() {
  const [ouvert, setOuvert] = useState(false);
  const [groupe, setGroupe] = useState("tout");
  const [ouverte, setOuverte] = useState(null);
  const [lance, setLance] = useState(false);
  const [barre, setBarre] = useState(false);
  const boutonHero = useRef(null);
  const installRef = useRef(null);

  useEffect(() => {
    if (document.getElementById("pello-fonts")) return;
    const l = document.createElement("link");
    l.id = "pello-fonts"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@500;700;800&display=swap";
    document.head.appendChild(l);
  }, []);

  // La barre de téléchargement collée en bas apparaît quand le gros bouton sort de l'écran par le haut.
  useEffect(() => {
    const el = boutonHero.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const o = new IntersectionObserver(([e]) => setBarre(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    o.observe(el);
    return () => o.disconnect();
  }, []);

  const liste = TUTO.filter((x) => groupe === "tout" || x.g === groupe);
  const telecharger = () => setLance(true);

  return (
    <div className="pl">
      <style>{CSS}</style>

      <header className="pl-hero">
        {ETOILES.map(([x, y, d], i) => (
          <span key={i} className="pl-etoile" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }} aria-hidden="true" />
        ))}
        <div className="pl-wrap pl-hero-in">
          <Cadeau ouvert={ouvert} onToggle={() => setOuvert((o) => !o)} />
          <p className="pl-indice" aria-live="polite">{ouvert ? "Surprise !" : "Touche le cadeau"}</p>
          <h1 className="pl-titre">{APP.nom}</h1>
          <p className="pl-accroche">Garde tout ce qui te fascine au même endroit.</p>
          <p className="pl-sous">Une appli faite à la main, rien que pour <b style={{ color: "white" }}> Ralison Orean Perllilo </b>. Tes trouvailles, tes ciels, tes rêves de voyage, dans ta poche.</p>
          <a ref={boutonHero} className="pl-btn pl-btn-grand" href={APP.apk} download onClick={telecharger}>
            Télécharger {APP.nom}
          </a>
          <p className="pl-meta">Android · version {APP.version} · {APP.taille}</p>
          {lance && (
            <p className="pl-lance" role="status">C’est parti ! Passe à l’installation, juste en dessous.</p>
          )}
        </div>
      </header>

      <main>
        <section className="pl-section pl-wrap" ref={installRef} aria-labelledby="h-install">
          <h2 id="h-install">Installer en 4 gestes</h2>
          <ol className="pl-etapes">
            {ETAPES_INSTALL.map(([t, d], i) => (
              <li key={t}>
                <span className="pl-num" aria-hidden="true">{i + 1}</span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="pl-section pl-wrap" aria-labelledby="h-dedans">
          <h2 id="h-dedans">Ce qui t’attend à l’intérieur</h2>
          <div className="pl-trio">
            <div className="pl-carte pl-c1"><span className="pl-em" aria-hidden="true">🪨</span><h3>Collectionner</h3><p>Pierres, coquillages, fleurs, nounours : une photo, un nom, un souvenir, et c’est rangé.</p></div>
            <div className="pl-carte pl-c2"><span className="pl-em" aria-hidden="true">🌅</span><h3>Contempler</h3><p>Un ciel par jour, une couleur par ciel. Le mois devient une mosaïque.</p></div>
            <div className="pl-carte pl-c3"><span className="pl-em" aria-hidden="true">🧭</span><h3>S’évader</h3><p>Une carte à gratter, des destinations rêvées, et le premier road trip en préparation.</p></div>
          </div>
        </section>

        <section className="pl-section pl-wrap" aria-labelledby="h-tuto">
          <h2 id="h-tuto">Mode d’emploi, page par page</h2>
          <p className="pl-intro">Touche une ligne pour la déplier. Utilise les pastilles pour aller vers la partie qui t’intéresse.</p>
          <div className="pl-pastilles" role="tablist" aria-label="Parties du mode d’emploi">
            {GROUPES.map(([k, l]) => (
              <button key={k} role="tab" aria-selected={groupe === k} className={"pl-pastille" + (groupe === k ? " on" : "")}
                onClick={() => { setGroupe(k); setOuverte(null); }}>{l}</button>
            ))}
          </div>

          <div className="pl-liste">
            {liste.map((x) => {
              const est = ouverte === x.id;
              return (
                <div key={x.id} className={"pl-acc" + (est ? " open" : "")}>
                  <button type="button" className="pl-acc-tete" aria-expanded={est} aria-controls={"p-" + x.id}
                    onClick={() => setOuverte(est ? null : x.id)}>
                    <span className="pl-badge" aria-hidden="true">{x.e}</span>
                    <span className="pl-acc-txt"><strong>{x.t}</strong><small>{x.r}</small></span>
                    <Chevron />
                  </button>
                  <div className="pl-acc-corps" id={"p-" + x.id} role="region" aria-label={x.t}>
                    <div className="pl-acc-in">
                      <ul>{x.s.map((s, i) => <li key={i}>{s}</li>)}</ul>
                      {x.a && <p className="pl-astuce"><span aria-hidden="true">💡</span> {x.a}</p>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="pl-section pl-wrap" aria-labelledby="h-faq">
          <h2 id="h-faq">Questions fréquentes</h2>
          <div className="pl-liste">
            {FAQ.map(([q, r]) => (
              <details key={q} className="pl-faq">
                <summary><span>{q}</span><Chevron /></summary>
                <p>{r}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="pl-section pl-wrap pl-final" aria-labelledby="h-fin">
          <h2 id="h-fin">Prête ?</h2>
          <a className="pl-btn pl-btn-grand" href={APP.apk} download onClick={telecharger}>Télécharger {APP.nom}</a>
          <p className="pl-meta pl-meta-clair">Android · version {APP.version} · {APP.taille}</p>
        </section>
      </main>

      <footer className="pl-pied"><p>{MESSAGE}</p></footer>

      <div className={"pl-barre" + (barre ? " vue" : "")} aria-hidden={!barre}>
        <a className="pl-btn" href={APP.apk} download onClick={telecharger} tabIndex={barre ? 0 : -1}>Télécharger {APP.nom}</a>
      </div>
    </div>
  );
}

/* ───── Styles (préfixe pl- pour ne rien casser ailleurs) ───── */
const CSS = `
.pl{--nuit:#231B45;--nuit2:#33285F;--creme:#FFF6E8;--encre:#2B2140;--lilas:#B9A4FF;--rose:#FF9EC4;--menthe:#9BEBD0;--beurre:#FFE38A;--pêche:#FFC9A3;
  width:100%;min-height:100vh;min-height:100svh;background:var(--creme);color:var(--encre);font-family:'Nunito',system-ui,sans-serif;font-size:17px;line-height:1.55;
  -webkit-text-size-adjust:100%;overflow-x:hidden;text-align:left}
.pl *,.pl *::before,.pl *::after{box-sizing:border-box}
.pl h1,.pl h2,.pl h3,.pl p,.pl ul,.pl ol{margin:0;padding:0}
.pl h1,.pl h2,.pl h3,.pl strong,.pl .pl-btn,.pl .pl-pastille,.pl summary{font-family:'Fredoka','Nunito',system-ui,sans-serif}
.pl-wrap{width:100%;max-width:520px;margin:0 auto;padding-left:20px;padding-right:20px}

/* hero : ciel de nuit, le cadeau est le seul moment mémorable */
.pl-hero{position:relative;background:radial-gradient(120% 80% at 50% 0%,var(--nuit2),var(--nuit) 70%);color:#FFF6E8;
  padding:max(28px,env(safe-area-inset-top)) 0 44px;border-radius:0 0 40px 40px;overflow:hidden;border-bottom:4px solid var(--encre)}
.pl-hero-in{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center}
.pl-etoile{position:absolute;width:6px;height:6px;border-radius:50%;background:var(--beurre);opacity:.2;animation:pl-brille 4.5s ease-in-out infinite}
@keyframes pl-brille{0%,100%{opacity:.15;transform:scale(.8)}50%{opacity:.9;transform:scale(1.15)}}
.pl-cadeau{background:none;border:0;padding:0;cursor:pointer;width:min(72vw,270px);-webkit-tap-highlight-color:transparent;border-radius:24px}
.pl-cadeau svg{display:block;width:100%;height:auto;overflow:visible}
.pl-indice{margin-top:2px;font-weight:700;font-size:15px;color:var(--beurre);min-height:24px}
.pl-titre{font-weight:700;font-size:clamp(54px,17vw,80px);line-height:1;margin-top:8px;letter-spacing:.01em;text-shadow:4px 4px 0 var(--encre),0 0 0 #000}
.pl-accroche{margin-top:14px;font-family:'Fredoka',sans-serif;font-weight:500;font-size:22px;line-height:1.25;max-width:20ch}
.pl-sous{margin-top:10px;max-width:34ch;color:#E4DBFF}
.pl-meta{margin-top:12px;font-size:14px;font-weight:700;color:#D6CBFF}
.pl-meta-clair{color:var(--encre);opacity:.75}
.pl-lance{margin-top:14px;padding:10px 14px;border-radius:16px;background:var(--menthe);color:var(--encre);font-weight:700;border:3px solid var(--encre)}

/* boutons « sticker » : bord épais et ombre dure */
.pl-btn{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:12px 26px;border-radius:30px;border:3.5px solid var(--encre);
  background:var(--beurre);color:var(--encre);font-weight:600;font-size:19px;text-decoration:none;box-shadow:5px 5px 0 var(--encre);
  transition:transform .12s,box-shadow .12s;-webkit-tap-highlight-color:transparent}
.pl-btn:active{transform:translate(4px,4px);box-shadow:1px 1px 0 var(--encre)}
.pl-btn-grand{margin-top:22px;width:100%;max-width:340px;min-height:62px;font-size:22px;background:var(--rose)}
.pl a:focus-visible,.pl button:focus-visible,.pl summary:focus-visible{outline:4px solid var(--lilas);outline-offset:3px}
.pl-hero a:focus-visible,.pl-hero button:focus-visible{outline-color:var(--beurre)}

/* sections */
.pl-section{padding-top:44px}
.pl-section h2{font-weight:700;font-size:28px;line-height:1.15;margin-bottom:16px}
.pl-intro{margin-bottom:16px;max-width:44ch}

.pl-etapes{list-style:none;display:grid;gap:14px}
.pl-etapes li{display:flex;gap:14px;align-items:flex-start;background:#fff;border:3px solid var(--encre);border-radius:22px;padding:14px 16px;box-shadow:4px 4px 0 var(--encre)}
.pl-num{flex:none;width:40px;height:40px;border-radius:50%;background:var(--lilas);border:3px solid var(--encre);display:grid;place-items:center;font-family:'Fredoka',sans-serif;font-weight:700;font-size:20px}
.pl-etapes h3{font-weight:600;font-size:19px;line-height:1.2;margin-bottom:2px}
.pl-etapes p{font-size:16px}

.pl-trio{display:grid;gap:14px}
.pl-carte{border:3px solid var(--encre);border-radius:26px 26px 26px 8px;padding:16px 18px 18px;box-shadow:4px 4px 0 var(--encre)}
.pl-c1{background:var(--menthe)}.pl-c2{background:var(--pêche);border-radius:26px 8px 26px 26px}.pl-c3{background:var(--lilas)}
.pl-em{display:block;font-size:30px;line-height:36px;margin-bottom:4px}
.pl-carte h3{font-weight:600;font-size:21px;margin-bottom:2px}

/* mode d'emploi */
.pl-pastilles{display:flex;gap:8px;overflow-x:auto;padding:4px 20px 12px;margin:0 -20px 4px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.pl-pastilles::-webkit-scrollbar{display:none}
.pl-pastille{flex:none;min-height:46px;padding:8px 18px;border-radius:24px;border:3px solid var(--encre);background:#fff;color:var(--encre);font-weight:600;font-size:16px;cursor:pointer}
.pl-pastille.on{background:var(--beurre);box-shadow:3px 3px 0 var(--encre)}
.pl-liste{display:grid;gap:12px}
.pl-acc{background:#fff;border:3px solid var(--encre);border-radius:22px;overflow:hidden;transition:box-shadow .2s,background .2s}
.pl-acc.open{box-shadow:5px 5px 0 var(--encre);background:#FFFDF8}
.pl-acc-tete{display:flex;align-items:center;gap:12px;width:100%;min-height:68px;padding:12px 14px;background:none;border:0;text-align:left;cursor:pointer;color:inherit;font:inherit}
.pl-badge{flex:none;width:46px;height:46px;border-radius:50%;border:3px solid var(--encre);background:var(--creme);display:grid;place-items:center;font-size:23px;line-height:1}
.pl-acc-txt{flex:1;display:flex;flex-direction:column;min-width:0}
.pl-acc-txt strong{font-weight:600;font-size:18px;line-height:1.2}
.pl-acc-txt small{font-size:14.5px;opacity:.75;line-height:1.3;margin-top:2px}
.pl-chev{flex:none;transition:transform .25s}
.pl-acc.open .pl-chev,.pl-faq[open] .pl-chev{transform:rotate(180deg)}
.pl-acc-corps{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s ease}
.pl-acc.open .pl-acc-corps{grid-template-rows:1fr}
.pl-acc-in{overflow:hidden;min-height:0;padding:0 18px}
.pl-acc.open .pl-acc-in{padding-bottom:16px}
.pl-acc-in ul{list-style:none;display:grid;gap:10px}
.pl-acc-in li{position:relative;padding-left:22px}
.pl-acc-in li::before{content:"";position:absolute;left:2px;top:.62em;width:10px;height:10px;border-radius:50%;background:var(--rose);border:2.5px solid var(--encre)}
.pl-astuce{margin-top:14px;padding:10px 14px;background:var(--beurre);border:3px solid var(--encre);border-radius:16px;font-weight:700;font-size:15.5px}

.pl-faq{background:#fff;border:3px solid var(--encre);border-radius:22px;overflow:hidden}
.pl-faq summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:64px;padding:12px 16px;cursor:pointer;font-weight:600;font-size:18px;line-height:1.25}
.pl-faq summary::-webkit-details-marker{display:none}
.pl-faq p{padding:0 16px 16px}

.pl-final{display:flex;flex-direction:column;align-items:center;text-align:center;padding-bottom:20px}
.pl-final h2{margin-bottom:0}
.pl-pied{margin-top:36px;padding:28px 20px calc(110px + env(safe-area-inset-bottom));text-align:center;background:var(--nuit);color:#E4DBFF;border-top:4px solid var(--encre);border-radius:36px 36px 0 0}
.pl-pied p{max-width:30ch;margin:0 auto;font-family:'Fredoka',sans-serif;font-weight:500;font-size:18px}

/* barre de téléchargement collée en bas, sur mobile */
.pl-barre{position:fixed;left:0;right:0;bottom:0;z-index:20;display:flex;justify-content:center;padding:10px 20px calc(12px + env(safe-area-inset-bottom));
  background:linear-gradient(to top,var(--creme) 55%,rgba(255,246,232,0));transform:translateY(130%);transition:transform .35s cubic-bezier(.3,1.3,.5,1);pointer-events:none}
.pl-barre.vue{transform:none}
.pl-barre .pl-btn{pointer-events:auto;width:100%;max-width:440px;background:var(--rose)}

@media (min-width:700px){.pl-hero{border-radius:0 0 56px 56px}.pl-section{padding-top:56px}}
@media (prefers-reduced-motion:reduce){
  .pl-etoile{animation:none;opacity:.5}
  .pl *,.pl *::before,.pl *::after{transition-duration:.01ms !important}
}
`;
/* Textes du guide vocal : [phrase courte affichée, message lu].
   Le wolof est un BROUILLON à faire relire par une personne qui parle wolof. */
const GUIDES = {
  accueil: {
    fr: ["Choisissez votre langue : wolof ou français.", "Bienvenue sur Naatal Oignon ! Pour continuer en wolof, touchez le bouton vert. Pour continuer en français, touchez le bouton violet."],
    wo: ["Tànnal sa làkk : wolof wala farañse.", "Dalal ak jàmm ci Naatal Oignon ! Ngir wéy ci wolof, bësal buton bu wert bi. Ngir wéy ci farañse, bësal buton bu wiyolet bi."]
  },
  profils: {
    fr: ["Touchez votre métier.", "Qui êtes-vous ? Touchez votre métier pour continuer. Producteur, gérant de magasin, grossiste ou vérificateur."],
    wo: ["Bësal sa liggéey.", "Yaay kan ? Bësal sa liggéey ngir wéy : baykat, boroom màggasin, jaaykat bu mag wala saytukat."]
  },
  connexion: {
    fr: ["Entrez votre téléphone ou votre e-mail, et votre mot de passe.", "Pour accéder à votre espace, entrez votre numéro de téléphone ou votre adresse e-mail et votre mot de passe. Si vous n’avez pas encore de compte, touchez « Créer un compte »."],
    wo: ["Bindal sa telefon wala sa email, ak sa baat-jàll.", "Ngir dugg ci sa barab, bindal sa nimero telefon wala sa email ak sa baat-jàll. Su fekkee amuloo kont, bësal « Ubbi kont »."]
  },
  inscription: {
    fr: ["Choisissez le téléphone ou l’e-mail, puis suivez les étapes.", "Pour créer votre compte, choisissez votre numéro de téléphone ou votre adresse e-mail. Ensuite, renseignez vos informations et suivez les étapes indiquées."],
    wo: ["Tànnal telefon wala email, te topp yoon wi.", "Ngir ubbi sa kont, tànnal sa nimero telefon wala sa email. Su ko defee, bindal say leeral te topp yoon wi."]
  },
  espace: {
    fr: ["Vendez vos oignons, trouvez un magasin ou suivez vos demandes.", "Bienvenue dans votre espace producteur. Pour vendre vos oignons, touchez « Publier un lot ». Pour trouver un magasin, touchez « Trouver un stockage ». Pour suivre vos demandes, touchez « Mes demandes »."],
    wo: ["Jaayal say soble, wutal màggasin wala topp say laaj.", "Dalal ak jàmm ci sa barabu baykat. Ngir jaay say soble, bësal « Jaay sama soble ». Ngir wut màggasin, bësal « Wut fu ma denc ». Ngir topp say laaj, bësal « Samay laaj »."]
  },
  publier: {
    fr: ["Photo, nombre de sacs, prix, localité, puis « Publier mon lot ».", "Vous souhaitez vendre vos oignons. Prenez une photo de votre récolte, indiquez le nombre de sacs, votre prix et votre localité. Ensuite, touchez « Publier mon lot »."],
    wo: ["Nataal, ñaata saaku, njëg, dëkk, ba noppi « Jaay sama soble ».", "Danga bëgg jaay say soble. Jëlal nataal, bindal ñaata saaku nga am, sa njëg ak sa dëkk. Su ko defee, bësal « Jaay sama soble »."]
  },
  lot: {
    fr: ["Voici votre lot et son statut.", "Votre lot a été publié. Il doit être vérifié avant la vente. Vous pouvez suivre son statut depuis votre espace."],
    wo: ["Lii mooy sa soble ak fi mu tollu.", "Sa soble dugg na. Dañu ko wara saytu bala ñu koy jaay. Mën nga topp fi mu tollu ci sa barab."]
  },
  magasins: {
    fr: ["Choisissez un magasin, puis « Demander un stockage ».", "Voici les magasins de stockage disponibles. Regardez leur localisation, leur capacité et leur prix. Choisissez le magasin qui vous convient et touchez « Demander un stockage »."],
    wo: ["Tànnal màggasin, ba noppi « Laaj barab ».", "Lii mooy màggasin yi. Xoolal fu ñu nekk, ñaata saaku lañu mëna denc ak seen njëg. Tànnal bi la neex te bësal « Laaj barab »."]
  },
  stockage: {
    fr: ["Nombre de sacs, date de dépôt, puis « Envoyer ma demande ».", "Indiquez combien de sacs vous souhaitez stocker et choisissez la date de dépôt. Vérifiez les informations, puis envoyez votre demande."],
    wo: ["Ñaata saaku, ban bés, ba noppi « Yónnee sama laaj ».", "Waxal ñaata saaku nga bëgg denc te tànnal bés bi. Xoolal ndax lépp baax na, ba noppi yónnee sa laaj."]
  },
  operations: {
    fr: ["Touchez une opération pour voir où elle en est.", "Ici, vous pouvez suivre vos ventes et vos demandes de stockage. Touchez une opération pour connaître son état d’avancement."],
    wo: ["Bësal benn ngir gis fi mu tollu.", "Fii mën nga fi topp say njaay ak say laaj. Bësal benn ngir gis fi mu tollu."]
  },
  demande: {
    fr: ["Voici le suivi de votre demande.", "Voici le suivi de votre demande de stockage. Les étapes terminées sont en vert."],
    wo: ["Lii mooy fi sa laaj tollu.", "Lii mooy fi sa laaj tollu. Li ñu sotal, wert la."]
  },
  profil: {
    fr: ["Consultez ou modifiez vos informations.", "Voici votre profil. Vous pouvez consulter ou modifier vos informations personnelles et gérer votre compte."],
    wo: ["Xoolal wala soppil say leeral.", "Lii mooy sa profil. Mën nga xool wala soppi say leeral."]
  },
  bienvenue: {
    fr: ["Touchez « Mon espace » pour gérer votre magasin.", "Bienvenue sur Naatal Oignon ! Votre espace vous permet de gérer votre magasin, vos capacités de stockage et les demandes des producteurs."],
    wo: ["Bësal « Sama barab » ngir saytu sa màggasin.", "Dalal ak jàmm ci Naatal Oignon ! Sa barab day tax nga saytu sa màggasin, barab yi des ak laaji baykat yi."]
  },
  connexionmag: {
    fr: ["Entrez vos identifiants, puis « Se connecter ».", "Pour accéder à votre espace magasin, entrez votre numéro de téléphone ou votre adresse e-mail et votre mot de passe. Ensuite, touchez « Se connecter »."],
    wo: ["Bindal sa telefon ak sa baat-jàll, ba noppi « Dugg ».", "Ngir dugg ci sa barabu màggasin, bindal sa nimero telefon wala sa email ak sa baat-jàll. Su ko defee, bësal « Dugg »."]
  },
  inscriptionmag: {
    fr: ["Vos informations, puis celles de votre magasin.", "Nous allons créer votre compte magasin. Renseignez vos informations et celles de votre magasin, puis touchez « Créer mon compte »."],
    wo: ["Say leeral, ba noppi leerali sa màggasin.", "Danuy ubbi sa kontu màggasin. Bindal say leeral ak leerali sa màggasin, ba noppi bësal « Ubbi sama kont »."]
  },
  tableau: {
    fr: ["Gérez vos stocks et répondez aux demandes.", "Bienvenue dans votre tableau de bord. Vous pouvez gérer vos stocks, consulter les demandes des producteurs, suivre vos transactions ou modifier les informations de votre magasin."],
    wo: ["Saytul sa màggasin te tontu laaj yi.", "Dalal ak jàmm ci sa barab. Mën nga saytu li ci sa màggasin, xool laaji baykat yi, topp liggéey bi wala soppi leerali sa màggasin."]
  },
  stocks: {
    fr: ["Mettez à jour vos places, puis « Enregistrer ».", "Ici, vous pouvez consulter et mettre à jour la capacité de votre magasin. Indiquez le nombre de places disponibles et vérifiez les informations avant d’enregistrer."],
    wo: ["Soppil barab yi des, ba noppi « Dugal ».", "Fii mën nga fi xool te soppi li sa màggasin mëna denc. Bindal ñaata barab a des, xoolal bu baax bala ngay dugal."]
  },
  demandes: {
    fr: ["Vérifiez vos places, puis acceptez ou refusez.", "Vous avez reçu des demandes de stockage. Consultez le nombre de sacs demandé et vérifiez vos places disponibles. Vous pouvez accepter ou refuser chaque demande."],
    wo: ["Xoolal barab yi des, ba noppi nangu wala bañ.", "Am nga laaji denc. Xoolal ñaata saaku lañu laaj ak ñaata barab a des. Mën nga nangu wala bañ."]
  },
  depot: {
    fr: ["Comptez les sacs reçus, puis « Confirmer le dépôt ».", "Vérifiez le nombre de sacs reçus. Si tout est correct, touchez « Confirmer le dépôt ». Le stock de votre magasin sera automatiquement mis à jour."],
    wo: ["Waññil saaku yi, ba noppi « Dëggal denc bi ».", "Waññil saaku yi nga jot. Su lépp baaxee, bësal « Dëggal denc bi ». Li ci sa màggasin dina soppeeku boppam."]
  },
  retrait: {
    fr: ["Comptez les sacs repris, puis « Confirmer le retrait ».", "Indiquez le nombre de sacs que le producteur reprend. Si tout est correct, touchez « Confirmer le retrait ». Vos places disponibles seront mises à jour."],
    wo: ["Waññil saaku yiy génn, ba noppi « Dëggal génne bi ».", "Bindal ñaata saaku la baykat bi di jëlaat. Su lépp baaxee, bësal « Dëggal génne bi »."]
  },
  transactions: {
    fr: ["Touchez une opération pour voir ses détails.", "Ici, vous pouvez consulter toutes les opérations de votre magasin, les dépôts et les retraits. Touchez une opération pour voir ses détails."],
    wo: ["Bësal benn ngir gis leeralam.", "Fii mën nga fi gis lépp lu dugg ak lu génn ci sa màggasin. Bësal benn ngir gis leeralam."]
  },
  monmagasin: {
    fr: ["Consultez ou modifiez votre magasin.", "Voici les informations de votre magasin. Vous pouvez les consulter et les modifier à tout moment."],
    wo: ["Xoolal wala soppil sa màggasin.", "Lii mooy leerali sa màggasin. Mën nga ko xool wala soppi saa yu la neexee."]
  },
  reussi: {
    fr: ["C’est fait. Touchez un bouton pour continuer.", "Opération réussie ! Merci d’utiliser Naatal Oignon."],
    wo: ["Sotti na. Bësal buton ngir wéy.", "Baax na, sotti na ! Jërëjëf ci jëfandikoo Naatal Oignon."]
  },
  visites: {
    fr: ["Touchez un lot pour le vérifier.", "Voici les lots à vérifier. Touchez un lot pour commencer le contrôle sur place."],
    wo: ["Bësal soble si ngir saytu ko.", "Lii mooy soble yi ñu wara saytu. Bësal benn ngir tàmbali."]
  },
  controle: {
    fr: ["Répondez à chaque critère, puis prenez une photo.", "Vérifiez les huit critères un par un. Ajoutez une photo du lot, puis donnez votre décision."],
    wo: ["Tontul lu nekk, ba noppi jëlal nataal.", "Saytul juróom-ñetti mbir yi, benn-benn. Jëlal nataalu soble si, ba noppi joxe sa ndogal."]
  },
  verifies: {
    fr: ["Touchez un lot vérifié pour le réserver.", "Voici les lots vérifiés sur place. Touchez un lot pour voir ses détails et le réserver."],
    wo: ["Bësal soble su ñu saytu ngir jël ko.", "Lii mooy soble yi ñu saytu ba noppi. Bësal benn ngir gis leeralam te jël ko."]
  },
  paiement: {
    fr: ["Choisissez votre service et vérifiez le montant.", "Vous allez payer par mobile money. Vérifiez le montant, choisissez votre service, puis validez sur votre téléphone. Ne donnez jamais votre code secret."],
    wo: ["Tànnal fi ngay faye te xool xaalis bi.", "Dangay fay ci sa telefon. Xoolal bu baax ñaata nga wara fay, tànnal fi ngay faye, ba noppi dëggal ko ci sa telefon. Bul jox kenn sa kod."]
  },
  marche: {
    fr: ["Achetez vos semences et votre matériel.", "Bienvenue au marché. Vous pouvez acheter des semences, des sacs et du matériel. Touchez un article, choisissez la quantité, puis payez avec votre téléphone."],
    wo: ["Jëndal say jiwu ak say jumtukaay.", "Dalal ak jàmm ci marse bi. Mën nga fi jënd jiwu, saaku ak jumtukaay. Bësal li la neex, tànnal ñaata nga bëgg, ba noppi fay ci sa telefon."]
  },
  projets: {
    fr: ["Touchez un projet pour le soutenir.", "Voici les projets des producteurs. Touchez un projet pour le découvrir, puis choisissez combien vous voulez donner."],
    wo: ["Bësal benn naal ngir jàppale ko.", "Lii mooy naali baykat yi. Bësal benn ngir xam ko, ba noppi tànnal ñaata nga bëgga joxe."]
  },
  projet: {
    fr: ["Regardez le projet et son objectif.", "Voici le projet, l’argent déjà réuni et le montant qui manque. Le producteur reçoit l’argent quand l’objectif est atteint."],
    wo: ["Xoolal naal bi ak xaalis bi mu soxla.", "Lii mooy naal bi, xaalis bi ñu dajale ak li ci des. Su xaalis bi matee, baykat bi dina ko jot."]
  },
  nouveauprojet: {
    fr: ["Présentez votre projet.", "Vous pouvez demander de l’aide pour votre projet. Expliquez votre besoin et indiquez le montant. Un vérificateur le contrôle avant la publication."],
    wo: ["Waxal sa naal.", "Mën nga ñaan ndimbal ngir sa naal. Leeralal li nga soxla te bind ñaata xaalis la. Saytukat bi dina ko xool bala ñu koy siiwal."]
  }
};

/* Interface en wolof : brouillon à relire. Un texte absent de la liste reste en français. */
const WO = {
  "Bienvenue sur Naatal Oignon !": "Dalal ak jàmm ci Naatal Oignon !",
  "Qui êtes-vous ?": "Yaay kan ?", "Producteur": "Baykat", "Gérant de magasin": "Boroom màggasin", "Grossiste": "Jaaykat bu mag", "Vérificateur": "Saytukat",
  "Je cultive et je vends des oignons": "Damay bay soble te di ko jaay", "Je loue des places de stockage": "Damay denc soble", "J’achète des lots vérifiés": "Damay jënd soble su ñu saytu", "Je contrôle les lots sur place": "Damay saytu soble yi",
  "Connexion": "Dugg", "Se connecter": "Dugg", "Créer un compte": "Ubbi kont", "Créer mon compte": "Ubbi sama kont", "Mot de passe": "Baat-jàll", "Mot de passe oublié ?": "Fàtte nga sa baat-jàll ?", "Téléphone ou e-mail": "Telefon wala email", "Téléphone": "Telefon", "E-mail": "Email",
  "Retour": "Dellu", "Continuer": "Wéy", "Accueil": "Kër gi", "Bonjour": "Na nga def", "Mon espace": "Sama barab", "Assistance": "Ndimbal",
  "Publier un lot": "Jaay sama soble", "Publier mon lot": "Jaay sama soble", "Trouver un stockage": "Wut fu ma denc", "Mes demandes": "Samay laaj", "Mon profil": "Sama profil", "Demandes": "Laaj yi", "Stockage": "Denc", "Profil": "Profil", "Ventes": "Njaay",
  "Prendre une photo": "Jël nataal", "Changer la photo": "Soppi nataal bi", "Quantité (sacs)": "Ñaata saaku", "Prix par sac (FCFA)": "Njëgu saaku bi (FCFA)", "Localisation": "Dëkk bi", "Disponible à partir du": "Bés bi mu pare", "Date du dépôt": "Bésu denc bi",
  "En attente de vérification": "Mi ngi xaar saytu", "Vérifié": "Saytu nañu ko", "Vérification refusée": "Nanguwuñu ko", "Réservé": "Am na ku ko jël", "Vendu": "Jaay nañu ko",
  "Magasins de stockage": "Màggasin yi", "Demander un stockage": "Laaj barab", "Envoyer ma demande": "Yónnee sama laaj", "Capacité totale": "Li mu mëna denc", "Places disponibles": "Barab yi des", "Prix par sac": "Njëgu saaku bi", "Complet": "Fees na",
  "Demande envoyée": "Yónnee nañu ko", "Demande acceptée": "Nangu nañu ko", "Dépôt confirmé": "Denc nañu ko", "Demande refusée": "Bañ nañu ko", "Retiré": "Génne nañu ko",
  "Se déconnecter": "Génn", "Modifier": "Soppi", "Enregistrer": "Dugal", "Gérer les stocks": "Saytu màggasin bi", "Traiter les demandes": "Tontu laaj yi", "Suivre les transactions": "Topp liggéey bi", "Mon magasin": "Sama màggasin", "Magasin": "Màggasin", "Stock": "Stock",
  "Sacs stockés": "Saaku yi fi nekk", "Demandes en attente": "Laaj yiy xaar", "Accepter": "Nangu", "Refuser": "Bañ", "Confirmer le dépôt": "Dëggal denc bi", "Confirmer le retrait": "Dëggal génne bi", "Dépôts": "Yi dugg", "Retraits": "Yi génn",
  "Opération réussie !": "Baax na, sotti na !", "Retour à l’accueil": "Dellu ci kër gi", "Merci d’utiliser Naatal Oignon.": "Jërëjëf ci jëfandikoo Naatal Oignon.", "Lots à vérifier": "Soble yi ñu wara saytu", "Lots vérifiés": "Soble yi ñu saytu", "Réserver le lot": "Jël soble si", "Marché": "Marse", "Oignons vérifiés": "Soble yi ñu saytu", "Semences et matériel": "Jiwu ak jumtukaay", "Chercher": "Wut", "Mes commandes": "Samay komànd", "Commander": "Jënd", "Quantité": "Ñaata", "Contributeur": "Jàppalekat", "Je soutiens un projet agricole": "Damay jàppale naalu mbay", "Projets": "Naal yi", "Projets à soutenir": "Naal yi ngay jàppale", "Mes soutiens": "Samay ndimbal", "Financer mon projet": "Ndimbal ngir sama naal", "Proposer un projet": "Waxal sa naal", "Envoyer mon projet": "Yónnee sama naal", "Soutenir ce projet": "Jàppale naal bii", "Soutenir": "Jàppale", "Voir le projet": "Xool naal bi", "Recevoir l’argent": "Jot xaalis bi", "Projet ouvert": "Naal bu ubbeeku", "Objectif atteint": "Xaalis bi mat na", "Argent versé": "Jox nañu xaalis bi", "Titre du projet": "Turu naal bi", "À quoi servira l’argent ?": "Lan ngay def ak xaalis bi ?", "Montant recherché (FCFA)": "Xaalis bi nga soxla (FCFA)", "Projets à vérifier": "Naal yi ñu wara saytu",
  "Payer par mobile money": "Fay ci telefon", "Payer le stockage": "Fay denc bi", "Payer la commission": "Fay komisioŋ bi", "Payer": "Fay", "Payé": "Fay nañu ko", "Reçu": "Resi", "Montant": "Xaalis bi", "Payé à": "Ki ñuy fay", "Choisissez votre service": "Tànnal fi ngay faye", "Numéro du compte": "Nimero kont bi", "Validez sur votre téléphone": "Dëggal ko ci sa telefon", "Mes paiements": "Samay fay", "Voir le reçu": "Xool resi bi", "Réessayer": "Jéemaat", "Annuler": "Bàyyi ko"
};

/* Enregistrements de la voix wolof, gardés dans ce navigateur (voir la page « voix »). */
const VOIX = {
  open: () => new Promise((ok, ko) => { const r = indexedDB.open("naatal-voix", 1); r.onupgradeneeded = () => r.result.createObjectStore("sons"); r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); }),
  async run(mode, fn) { const db = await this.open(); return new Promise((ok, ko) => { const q = fn(db.transaction("sons", mode).objectStore("sons")); q.onsuccess = () => ok(q.result); q.onerror = () => ko(q.error); }); },
  /* un enregistrement sans voix (micro coupé, bouton relâché trop vite) ne doit pas remplacer la voix de synthèse */
  async vide(b) {
    let c; try {
      c = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 16000, 16000);
      const s = (await c.decodeAudioData(await b.arrayBuffer())).getChannelData(0); let fort = 0;
      for (let i = 0; i + 320 <= s.length; i += 320) { let e = 0; for (let j = i; j < i + 320; j++) e += s[j] * s[j]; if (Math.sqrt(e / 320) > 0.0056) fort++; }
      return fort < 20;
    } catch { return false; }
  },
  get(id) { return this.run("readonly", s => s.get(id)); }, put(id, b) { return this.run("readwrite", s => s.put(b, id)); }, del(id) { return this.run("readwrite", s => s.delete(id)); }, keys() { return this.run("readonly", s => s.getAllKeys()); }
};

/* Voix wolof de synthèse : modèle gratuit « Wolof Pocket TTS » d'Abdou Aziz Sall (CC BY-SA 4.0), par sa démo publique.
   Seul le texte du guide est envoyé. Chaque voix est créée une fois, puis gardée dans le navigateur. */
const IA = {
  base: "https://abdazizsall-wolof-pocket-tts-demo.hf.space/gradio_api", voix: "Voice 1 (galsenai, female)", encours: {},
  texte: id => GUIDES[id].wo[1].replace(/Oignon/g, "Oñoŋ").replace(/e-?mail/gi, "imeel").replace(/[«»]/g, "").replace(/\s+/g, " ").replace(/ ([.,:!?])/g, "$1").trim(),
  empreinte(id) { let h = 0; for (const c of this.voix + this.texte(id)) h = (h * 31 + c.codePointAt(0)) | 0; return h >>> 0; },
  cle(id) { return "ia:" + id + ":" + this.empreinte(id); },
  /* voix déjà rangées dans le dépôt (dossier audio/wo) : chargées d'avance, elles partent tout de suite */
  dossier: "audio/wo/", memoire: {},
  nom(id) { const n = id + "." + this.empreinte(id) + ".mp3"; return (globalThis.AUDIO_WO || []).includes(n) ? n : null; },
  charge(id) { const n = this.nom(id); if (!n) return Promise.resolve(null); return this.memoire[id] ||= fetch(this.dossier + n).then(r => { if (!r.ok) throw new Error("son " + r.status); return r.blob(); }).catch(() => { delete this.memoire[id]; return null; }); },
  async prete(id) { const f = await this.charge(id); if (f) return f; try { return await VOIX.get(this.cle(id)); } catch { return null; } },
  async creer(id) {
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 60000), o = { signal: stop.signal };
    try {
      const r = await fetch(this.base + "/call/v2/synthesize", { ...o, method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: this.texte(id), voice: this.voix }) });
      if (!r.ok) throw new Error("service " + r.status);
      const { event_id } = await r.json();
      const flux = await (await fetch(this.base + "/call/synthesize/" + event_id, o)).text();
      const m = flux.match(/event: complete\s+data: (.+)/);
      if (!m) throw new Error("voix non créée");
      const f = JSON.parse(m[1])[0], s = await fetch(this.base + "/file=" + f.path, o);
      if (!s.ok) throw new Error("son " + s.status);
      const b = await s.blob();
      const son = new Blob([b], { type: /audio/.test(b.type) ? b.type : "audio/wav" });
      try { await VOIX.put(this.cle(id), son); } catch {}
      return son;
    } finally { clearTimeout(t); }
  },
  async son(id) { return await this.prete(id) || await (this.encours[id] ||= this.creer(id).finally(() => delete this.encours[id])); }
};

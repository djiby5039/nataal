/* Paiement mobile money SIMULÉ : aucun opérateur n'est contacté, aucun code secret n'est demandé.
   Trois paiements : lot (grossiste vers producteur), stockage (producteur vers magasin), commission (magasin vers Naatal Oignon). */
Object.assign(IC, { tel2: 'M7 2H17V22H7ZM11 18.500H13', recu: 'M5 3H19V21L16.500 19L14 21L12 19L10 21L7.500 19L5 21ZM8 8H16M8 12H16' });
const OPS = [['wave', 'Wave', '#0b6fa8'], ['om', 'Orange Money', '#a84300'], ['yas', 'Yas (Free Money)', '#8a1538']], opn = k => OPS.find(o => o[0] === k)?.[1] || k;
const paie = id => S.pays.find(p => p.id === +id), n4 = p => 'PAY-' + String(p.id).padStart(4, '0');
const payeDe = (t, ref) => S.pays.find(p => p.t === t && p.ref === ref);
const du = m => comm(m) - S.pays.filter(p => p.t === 'com' && p.ref === m.id).reduce((t, p) => t + p.mt, 0);
const FACT = {}, SUITE = {};
/* ce qu'il y a à payer, ou null si rien n'est dû */
const facture = (t, id) => {
  id = +id; if (FACT[t]) return FACT[t](id);
  if (t === 'lot') { const l = lot(id); return l && l.st === 'reserve' && l.buyer === ACH ? { t, id, mt: l.sacs * (l.prix + FEE), par: ACH, a: l.prod, tel: '77 000 00 20', ob: 'Achat du lot ' + n3('LOT', l.id), li: [[sx(l.sacs) + ' à ' + fc(l.prix), fc(l.sacs * l.prix)], ['Certification', fc(l.sacs * FEE)]], ret: 'lot-' + id } : null; }
  if (t === 'stock') { const d = dem(id); if (!d || d.st !== 'depose' && d.st !== 'retire' || payeDe('stock', id)) return null; const x = S.tx.find(x => x.dem === id && x.t === 'depot'), m = mag(d.mag), mt = x ? x.mt : d.recu * m.prix; return { t, id, mt, par: d.prod, a: m.nom, tel: S.prof.tel || '77 000 00 01', ob: 'Stockage ' + n3('STK', id), li: [[sx(d.recu) + ' en magasin', fc(mt)]], ret: 'demande-' + id }; }
  const m = mag(id), mt = m ? du(m) : 0; return mt > 0 ? { t, id, mt, par: m.nom, a: 'Naatal Oignon', tel: m.tel, ob: 'Commission de stockage', li: [[nf(mt / COM) + ' sacs à ' + fc(COM), fc(mt)]], ret: 'tableau' } : null;
};
const ecranPaie = t => id => {
  const f = facture(t, id); if (!f) return V.rien();
  const d = D('pm'); if (d.c !== t + id) S.dr.pm = { c: t + id, et: 1, op: 'wave', tel: f.tel }; const p = D('pm'), o = OPS.find(o => o[0] === p.op);
  const somme = `<dl>${f.li.map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}<div><dt>${T('Payé à')}</dt><dd>${esc(f.a)}</dd></div><div class="tot"><dt>${T('Montant')}</dt><dd>${fc(f.mt)}</dd></div></dl>`, simu = `<p class="simu">${T('Paiement simulé : aucun argent ne bouge.')}</p>`;
  if (p.et === 1) return `<div class="form">${ret(f.ret)}<h1>${T('Payer par mobile money')}</h1>${simu}${somme}<div><span class="lab">${T('Choisissez votre service')}</span><div class="ops" role="group">${OPS.map(o => `<button id="op-${o[0]}" data-a="op" data-v="${o[0]}" aria-pressed="${o[0] === p.op}"><i style="background:${o[2]}">${ic('tel2')}</i>${o[1]}</button>`).join('')}</div></div>${ch('pm.tel', 'Numéro du compte', 'tel', 'inputmode="tel" autocomplete="off"')}${err}<button class="b m" id="b-payer" data-a="payer" data-t="${t}" data-id="${id}" ${S.on ? '' : 'disabled'}>${T('Payer')} ${fc(f.mt)}</button>${S.on ? '' : '<p class="err">Le paiement demande une connexion.</p>'}</div>`;
  if (p.et === 2) return `<div class="form"><h1>${T('Validez sur votre téléphone')}</h1>${simu}<div class="appareil" style="--op:${o[2]}"><b>${o[1]}</b><p>${esc(p.tel)}</p><p>${esc(f.a)} demande un paiement de</p><strong>${fc(f.mt)}</strong><p>${f.ob}</p></div><p class="mute">Dans la vraie application, vous taperiez votre code secret chez ${o[1]}, jamais dans Naatal Oignon.</p><button class="b" id="b-valider" data-a="valider" data-t="${t}" data-id="${id}">${ic('check')}${T('Simuler la validation')}</button><button class="b lm" id="b-echec" data-a="echec">${T('Simuler un refus')}</button><button class="lien" data-a="pretour">${T('Annuler')}</button></div>`;
  return `<div class="form gagne"><span class="rd" style="background:var(--m)">${ic('x')}</span><h1>${T('Paiement refusé')}</h1>${simu}<p>Le solde est insuffisant ou la demande a été annulée. Rien n’a été prélevé.</p><button class="b" data-a="pretour" id="b-pretour">${T('Réessayer')}</button>${ln(f.ret, 'Retour', 'l')}</div>`;
};
Object.assign(V, {
  payerlot: ecranPaie('lot'), payerstock: ecranPaie('stock'), payercom: ecranPaie('com'),
  recu: id => { const p = paie(id); if (!p) return V.rien(); const bk = p.t === 'lot' ? 'lot-' + p.ref : p.t === 'stock' ? 'demande-' + p.ref : p.t === 'don' || p.t === 'projet' ? 'projet-' + p.ref : 'paiements'; return `<div class="form">${ret(bk)}<div class="boite recu"><div class="titre"><h1 style="flex:1">${T('Reçu')}</h1><span class="st ok">${ic('check')}${T('Payé')}</span></div><p class="simu">${T('Paiement simulé : aucun argent ne bouge.')}</p><strong>${fc(p.mt)}</strong><dl><div><dt>Référence</dt><dd>${n4(p)}</dd></div><div><dt>Objet</dt><dd>${esc(p.ob)}</dd></div><div><dt>Payé par</dt><dd>${esc(p.par)}</dd></div><div><dt>${T('Payé à')}</dt><dd>${esc(p.a)}</dd></div><div><dt>Service</dt><dd>${opn(p.op)}</dd></div><div><dt>Numéro</dt><dd>${esc(p.tel)}</dd></div><div><dt>Date</dt><dd>${quand(p.d)}</dd></div></dl></div>${ln('paiements', 'Tous mes paiements', 'l', 'recu')}</div>`; },
  paiements: () => { const r = S.role, moiN = nomMoi(), l = S.pays.filter(p => p.par === moiN || p.a === moiN); return `${ret(START[r] || 'accueil')}<h1>${T('Mes paiements')}</h1>${l.length ? `<div class="grille">${l.map(p => { const e = p.a === moiN; return `<a class="boite" href="#recu-${p.id}" style="color:inherit;text-decoration:none"><div class="titre"><h2 style="flex:1">${e ? '+' : '−'} ${fc(p.mt)}</h2><span class="st ${e ? 'ok' : ''}">${T(e ? 'Reçu' : 'Payé')}</span></div><p>${esc(p.ob)}</p><p>${e ? 'De ' + esc(p.par) : 'À ' + esc(p.a)}</p><small>${opn(p.op)}, ${quand(p.d)}</small></a>`; }).join('')}</div>` : vide('Aucun paiement pour le moment.')}`; }
});
const lienRecu = (t, ref) => { const p = payeDe(t, ref); return p ? `<div class="boite vp"><p><b>${t === 'stock' ? 'Stockage payé' : 'Lot payé'} : ${fc(p.mt)}</b> par ${opn(p.op)}.</p>${ln('recu-' + p.id, 'Voir le reçu', 'l', 'recu')}</div>` : ''; };
const PAY = {
  op(b) { D('pm').op = b.v; draw(); }, pretour() { D('pm').et = 1; draw(); }, echec() { D('pm').et = 3; draw(); },
  payer() { if (!S.on) return; const n = (D('pm').tel || '').replace(/\D/g, '').replace(/^221/, ''); if (!/^7\d{8}$/.test(n)) return dit('Entrez un numéro mobile à 9 chiffres, qui commence par 7.'); D('pm').et = 2; draw(); scrollTo(0, 0); },
  valider(b) {
    const f = facture(b.t, b.id), p = D('pm'); if (!f || !S.on) return draw();
    const r = { id: S.np++, t: f.t, ref: f.id, par: f.par, a: f.a, mt: f.mt, ob: f.ob, op: p.op, tel: p.tel, d: Date.now() }; S.pays.unshift(r); delete S.dr.pm;
    if (f.t === 'lot') { const l = lot(f.id); change(l, { st: 'vendu', pay: opn(r.op), h: [...l.h, ['vendu', r.d]] }); }
    if (SUITE[f.t]) { const [b2, s2] = SUITE[f.t](f, r); return fait(`${fc(r.mt)} payés à ${esc(r.a)} par ${opn(r.op)}. Paiement simulé.`, 'recu-' + r.id, b2, s2); }
    fait(`${fc(r.mt)} payés à ${esc(r.a)} par ${opn(r.op)}. Paiement simulé.`, 'recu-' + r.id, f.t === 'lot' ? 'Noter le vérificateur' : f.t === 'stock' ? 'Suite de la démo : voir côté magasin' : '', f.t === 'lot' ? ['lot-' + f.id, 'achat'] : ['paiements', 'gerant', f.t === 'stock' ? dem(f.id).mag : f.id]);
  }
};

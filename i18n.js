/* ReBoot – többnyelvűség. Az alapnyelv a magyar: a szövegeket a magyar eredeti alapján cseréli ki, ezért a HTML-t nem kell átírni.
   Új szöveg fordításához a T táblába kell felvenni a magyar szöveget és a 6 fordítást (en, de, es, fr, it, el). */
(function () {
  'use strict';
  var LANGS = ["hu", "en", "de", "es", "fr", "it", "el"], NAMES = {"hu": "Magyar", "en": "English", "de": "Deutsch", "es": "Español", "fr": "Français", "it": "Italiano", "el": "Ελληνικά"}, T = {"Ugrás a tartalomhoz": ["Skip to content", "Zum Inhalt springen", "Saltar al contenido", "Aller au contenu", "Vai al contenuto", "Μετάβαση στο περιεχόμενο"], "Főmenü": ["Main menu", "Hauptmenü", "Menú principal", "Menu principal", "Menu principale", "Κύριο μενού"], "Nyelv választása": ["Choose language", "Sprache wählen", "Elegir idioma", "Choisir la langue", "Scegli la lingua", "Επιλογή γλώσσας"], "Szerviz": ["Repairs", "Reparatur", "Reparaciones", "Réparation", "Riparazioni", "Επισκευές"], "Bolt": ["Shop", "Shop", "Tienda", "Boutique", "Negozio", "Κατάστημα"], "Alkatrészek": ["Parts", "Teile", "Piezas", "Pièces", "Ricambi", "Ανταλλακτικά"], "Felvásárlás": ["We buy", "Ankauf", "Compramos", "Rachat", "Ritiro usato", "Αγοράζουμε"], "Kapcsolat": ["Contact", "Kontakt", "Contacto", "Contact", "Contatti", "Επικοινωνία"], "Folyamat": ["Process", "Ablauf", "Proceso", "Processus", "Processo", "Διαδικασία"], "Gyakori kérdések": ["FAQ", "Häufige Fragen", "Preguntas frecuentes", "Questions fréquentes", "Domande frequenti", "Συχνές ερωτήσεις"], "Világos és sötét téma váltása": ["Switch light/dark theme", "Helles/dunkles Design wechseln", "Cambiar tema claro/oscuro", "Basculer thème clair/sombre", "Cambia tema chiaro/scuro", "Εναλλαγή φωτεινού/σκοτεινού θέματος"], "Kosár megnyitása": ["Open cart", "Warenkorb öffnen", "Abrir carrito", "Ouvrir le panier", "Apri il carrello", "Άνοιγμα καλαθιού"], "Kosár bezárása": ["Close cart", "Warenkorb schließen", "Cerrar carrito", "Fermer le panier", "Chiudi il carrello", "Κλείσιμο καλαθιού"], "Kosár": ["Cart", "Warenkorb", "Carrito", "Panier", "Carrello", "Καλάθι"], "Összesen": ["Total", "Gesamt", "Total", "Total", "Totale", "Σύνολο"], "Törlés": ["Delete", "Löschen", "Eliminar", "Supprimer", "Elimina", "Διαγραφή"], "Keresés": ["Search", "Suche", "Buscar", "Recherche", "Cerca", "Αναζήτηση"], "Rendezés": ["Sort by", "Sortieren", "Ordenar", "Trier", "Ordina", "Ταξινόμηση"], "Ajánlott sorrend": ["Recommended", "Empfohlen", "Recomendado", "Recommandé", "Consigliato", "Προτεινόμενη σειρά"], "Ár: növekvő": ["Price: low to high", "Preis: aufsteigend", "Precio: de menor a mayor", "Prix : croissant", "Prezzo: crescente", "Τιμή: αύξουσα"], "Ár: csökkenő": ["Price: high to low", "Preis: absteigend", "Precio: de mayor a menor", "Prix : décroissant", "Prezzo: decrescente", "Τιμή: φθίνουσα"], "Kor: legújabb elöl": ["Age: newest first", "Alter: neueste zuerst", "Antigüedad: más nuevo primero", "Âge : plus récent d'abord", "Età: più recente prima", "Ηλικία: νεότερα πρώτα"], "Kor: legrégebbi elöl": ["Age: oldest first", "Alter: älteste zuerst", "Antigüedad: más antiguo primero", "Âge : plus ancien d'abord", "Età: più vecchio prima", "Ηλικία: παλαιότερα πρώτα"], "Kategória": ["Category", "Kategorie", "Categoría", "Catégorie", "Categoria", "Κατηγορία"], "Típus szerint": ["By type", "Nach Typ", "Por tipo", "Par type", "Per tipo", "Ανά τύπο"], "Minden": ["All", "Alle", "Todo", "Tout", "Tutto", "Όλα"], "Számítógépek": ["Computers", "Computer", "Ordenadores", "Ordinateurs", "Computer", "Υπολογιστές"], "Retro és játék": ["Retro & gaming", "Retro & Gaming", "Retro y juegos", "Rétro et jeux", "Retro e giochi", "Ρετρό και παιχνίδια"], "Perifériák": ["Peripherals", "Peripheriegeräte", "Periféricos", "Périphériques", "Periferiche", "Περιφερειακά"], "Processzor": ["Processor", "Prozessor", "Procesador", "Processeur", "Processore", "Επεξεργαστής"], "Alaplap": ["Motherboard", "Hauptplatine", "Placa base", "Carte mère", "Scheda madre", "Μητρική"], "Memória": ["Memory", "Arbeitsspeicher", "Memoria", "Mémoire", "Memoria", "Μνήμη"], "Videókártya": ["Graphics card", "Grafikkarte", "Tarjeta gráfica", "Carte graphique", "Scheda video", "Κάρτα γραφικών"], "Tárhely": ["Storage", "Speicher", "Almacenamiento", "Stockage", "Archiviazione", "Αποθήκευση"], "Tápegység és töltő": ["Power supplies & chargers", "Netzteile & Ladegeräte", "Fuentes y cargadores", "Alimentations et chargeurs", "Alimentatori e caricabatterie", "Τροφοδοτικά και φορτιστές"], "Hűtés": ["Cooling", "Kühlung", "Refrigeración", "Refroidissement", "Raffreddamento", "Ψύξη"], "Laptop-alkatrész": ["Laptop parts", "Laptop-Teile", "Piezas de portátil", "Pièces de portable", "Ricambi per laptop", "Ανταλλακτικά laptop"], "Kábel és csatlakozó": ["Cables & connectors", "Kabel & Anschlüsse", "Cables y conectores", "Câbles et connecteurs", "Cavi e connettori", "Καλώδια και υποδοχές"], "Retro alkatrész": ["Retro parts", "Retro-Teile", "Piezas retro", "Pièces rétro", "Ricambi retro", "Ρετρό ανταλλακτικά"], "Kosárba": ["Add to cart", "In den Warenkorb", "Añadir al carrito", "Ajouter au panier", "Aggiungi al carrello", "Στο καλάθι"], "Még egyet": ["One more", "Noch eins", "Uno más", "Encore un", "Ancora uno", "Ένα ακόμα"], "Utolsó darab": ["Last one", "Letztes Stück", "Última unidad", "Dernier exemplaire", "Ultimo pezzo", "Τελευταίο τεμάχιο"], "A fokozat": ["Grade A", "Zustand A", "Estado A", "État A", "Condizione A", "Βαθμός Α"], "B fokozat": ["Grade B", "Zustand B", "Estado B", "État B", "Condizione B", "Βαθμός Β"], "C fokozat": ["Grade C", "Zustand C", "Estado C", "État C", "Condizione C", "Βαθμός Γ"], "alig látszik rajta használat": ["barely any signs of use", "kaum Gebrauchsspuren", "apenas se nota el uso", "à peine des traces d'usage", "appena segni d'uso", "σχεδόν καθόλου σημάδια χρήσης"], "apró karcok": ["minor scratches", "kleine Kratzer", "pequeños arañazos", "petites rayures", "piccoli graffi", "μικρές γρατσουνιές"], "kopott, de hibátlan": ["worn, but flawless", "abgenutzt, aber fehlerfrei", "desgastado, pero sin fallos", "usé, mais sans défaut", "usurato, ma perfetto", "φθαρμένο αλλά άψογο"], "Alig látszik rajta használat": ["Barely any signs of use", "Kaum Gebrauchsspuren", "Apenas se nota el uso", "À peine des traces d'usage", "Appena segni d'uso", "Σχεδόν καθόλου σημάδια χρήσης"], "Apró karcok, normál használati nyomok": ["Minor scratches, normal signs of use", "Kleine Kratzer, normale Gebrauchsspuren", "Pequeños arañazos, marcas normales de uso", "Petites rayures, traces d'usage normales", "Piccoli graffi, normali segni d'uso", "Μικρές γρατσουνιές, φυσιολογικά σημάδια χρήσης"], "Kopott, de hibátlanul működik": ["Worn, but works flawlessly", "Abgenutzt, funktioniert aber einwandfrei", "Desgastado, pero funciona perfectamente", "Usé, mais fonctionne parfaitement", "Usurato, ma funziona perfettamente", "Φθαρμένο, αλλά λειτουργεί άψογα"], "Részletek megnyitása": ["Open details", "Details öffnen", "Abrir detalles", "Ouvrir les détails", "Apri i dettagli", "Άνοιγμα λεπτομερειών"], "Részletes adatok": ["Specifications", "Technische Daten", "Especificaciones", "Caractéristiques", "Specifiche", "Τεχνικά χαρακτηριστικά"], "Kérdezek róla": ["Ask about it", "Frage dazu", "Preguntar por él", "Poser une question", "Chiedi informazioni", "Ρωτήστε μας"], "Garancia": ["Warranty", "Garantie", "Garantía", "Garantie", "Garanzia", "Εγγύηση"], "Garancia: 6 hónap": ["Warranty: 6 months", "Garantie: 6 Monate", "Garantía: 6 meses", "Garantie : 6 mois", "Garanzia: 6 mesi", "Εγγύηση: 6 μήνες"], "6 hónap": ["6 months", "6 Monate", "6 meses", "6 mois", "6 mesi", "6 μήνες"], "Átment a diagnosztikán": ["Passed diagnostics", "Diagnose bestanden", "Diagnóstico superado", "Diagnostic réussi", "Diagnostica superata", "Πέρασε τη διάγνωση"], "Saját példány, ami a polcon van": ["Our own unit, the one on the shelf", "Unser eigenes Gerät, genau das im Regal", "Nuestra propia unidad, la de la estantería", "Notre propre exemplaire, celui du rayon", "Il nostro esemplare, quello sullo scaffale", "Δικό μας τεμάχιο, αυτό που είναι στο ράφι"], "Évjárat": ["Year", "Baujahr", "Año", "Année", "Anno", "Έτος"], "Állapot": ["Condition", "Zustand", "Estado", "État", "Condizione", "Κατάσταση"], "Kijelző": ["Display", "Display", "Pantalla", "Écran", "Schermo", "Οθόνη"], "Tároló": ["Storage drive", "Laufwerk", "Unidad", "Disque", "Unità", "Μονάδα αποθήκευσης"], "Operációs rendszer": ["Operating system", "Betriebssystem", "Sistema operativo", "Système d'exploitation", "Sistema operativo", "Λειτουργικό σύστημα"], "Grafika": ["Graphics", "Grafik", "Gráficos", "Graphisme", "Grafica", "Γραφικά"], "Jellemzők": ["Features", "Merkmale", "Características", "Caractéristiques", "Caratteristiche", "Χαρακτηριστικά"], "Foglalat": ["Socket", "Sockel", "Zócalo", "Socket", "Socket", "Υποδοχή"], "Magok": ["Cores", "Kerne", "Núcleos", "Cœurs", "Core", "Πυρήνες"], "Órajel": ["Clock speed", "Taktfrequenz", "Frecuencia", "Fréquence", "Frequenza", "Συχνότητα"], "Hűtő": ["Cooler", "Kühler", "Disipador", "Ventirad", "Dissipatore", "Ψύκτρα"], "Kapacitás": ["Capacity", "Kapazität", "Capacidad", "Capacité", "Capacità", "Χωρητικότητα"], "Típus": ["Type", "Typ", "Tipo", "Type", "Tipo", "Τύπος"], "Sebesség": ["Speed", "Geschwindigkeit", "Velocidad", "Vitesse", "Velocità", "Ταχύτητα"], "Teszt": ["Test", "Test", "Prueba", "Test", "Test", "Δοκιμή"], "Formátum": ["Form factor", "Formfaktor", "Formato", "Format", "Formato", "Μορφή"], "Interfész": ["Interface", "Schnittstelle", "Interfaz", "Interface", "Interfaccia", "Διεπαφή"], "Teljesítmény": ["Power", "Leistung", "Potencia", "Puissance", "Potenza", "Ισχύς"], "Hatásfok": ["Efficiency", "Wirkungsgrad", "Eficiencia", "Rendement", "Efficienza", "Απόδοση"], "Szabvány": ["Standard", "Standard", "Estándar", "Norme", "Standard", "Πρότυπο"], "Felbontás": ["Resolution", "Auflösung", "Resolución", "Résolution", "Risoluzione", "Ανάλυση"], "Méret": ["Size", "Größe", "Tamaño", "Taille", "Dimensioni", "Μέγεθος"], "Csatlakozók": ["Ports", "Anschlüsse", "Conectores", "Connecteurs", "Connettori", "Θύρες"], "Tartozékok": ["Accessories", "Zubehör", "Accesorios", "Accessoires", "Accessori", "Αξεσουάρ"], "Fotó hamarosan": ["Photo coming soon", "Foto folgt in Kürze", "Foto próximamente", "Photo bientôt disponible", "Foto in arrivo", "Φωτογραφία σύντομα"], "Nagyítás": ["Zoom in", "Vergrößern", "Ampliar", "Agrandir", "Ingrandisci", "Μεγέθυνση"], "Kép nagyítása": ["Enlarge image", "Bild vergrößern", "Ampliar imagen", "Agrandir l'image", "Ingrandisci l'immagine", "Μεγέθυνση εικόνας"], "Bezárás": ["Close", "Schließen", "Cerrar", "Fermer", "Chiudi", "Κλείσιμο"], "Előző": ["Previous", "Zurück", "Anterior", "Précédent", "Precedente", "Προηγούμενο"], "Következő": ["Next", "Weiter", "Siguiente", "Suivant", "Successivo", "Επόμενο"], "Kicsinyítés": ["Zoom out", "Verkleinern", "Reducir", "Réduire", "Riduci", "Σμίκρυνση"], "Eredeti méret": ["Original size", "Originalgröße", "Tamaño original", "Taille d'origine", "Dimensione originale", "Αρχικό μέγεθος"], "Képnézet": ["Image viewer", "Bildansicht", "Visor de imágenes", "Visionneuse d'images", "Visualizzatore immagini", "Προβολή εικόνας"]};
  var PAT = [["^(\\d+) db raktáron$", ["$1 in stock", "$1 auf Lager", "$1 en stock", "$1 en stock", "$1 disponibili", "$1 σε απόθεμα"]], ["^(\\d+) db raktáron · nálad: (\\d+)$", ["$1 in stock · in your cart: $2", "$1 auf Lager · in deinem Warenkorb: $2", "$1 en stock · en tu carrito: $2", "$1 en stock · dans ton panier : $2", "$1 disponibili · nel tuo carrello: $2", "$1 σε απόθεμα · στο καλάθι σου: $2"]], ["^[Mm]ár csak (\\d+) db$", ["Only $1 left", "Nur noch $1", "Solo quedan $1", "Plus que $1", "Solo $1 rimasti", "Μόνο $1 ακόμα"]], ["^(\\d+) felújított gép raktáron$", ["$1 refurbished machines in stock", "$1 aufbereitete Geräte auf Lager", "$1 equipos reacondicionados en stock", "$1 appareils reconditionnés en stock", "$1 computer rigenerati disponibili", "$1 ανακατασκευασμένοι υπολογιστές σε απόθεμα"]], ["^(\\d+) alkatrész raktáron$", ["$1 parts in stock", "$1 Teile auf Lager", "$1 piezas en stock", "$1 pièces en stock", "$1 ricambi disponibili", "$1 ανταλλακτικά σε απόθεμα"]], ["^(.+) a kosárban$", ["$1 is in your cart", "$1 liegt im Warenkorb", "$1 está en el carrito", "$1 est dans le panier", "$1 è nel carrello", "$1 είναι στο καλάθι"]], ["^(.+) / db$", ["$1 / pc", "$1 / Stk.", "$1 / ud.", "$1 / pièce", "$1 / pz", "$1 / τεμ."]]].map(function (p) { return [new RegExp(p[0]), p[1]]; });
  Object.keys(window.RBT || {}).forEach(function (k) { T[k] = window.RBT[k]; });
  (window.RBP || []).forEach(function (p) { PAT.push([new RegExp(p[0]), p[1]]); });
  var ATTR = ['placeholder', 'aria-label', 'title'], CFG = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR };
  var cur = 'hu';
  try { cur = (/[?&]lang=(\w\w)/.exec(location.search) || [])[1] || localStorage.getItem('reboot-lang') || 'hu'; } catch (e) { cur = 'hu'; }
  if (LANGS.indexOf(cur) < 0) cur = 'hu';
  var col = LANGS.indexOf(cur) - 1;
  var orig = new WeakMap(), last = new WeakMap(), aorig = new WeakMap();

  function tr(s) {
    if (cur === 'hu') return null;
    if (T[s]) return T[s][col];
    for (var i = 0; i < PAT.length; i++) {
      var m = PAT[i][0].exec(s);
      if (m) return PAT[i][1][col].replace(/\{\{(\d)\}\}/g, function (_, n) { return tr(m[n]) || m[n]; }).replace(/\$(\d)/g, function (_, n) { return m[n]; });
    }
    var seps = [' · ', '; '];
    for (var k = 0; k < seps.length; k++) {
      if (s.indexOf(seps[k]) > -1) {
        var hit = false, out = s.split(seps[k]).map(function (p) { var q = tr(p); if (q != null) { hit = true; return q; } return p; });
        if (hit) return out.join(seps[k]);
      }
    }
    return null;
  }
  function node(n) {
    var v = n.nodeValue, o = orig.get(n);
    if (o === undefined || (last.has(n) && v !== last.get(n))) { o = v; orig.set(n, o); }
    var raw = o.trim(), key = raw.replace(/\s+/g, ' '), t = key ? tr(key) : null, out = t == null ? o : o.replace(raw, function () { return t; });
    if (out !== v) n.nodeValue = out;
    last.set(n, out);
  }
  function attrs(el) {
    ATTR.forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      var m = aorig.get(el); if (!m) aorig.set(el, (m = {}));
      var v = el.getAttribute(a);
      if (!m[a] || v !== m[a].s) m[a] = { o: v, s: v };
      var t = tr(m[a].o.trim()), out = t == null ? m[a].o : t;
      if (out !== v) el.setAttribute(a, out);
      m[a].s = out;
    });
  }
  function walk(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName) ? 2 : 1; } }), n;
    while ((n = w.nextNode())) node(n);
    if (root.nodeType === 1) { attrs(root); [].forEach.call(root.querySelectorAll('[placeholder],[aria-label],[title]'), attrs); }
  }
  var mo = new MutationObserver(function (recs) {
    if (cur === 'hu') return;
    mo.disconnect();
    recs.forEach(function (r) {
      if (r.type === 'characterData') node(r.target);
      else if (r.type === 'attributes') attrs(r.target);
      else [].forEach.call(r.addedNodes, function (a) { if (a.nodeType === 3) node(a); else if (a.nodeType === 1) walk(a); });
    });
    mo.observe(document.body, CFG);
  });

  /* nyelvválasztó a fejlécben */
  var box = document.createElement('div'); box.className = 'lang';
  box.innerHTML = '<button class="icon-btn lang-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Nyelv választása"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg><span></span></button><ul class="lang-menu" hidden>' +
    LANGS.map(function (l) { return '<li><button type="button" data-l="' + l + '" lang="' + l + '">' + NAMES[l] + '</button></li>'; }).join('') + '</ul>';
  var cart = document.getElementById('cartBtn');
  if (cart && cart.parentNode) cart.parentNode.insertBefore(box, cart.parentNode.firstChild);
  var btn = box.querySelector('.lang-btn'), menu = box.querySelector('.lang-menu');
  function mark() {
    btn.querySelector('span').textContent = cur.toUpperCase();
    [].forEach.call(menu.querySelectorAll('button'), function (b) { b.classList.toggle('on', b.dataset.l === cur); });
    document.documentElement.lang = cur;
  }
  function toggle(open) { menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); }
  function set(l) {
    cur = l; col = LANGS.indexOf(l) - 1;
    try { localStorage.setItem('reboot-lang', l); } catch (e) { /* nincs tárhely */ }
    mo.disconnect(); walk(document.body); mo.observe(document.body, CFG); mark(); toggle(false);
  }
  btn.onclick = function (e) { e.stopPropagation(); toggle(menu.hidden); };
  menu.onclick = function (e) { var b = e.target.closest('[data-l]'); if (b) set(b.dataset.l); };
  document.addEventListener('click', function () { toggle(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) toggle(false); });

  mark();
  if (cur !== 'hu') walk(document.body);
  mo.observe(document.body, CFG);
  document.documentElement.classList.remove('i18n-wait');
})();

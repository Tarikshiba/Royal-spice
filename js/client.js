/* ============================================
   ROYAL SPICE — Client Module
   Global: window.Client
   ============================================ */

(function() {
    'use strict';

    var RS = window.RoyalSpice;

    // ============ CATALOGUE ============

    var CATALOGUE = [
        // Entrees
        { id: 'samoussas', nom: 'Samoussas Epices x4', prix: 3500, categorie: 'entrees', desc: 'Croustillants, farcis viande epicee', combo: false },
        { id: 'accras', nom: 'Accras de Morue', prix: 4000, categorie: 'entrees', desc: 'Beignets moelleux, sauce pimentee', combo: false },
        { id: 'suya', nom: 'Brochettes Suya x3', prix: 4500, categorie: 'entrees', desc: 'Boeuf marine aux epices suya', combo: false },
        { id: 'salade-africaine', nom: 'Salade Africaine', prix: 3000, categorie: 'entrees', desc: 'Fraicheur mangue, avocat, vinaigrette passion', combo: false },
        { id: 'ailes-piquantes', nom: 'Ailes de Poulet Piquantes x6', prix: 5000, categorie: 'entrees', desc: 'Marinee 24h, glace piment doux', combo: false },

        // Specialites Maison
        { id: 'royal-spice', nom: 'Le Royal Spice', prix: 9500, categorie: 'specialites', desc: 'Poulet braise entier, sauce epicee maison, plantain', combo: true },
        { id: 'flamme-afrique', nom: 'La Flamme d\'Afrique', prix: 9500, categorie: 'specialites', desc: 'Cotelettes d\'agneau, piment habanero, riz djolof', combo: true, badge: 'Tres Epice' },
        { id: 'festin-chef', nom: 'Le Festin du Chef', prix: 9500, categorie: 'specialites', desc: 'Filet de boeuf, sauce arachide, igname pilee', combo: true },

        // Grillades
        { id: 'poulet-braise', nom: 'Poulet Braise', prix: 6000, categorie: 'grillades', desc: 'Entier, marine aux herbes africaines', combo: true },
        { id: 'cotes-porc', nom: 'Cotes de Porc Fumees', prix: 7000, categorie: 'grillades', desc: 'Fumage artisanal, sauce BBQ maison', combo: true },
        { id: 'brochettes-mixtes', nom: 'Brochettes Mixtes', prix: 5500, categorie: 'grillades', desc: 'Boeuf, poulet, poivrons grilles', combo: true },
        { id: 'tilapia-braise', nom: 'Tilapia Braise', prix: 6500, categorie: 'grillades', desc: 'Poisson entier, grille au feu de bois', combo: true },
        { id: 'capitaine-grille', nom: 'Capitaine Grille', prix: 8000, categorie: 'grillades', desc: 'Poisson noble, beurre citron-persil', combo: true },

        // Plats Traditionnels
        { id: 'poulet-dg', nom: 'Poulet DG', prix: 7000, categorie: 'traditionnels', desc: 'Classique camerounais, plantain frit', combo: true },
        { id: 'ndole-boeuf', nom: 'Ndole au Boeuf', prix: 6500, categorie: 'traditionnels', desc: 'Feuilles ameres, arachides, boeuf tendre', combo: true },
        { id: 'saka-saka', nom: 'Saka-Saka', prix: 5500, categorie: 'traditionnels', desc: 'Feuilles de manioc pilees, huile de palme', combo: true },
        { id: 'riz-djolof', nom: 'Riz Djolof Special', prix: 5000, categorie: 'traditionnels', desc: 'Riz tomate parfume, legumes, viande', combo: true },
        { id: 'attieke-poisson', nom: 'Attieke Poisson', prix: 6000, categorie: 'traditionnels', desc: 'Semoule de manioc, poisson grille', combo: true },

        // Accompagnements
        { id: 'riz-basmati', nom: 'Riz Basmati', prix: 1500, categorie: 'accompagnements', desc: 'Riz long grain parfume', combo: false },
        { id: 'plantain-frit', nom: 'Plantain Frit', prix: 2000, categorie: 'accompagnements', desc: 'Tranches dorees croustillantes', combo: false },
        { id: 'igname-pilee', nom: 'Igname Pilee', prix: 2000, categorie: 'accompagnements', desc: 'Texture lisse et onctueuse', combo: false },
        { id: 'frites-maison', nom: 'Frites Maison', prix: 2000, categorie: 'accompagnements', desc: 'Coupe artisanale, assaisonnees', combo: false },
        { id: 'attieke', nom: 'Attieke', prix: 1500, categorie: 'accompagnements', desc: 'Semoule de manioc ivoirienne', combo: false },

        // Boissons
        { id: 'jus-gingembre', nom: 'Jus de Gingembre', prix: 2000, categorie: 'boissons', desc: 'Frais, piquant, maison', combo: false },
        { id: 'jus-bissap', nom: 'Jus de Bissap', prix: 2000, categorie: 'boissons', desc: 'Hibiscus frais, sucre naturel', combo: false },
        { id: 'eau-minerale', nom: 'Eau Minerale', prix: 1000, categorie: 'boissons', desc: '50cl', combo: false },
        { id: 'sucrerie-locale', nom: 'Sucrerie Locale', prix: 1500, categorie: 'boissons', desc: 'Boisson sucree artisanale', combo: false }
    ];

    var COMBO_ACCOMPAGNEMENTS = ['Riz Basmati', 'Plantain Frit', 'Attieke'];
    var COMBO_BOISSONS = ['Gingembre', 'Bissap', 'Eau', 'Coca', 'Fanta'];
    var COMBO_SUPPLEMENT = 2000;

    var CATEGORIES = [
        { id: 'entrees', label: 'Entrees' },
        { id: 'specialites', label: 'Specialites' },
        { id: 'grillades', label: 'Grillades' },
        { id: 'traditionnels', label: 'Traditionnels' },
        { id: 'accompagnements', label: 'Accompagnements' },
        { id: 'boissons', label: 'Boissons' }
    ];

    // ============ MENU PAGE ============

    var currentCategory = 'entrees';

    function initMenu() {
        RS.exigerVille();
        renderTabs();
        renderMenu();
        updateFooterCart();

        RS.abonnerPolling(function() {
            updateFooterCart();
        });
    }

    function renderTabs() {
        var container = document.getElementById('tabsContainer');
        if (!container) return;
        container.innerHTML = '';
        for (var i = 0; i < CATEGORIES.length; i++) {
            var cat = CATEGORIES[i];
            var btn = document.createElement('button');
            btn.className = 'tab-btn' + (cat.id === currentCategory ? ' active' : '');
            btn.textContent = cat.label;
            btn.setAttribute('data-cat', cat.id);
            btn.addEventListener('click', function() {
                currentCategory = this.getAttribute('data-cat');
                renderTabs();
                renderMenu();
            });
            container.appendChild(btn);
        }
    }

    function renderMenu() {
        var grid = document.getElementById('menuGrid');
        if (!grid) return;
        grid.innerHTML = '';

        var articles = CATALOGUE.filter(function(a) { return a.categorie === currentCategory; });

        for (var i = 0; i < articles.length; i++) {
            var article = articles[i];
            var card = document.createElement('div');
            card.className = 'menu-card';

            var enRupture = RS.estEnRupture(article.id);

            var html = '';
            if (enRupture) {
                html += '<span class="rupture-badge">Indisponible</span>';
            }
            if (article.badge) {
                html += '<span class="badge-epice">🔥 ' + article.badge + '</span>';
            }
            html += '<div class="menu-card-name">' + article.nom + '</div>';
            html += '<div class="menu-card-desc">' + article.desc + '</div>';
            html += '<div class="menu-card-bottom">';
            html += '<span class="menu-card-price">' + RS.formatPrix(article.prix) + '</span>';
            html += '<button class="menu-card-btn" data-id="' + article.id + '"' + (enRupture ? ' disabled' : '') + '>Ajouter</button>';
            html += '</div>';

            card.innerHTML = html;
            grid.appendChild(card);
        }

        // Bind add buttons
        var btns = grid.querySelectorAll('.menu-card-btn');
        for (var j = 0; j < btns.length; j++) {
            btns[j].addEventListener('click', handleAddClick);
        }
    }

    function handleAddClick(e) {
        var id = e.target.getAttribute('data-id');
        var article = CATALOGUE.find(function(a) { return a.id === id; });
        if (!article) return;

        if (article.combo) {
            openComboModal(article);
        } else {
            addToCart(article.id, article.nom, article.prix);
            flyToCart(e.target);
        }
    }

    // ============ COMBO MODAL ============

    var comboArticle = null;
    var comboAccomp = null;
    var comboBoisson = null;

    function openComboModal(article) {
        comboArticle = article;
        comboAccomp = null;
        comboBoisson = null;

        var modal = document.getElementById('comboModal');
        if (!modal) return;

        document.getElementById('comboTitle').textContent = article.nom;
        document.getElementById('comboPrixSeul').textContent = RS.formatPrix(article.prix);
        document.getElementById('comboPrixFormule').textContent = RS.formatPrix(article.prix + COMBO_SUPPLEMENT);

        // Reset substep
        document.getElementById('comboStep1').style.display = 'block';
        document.getElementById('comboStep2').style.display = 'none';

        modal.classList.add('active');
    }

    function closeComboModal() {
        var modal = document.getElementById('comboModal');
        if (modal) modal.classList.remove('active');
        comboArticle = null;
    }

    function chooseSeul() {
        if (!comboArticle) return;
        addToCart(comboArticle.id, comboArticle.nom, comboArticle.prix);
        closeComboModal();
        RS.jouerSon('cart-add');
    }

    function chooseCombo() {
        document.getElementById('comboStep1').style.display = 'none';
        document.getElementById('comboStep2').style.display = 'block';
        renderComboOptions();
    }

    function renderComboOptions() {
        var accompContainer = document.getElementById('comboAccomp');
        var boissonContainer = document.getElementById('comboBoisson');
        accompContainer.innerHTML = '';
        boissonContainer.innerHTML = '';

        for (var i = 0; i < COMBO_ACCOMPAGNEMENTS.length; i++) {
            var btn = document.createElement('button');
            btn.className = 'modal-option';
            btn.textContent = COMBO_ACCOMPAGNEMENTS[i];
            btn.setAttribute('data-val', COMBO_ACCOMPAGNEMENTS[i]);
            btn.addEventListener('click', function() {
                comboAccomp = this.getAttribute('data-val');
                var all = this.parentNode.querySelectorAll('.modal-option');
                for (var k = 0; k < all.length; k++) all[k].classList.remove('selected');
                this.classList.add('selected');
            });
            accompContainer.appendChild(btn);
        }

        for (var j = 0; j < COMBO_BOISSONS.length; j++) {
            var btn2 = document.createElement('button');
            btn2.className = 'modal-option';
            btn2.textContent = COMBO_BOISSONS[j];
            btn2.setAttribute('data-val', COMBO_BOISSONS[j]);
            btn2.addEventListener('click', function() {
                comboBoisson = this.getAttribute('data-val');
                var all = this.parentNode.querySelectorAll('.modal-option');
                for (var k = 0; k < all.length; k++) all[k].classList.remove('selected');
                this.classList.add('selected');
            });
            boissonContainer.appendChild(btn2);
        }
    }

    function confirmCombo() {
        if (!comboAccomp || !comboBoisson) {
            RS.toast('Choisissez accompagnement et boisson');
            return;
        }
        var nom = comboArticle.nom + ' (Combo - ' + comboAccomp + ' - ' + comboBoisson + ')';
        var prix = comboArticle.prix + COMBO_SUPPLEMENT;
        var key = comboArticle.id + '-combo';
        addToCart(key, nom, prix);
        closeComboModal();
        RS.jouerSon('cart-add');
    }

    // ============ CART ============

    function addToCart(id, nom, prix) {
        var panier = RS.getPanier();
        var found = false;
        for (var i = 0; i < panier.length; i++) {
            if (panier[i].key === id) {
                panier[i].qte++;
                found = true;
                break;
            }
        }
        if (!found) {
            panier.push({ key: id, id: id.replace('-combo', ''), nom: nom, prix: prix, qte: 1 });
        }
        RS.setPanier(panier);
        updateFooterCart();
        RS.toast(nom + ' ajoute');
    }

    function updateFooterCart() {
        var countEl = document.getElementById('footerCartCount');
        var totalEl = document.getElementById('footerCartTotal');
        var btnEl = document.getElementById('footerCartBtn');
        var badgeEl = document.getElementById('cartBadge');

        if (countEl) countEl.textContent = RS.nbArticlesPanier() + ' article(s)';
        if (totalEl) totalEl.textContent = RS.formatPrix(RS.totalPanier());
        if (btnEl) btnEl.disabled = RS.nbArticlesPanier() === 0;
        if (badgeEl) {
            var nb = RS.nbArticlesPanier();
            badgeEl.textContent = nb;
            badgeEl.style.display = nb > 0 ? 'flex' : 'none';
        }
    }

    function flyToCart(btn) {
        var rect = btn.getBoundingClientRect();
        var emoji = document.createElement('div');
        emoji.className = 'fly-emoji';
        emoji.textContent = '🍗';
        emoji.style.left = rect.left + 'px';
        emoji.style.top = rect.top + 'px';
        document.body.appendChild(emoji);

        requestAnimationFrame(function() {
            emoji.style.left = (window.innerWidth - 60) + 'px';
            emoji.style.top = '10px';
            emoji.style.opacity = '0';
            emoji.style.transform = 'scale(0.3)';
        });

        setTimeout(function() { emoji.remove(); }, 700);
    }

    // ============ CHECKOUT ============

    var checkoutStep = 1;
    var orderMode = 'livraison';
    var paymentMethod = '';
    var paymentOperator = '';

    function initCheckout() {
        RS.exigerVille();
        checkoutStep = 1;
        renderCheckoutStep();
        renderCartItems();
    }

    function renderCheckoutStep() {
        var steps = document.querySelectorAll('.checkout-step');
        var sections = document.querySelectorAll('.checkout-section');

        for (var i = 0; i < steps.length; i++) {
            steps[i].classList.remove('active', 'done');
            if (i + 1 < checkoutStep) steps[i].classList.add('done');
            if (i + 1 === checkoutStep) steps[i].classList.add('active');
        }
        for (var j = 0; j < sections.length; j++) {
            sections[j].classList.remove('active');
        }
        var current = document.getElementById('step' + checkoutStep);
        if (current) current.classList.add('active');
    }

    function renderCartItems() {
        var container = document.getElementById('cartItems');
        if (!container) return;
        var panier = RS.getPanier();

        if (panier.length === 0) {
            container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🛒</div><p>Votre panier est vide</p><a href="index.html" class="btn-secondary">Voir le menu</a></div>';
            return;
        }

        var html = '';
        for (var i = 0; i < panier.length; i++) {
            var item = panier[i];
            html += '<div class="cart-item">';
            html += '<div class="cart-item-info"><div class="cart-item-name">' + item.nom + '</div>';
            html += '<div class="cart-item-price">' + RS.formatPrix(item.prix) + '</div></div>';
            html += '<div class="cart-item-actions">';
            html += '<button onclick="Client.changeQty(\'' + item.key + '\', -1)">-</button>';
            html += '<span class="qty">' + item.qte + '</span>';
            html += '<button onclick="Client.changeQty(\'' + item.key + '\', 1)">+</button>';
            html += '<button class="cart-item-remove" onclick="Client.removeItem(\'' + item.key + '\')">✕</button>';
            html += '</div></div>';
        }
        container.innerHTML = html;

        var totalEl = document.getElementById('cartTotal');
        if (totalEl) totalEl.textContent = RS.formatPrix(RS.totalPanier());
    }

    function changeQty(key, delta) {
        var panier = RS.getPanier();
        for (var i = 0; i < panier.length; i++) {
            if (panier[i].key === key) {
                panier[i].qte += delta;
                if (panier[i].qte <= 0) {
                    panier.splice(i, 1);
                }
                break;
            }
        }
        RS.setPanier(panier);
        renderCartItems();
    }

    function removeItem(key) {
        var panier = RS.getPanier();
        panier = panier.filter(function(item) { return item.key !== key; });
        RS.setPanier(panier);
        renderCartItems();
    }

    function goToStep(step) {
        if (step === 2) {
            if (RS.nbArticlesPanier() === 0) {
                RS.toast('Ajoutez des articles au panier');
                return;
            }
        }
        if (step === 3) {
            var prenom = document.getElementById('inputPrenom');
            var tel = document.getElementById('inputTel');
            if (!prenom || !tel || !prenom.value.trim() || !tel.value.trim()) {
                RS.toast('Remplissez prenom et telephone');
                return;
            }
            if (orderMode === 'livraison') {
                var adresse = document.getElementById('inputAdresse');
                if (!adresse || !adresse.value.trim()) {
                    RS.toast('Indiquez votre adresse');
                    return;
                }
            }
        }
        checkoutStep = step;
        renderCheckoutStep();
        RS.jouerSon('click');
    }

    function setOrderMode(mode) {
        orderMode = mode;
        var btns = document.querySelectorAll('.mode-toggle button');
        for (var i = 0; i < btns.length; i++) {
            btns[i].classList.remove('active');
        }
        event.target.classList.add('active');

        var adresseGroup = document.getElementById('adresseGroup');
        var tableGroup = document.getElementById('tableGroup');
        if (adresseGroup) adresseGroup.style.display = mode === 'livraison' ? 'block' : 'none';
        if (tableGroup) tableGroup.style.display = mode === 'surplace' ? 'block' : 'none';
    }

    function selectPayment(method) {
        paymentMethod = method;
        var cards = document.querySelectorAll('.payment-card');
        for (var i = 0; i < cards.length; i++) cards[i].classList.remove('selected');
        event.currentTarget.classList.add('selected');

        var opSelect = document.getElementById('operatorSelect');
        if (opSelect) {
            opSelect.classList.toggle('visible', method === 'momo');
        }
    }

    function selectOperator(op) {
        paymentOperator = op;
        var btns = document.querySelectorAll('.operator-btn');
        for (var i = 0; i < btns.length; i++) btns[i].classList.remove('selected');
        event.target.classList.add('selected');
    }

    function showConfirmModal() {
        if (!paymentMethod) {
            RS.toast('Choisissez un mode de paiement');
            return;
        }
        if (paymentMethod === 'momo' && !paymentOperator) {
            RS.toast('Choisissez un operateur');
            return;
        }
        var modal = document.getElementById('confirmModal');
        if (modal) modal.classList.add('active');
    }

    function closeConfirmModal() {
        var modal = document.getElementById('confirmModal');
        if (modal) modal.classList.remove('active');
    }

    function confirmOrder() {
        var id = RS.genererNumeroCommande();
        var commande = {
            id: id,
            articles: RS.getPanier(),
            total: RS.totalPanier(),
            ville: 'brazza',
            devise: 'XAF',
            mode: orderMode,
            paiement: paymentMethod,
            operateur: paymentOperator || '',
            client: {
                prenom: document.getElementById('inputPrenom').value.trim(),
                tel: document.getElementById('inputTel').value.trim(),
                adresse: document.getElementById('inputAdresse') ? document.getElementById('inputAdresse').value.trim() : '',
                table: document.getElementById('inputTable') ? document.getElementById('inputTable').value.trim() : ''
            },
            heure: Date.now()
        };

        RS.sauvegarderCommande(commande);
        RS.setStatutCommande(id, 'recue');
        localStorage.setItem('commande_active', id);
        RS.viderPanier();
        RS.jouerSon('success');
        closeConfirmModal();
        RS.transitionVers('tracking.html');
    }

    // ============ TRACKING ============

    var trackingInterval = null;

    function initTracking() {
        RS.exigerVille();
        var id = localStorage.getItem('commande_active');
        if (!id) {
            showNoOrder();
            return;
        }
        renderTracking(id);
        RS.abonnerPolling(function() {
            var activeId = localStorage.getItem('commande_active');
            if (activeId) renderTracking(activeId);
        });
    }

    function showNoOrder() {
        var container = document.getElementById('trackingContent');
        if (container) {
            container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📋</div><p>Aucune commande en cours</p><a href="index.html" class="btn-primary" style="display:inline-block;width:auto;padding:0.8rem 2rem;">Commander</a></div>';
        }
    }

    function renderTracking(id) {
        var statut = RS.getStatutCommande(id);
        var commandes = RS.getCommandes();
        var commande = commandes.find(function(c) { return c.id === id; });

        // Bon appetit state
        if (statut === 'livraison') {
            showBonAppetit(commande);
            return;
        }

        var bonAppetitEl = document.getElementById('bonAppetit');
        var trackingEl = document.getElementById('trackingContent');
        if (bonAppetitEl) bonAppetitEl.classList.remove('active');
        if (trackingEl) trackingEl.style.display = 'block';

        // Update timeline
        var steps = ['recue', 'cuisine', 'prete', 'livraison'];
        var currentIdx = steps.indexOf(statut);

        var dots = document.querySelectorAll('.timeline-step');
        for (var i = 0; i < dots.length; i++) {
            dots[i].classList.remove('active', 'done');
            if (i < currentIdx) dots[i].classList.add('done');
            if (i === currentIdx) dots[i].classList.add('active');
        }

        // Order ID
        var idEl = document.getElementById('trackingId');
        if (idEl) idEl.textContent = id;

        // QR code
        var qrSection = document.getElementById('qrSection');
        if (qrSection) {
            if (commande && commande.paiement === 'momo' && statut === 'recue') {
                qrSection.style.display = 'block';
                renderQR(commande);
            } else {
                qrSection.style.display = 'none';
            }
        }

        // Receipt button
        var receiptBtn = document.getElementById('receiptBtn');
        if (receiptBtn) {
            receiptBtn.style.display = (currentIdx >= 1) ? 'inline-block' : 'none';
        }
    }

    function renderQR(commande) {
        var qrContainer = document.getElementById('qrCode');
        if (!qrContainer || !window.QRCode) return;
        qrContainer.innerHTML = '';
        var qrData = 'RoyalSpice|' + commande.id + '|' + commande.total + 'XAF|' + commande.operateur;
        new QRCode(qrContainer, {
            text: qrData,
            width: 160,
            height: 160,
            colorDark: '#C41E3A',
            colorLight: '#1A1010'
        });
    }

    function showBonAppetit(commande) {
        var bonAppetitEl = document.getElementById('bonAppetit');
        var trackingEl = document.getElementById('trackingContent');
        if (trackingEl) trackingEl.style.display = 'none';
        if (bonAppetitEl) {
            bonAppetitEl.classList.add('active');
            var summaryEl = document.getElementById('bonAppetitSummary');
            if (summaryEl && commande) {
                summaryEl.textContent = commande.articles.length + ' article(s) - ' + RS.formatPrix(commande.total);
            }
        }
        localStorage.removeItem('commande_active');
    }

    function downloadReceipt() {
        var id = localStorage.getItem('commande_active');
        var commandes = RS.getCommandes();
        var commande = commandes.find(function(c) { return c.id === id; });
        if (!commande) return;

        var html = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Recu ' + commande.id + '</title>';
        html += '<style>body{font-family:Arial,sans-serif;max-width:400px;margin:2rem auto;padding:1rem;border:1px solid #ddd;border-radius:8px;}';
        html += 'h1{text-align:center;color:#C41E3A;font-size:1.3rem;}';
        html += '.tagline{text-align:center;color:#666;font-size:0.8rem;margin-bottom:1.5rem;}';
        html += 'table{width:100%;border-collapse:collapse;margin:1rem 0;}';
        html += 'td{padding:0.4rem 0;border-bottom:1px solid #eee;}';
        html += '.total{font-weight:bold;font-size:1.1rem;border-top:2px solid #333;padding-top:0.8rem;}';
        html += '.footer{text-align:center;margin-top:1.5rem;font-size:0.75rem;color:#999;}</style></head><body>';
        html += '<h1>Royal Spice</h1><p class="tagline">L\'Afrique dans votre assiette</p>';
        html += '<p><strong>Commande:</strong> ' + commande.id + '</p>';
        html += '<p><strong>Client:</strong> ' + commande.client.prenom + '</p>';
        html += '<p><strong>Date:</strong> ' + new Date(commande.heure).toLocaleString('fr-FR') + '</p>';
        html += '<table>';
        for (var i = 0; i < commande.articles.length; i++) {
            var a = commande.articles[i];
            html += '<tr><td>' + a.nom + ' x' + a.qte + '</td><td style="text-align:right">' + RS.formatPrix(a.prix * a.qte) + '</td></tr>';
        }
        html += '</table>';
        html += '<p class="total">Total: ' + RS.formatPrix(commande.total) + '</p>';
        html += '<p>Mode: ' + (commande.mode === 'livraison' ? 'Livraison' : 'Sur place') + '</p>';
        html += '<p>Paiement: ' + (commande.paiement === 'momo' ? commande.operateur : 'Au comptoir') + '</p>';
        html += '<div class="footer">Merci pour votre commande !<br>Royal Spice - Brazzaville</div>';
        html += '</body></html>';

        var blob = new Blob([html], { type: 'text/html' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'recu-' + commande.id + '.html';
        a.click();
        URL.revokeObjectURL(url);
    }

    // ============ EXPOSE GLOBAL ============

    window.Client = {
        CATALOGUE: CATALOGUE,
        initMenu: initMenu,
        initCheckout: initCheckout,
        initTracking: initTracking,
        chooseSeul: chooseSeul,
        chooseCombo: chooseCombo,
        confirmCombo: confirmCombo,
        closeComboModal: closeComboModal,
        changeQty: changeQty,
        removeItem: removeItem,
        goToStep: goToStep,
        setOrderMode: setOrderMode,
        selectPayment: selectPayment,
        selectOperator: selectOperator,
        showConfirmModal: showConfirmModal,
        closeConfirmModal: closeConfirmModal,
        confirmOrder: confirmOrder,
        downloadReceipt: downloadReceipt
    };

})();

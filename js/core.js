/* ============================================
   ROYAL SPICE — Core State Management
   Global: window.RoyalSpice
   ============================================ */

(function() {
    'use strict';

    // ============ CONFIG ============

    var CONFIG = {
        DEVISE: 'XAF',
        VILLE: 'brazza',
        PREFIX: 'RS-',
        POLLING_INTERVAL: 2000,
        LIVREURS: ['Arnaud K.', 'Sylvie M.', 'Prosper D.', 'Nathalie B.', 'Cedric T.']
    };

    // ============ FORMAT PRIX ============

    function formatPrix(montant) {
        return montant.toLocaleString('fr-FR') + ' XAF';
    }

    // ============ PANIER ============

    function getPanier() {
        try {
            return JSON.parse(localStorage.getItem('panier')) || [];
        } catch(e) {
            return [];
        }
    }

    function setPanier(panier) {
        localStorage.setItem('panier', JSON.stringify(panier));
    }

    function viderPanier() {
        localStorage.removeItem('panier');
    }

    function totalPanier() {
        var panier = getPanier();
        var total = 0;
        for (var i = 0; i < panier.length; i++) {
            total += panier[i].prix * panier[i].qte;
        }
        return total;
    }

    function nbArticlesPanier() {
        var panier = getPanier();
        var count = 0;
        for (var i = 0; i < panier.length; i++) {
            count += panier[i].qte;
        }
        return count;
    }

    // ============ COMMANDES ============

    function getCommandes() {
        try {
            return JSON.parse(localStorage.getItem('commandes')) || [];
        } catch(e) {
            return [];
        }
    }

    function sauvegarderCommande(commande) {
        var commandes = getCommandes();
        commandes.push(commande);
        localStorage.setItem('commandes', JSON.stringify(commandes));
    }

    function genererNumeroCommande() {
        var num = Math.floor(1000 + Math.random() * 9000);
        return CONFIG.PREFIX + num;
    }

    // ============ STATUT COMMANDE ============

    function getStatutCommande(id) {
        return localStorage.getItem('statut_commande_' + id) || 'recue';
    }

    function setStatutCommande(id, statut) {
        localStorage.setItem('statut_commande_' + id, statut);
    }

    // ============ RUPTURES ============

    function estEnRupture(id) {
        return localStorage.getItem('rupture_' + id) === 'true';
    }

    function basculerRupture(id) {
        var actuel = estEnRupture(id);
        localStorage.setItem('rupture_' + id, (!actuel).toString());
        return !actuel;
    }

    // ============ LIVREUR ============

    function getLivreur(id) {
        return localStorage.getItem('livreur_' + id) || '';
    }

    function setLivreur(id, nom) {
        localStorage.setItem('livreur_' + id, nom);
    }

    // ============ POLLING ============

    var pollingCallbacks = [];
    var pollingTimer = null;

    function abonnerPolling(callback) {
        pollingCallbacks.push(callback);
        if (!pollingTimer) {
            pollingTimer = setInterval(function() {
                for (var i = 0; i < pollingCallbacks.length; i++) {
                    try {
                        pollingCallbacks[i]();
                    } catch(e) {
                        console.error('[Polling]', e);
                    }
                }
            }, CONFIG.POLLING_INTERVAL);
        }
    }

    // ============ TOAST ============

    function toast(message) {
        var existing = document.querySelector('.toast');
        if (existing) existing.remove();

        var el = document.createElement('div');
        el.className = 'toast';
        el.textContent = message;
        document.body.appendChild(el);

        requestAnimationFrame(function() {
            el.classList.add('visible');
        });

        setTimeout(function() {
            el.classList.remove('visible');
            setTimeout(function() { el.remove(); }, 300);
        }, 2500);
    }

    // ============ SON ============

    function jouerSon(nom) {
        try {
            var audio = new Audio('../assets/audio/' + nom + '.mp3');
            audio.volume = 0.5;
            audio.play().catch(function() {});
        } catch(e) {}
    }

    // ============ TRANSITION ============

    function transitionVers(url) {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.3s';
        setTimeout(function() {
            window.location.href = url;
        }, 300);
    }

    // ============ INIT VILLE ============

    function exigerVille() {
        if (!localStorage.getItem('ville')) {
            localStorage.setItem('ville', 'brazza');
            localStorage.setItem('devise', 'XAF');
        }
    }

    // ============ EXPOSE GLOBAL ============

    window.RoyalSpice = {
        CONFIG: CONFIG,
        formatPrix: formatPrix,
        getPanier: getPanier,
        setPanier: setPanier,
        viderPanier: viderPanier,
        totalPanier: totalPanier,
        nbArticlesPanier: nbArticlesPanier,
        getCommandes: getCommandes,
        sauvegarderCommande: sauvegarderCommande,
        genererNumeroCommande: genererNumeroCommande,
        getStatutCommande: getStatutCommande,
        setStatutCommande: setStatutCommande,
        estEnRupture: estEnRupture,
        basculerRupture: basculerRupture,
        getLivreur: getLivreur,
        setLivreur: setLivreur,
        abonnerPolling: abonnerPolling,
        toast: toast,
        jouerSon: jouerSon,
        transitionVers: transitionVers,
        exigerVille: exigerVille
    };

})();

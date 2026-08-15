(function() {
    'use strict';
    var RS = window.RoyalSpice;
    var LIVREURS = ['Arnaud K.', 'Sylvie M.', 'Prosper D.', 'Nathalie B.', 'Cedric T.'];
    var CREDENTIALS = {
        staff: { password: 'kitchen2024', role: 'staff', redirect: 'kds.html' },
        master: { password: 'boss2024', role: 'master', redirect: 'master.html' }
    };

    function initLogin() {
        var form = document.getElementById('login-form');
        var errorEl = document.getElementById('login-error');
        if (!form) return;
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            var user = document.getElementById('login-user').value.trim();
            var pass = document.getElementById('login-pass').value.trim();
            var cred = CREDENTIALS[user];
            if (cred && cred.password === pass) {
                localStorage.setItem('role', cred.role);
                RS.jouerSon('success');
                RS.transitionVers(cred.redirect);
            } else {
                errorEl.style.display = 'block';
                errorEl.textContent = 'Identifiants incorrects';
            }
        });
    }

    function bindLogout() {
        var btn = document.getElementById('btn-logout');
        if (btn) btn.addEventListener('click', function() {
            localStorage.removeItem('role');
            RS.transitionVers('login.html');
        });
    }

    function initKDS() {
        var role = localStorage.getItem('role');
        if (!role || (role !== 'staff' && role !== 'master')) { window.location.href = 'login.html'; return; }
        bindLogout();
        var lastSig = '';
        function renderKDS() {
            var commandes = RS.getCommandes();
            var enCours = commandes.filter(function(c) {
                var s = RS.getStatutCommande(c.id);
                return s === 'recue' || s === 'cuisine';
            });
            var sig = JSON.stringify(enCours.map(function(c) { return c.id + ':' + RS.getStatutCommande(c.id); }));
            if (sig === lastSig) return;
            lastSig = sig;
            var grid = document.getElementById('kds-grid');
            var counter = document.getElementById('kds-counter');
            if (counter) counter.textContent = enCours.length + ' en cours';
            if (!grid) return;
            if (enCours.length === 0) {
                grid.innerHTML = '<div class="empty-state"><div class="empty-state-icon">👨‍🍳</div><p>Aucune commande en attente</p></div>';
                return;
            }
            grid.innerHTML = '';
            enCours.forEach(function(c) {
                var statut = RS.getStatutCommande(c.id);
                var elapsed = Math.floor((Date.now() - c.heure) / 60000);
                var timerClass = elapsed > 15 ? 'danger' : elapsed > 10 ? 'warning' : '';
                var card = document.createElement('div');
                card.className = 'kds-card';
                var articlesHTML = c.articles.map(function(a) { return '<li>' + a.nom + ' x' + a.qte + '</li>'; }).join('');
                var modeLabel = c.mode === 'livraison' ? '🛵 Livraison' : '🍽️ Sur place' + (c.client.table ? ' · Table ' + c.client.table : '');
                var btnText = statut === 'recue' ? 'Mettre en cuisine' : 'Marquer Prête ✓';
                var nextStatut = statut === 'recue' ? 'cuisine' : 'prete';
                card.innerHTML =
                    '<div class="kds-progress ' + timerClass + '" style="width:' + Math.min(elapsed * 6, 100) + '%"></div>' +
                    '<div class="kds-body">' +
                    '<div class="kds-id"><span>' + c.id + '</span><span class="kds-timer ' + timerClass + '">' + elapsed + ' min</span></div>' +
                    '<div class="kds-badge">' + modeLabel + '</div>' +
                    '<ul class="kds-articles">' + articlesHTML + '</ul>' +
                    '<div class="kds-actions"><button class="btn-success kds-action-btn" data-id="' + c.id + '" data-next="' + nextStatut + '">' + btnText + '</button></div>' +
                    '</div>';
                grid.appendChild(card);
            });
            grid.querySelectorAll('.kds-action-btn').forEach(function(btn) {
                btn.addEventListener('click', function() {
                    RS.setStatutCommande(this.dataset.id, this.dataset.next);
                    RS.jouerSon('kitchen-alert');
                    renderKDS();
                });
            });
        }
        function renderRuptures() {
            var grid = document.getElementById('ruptures-grid');
            if (!grid) return;
            var items = window.Client && window.Client.CATALOGUE ? window.Client.CATALOGUE : [];
            grid.innerHTML = '';
            items.forEach(function(item) {
                var enRupture = RS.estEnRupture(item.id);
                var tag = document.createElement('button');
                tag.className = 'rupture-tag ' + (enRupture ? 'rupture' : 'dispo');
                tag.textContent = item.nom + (enRupture ? ' ✗' : ' ✓');
                tag.addEventListener('click', function() {
                    RS.basculerRupture(item.id);
                    renderRuptures();
                });
                grid.appendChild(tag);
            });
        }
        renderKDS();
        RS.abonnerPolling(renderKDS);
        renderRuptures();
    }

    function initDispatch() {
        var role = localStorage.getItem('role');
        if (!role || (role !== 'staff' && role !== 'master')) { window.location.href = 'login.html'; return; }
        bindLogout();
        var lastSig = '';
        function renderDispatch() {
            var commandes = RS.getCommandes();
            var pretes = commandes.filter(function(c) { return RS.getStatutCommande(c.id) === 'prete'; });
            var sig = JSON.stringify(pretes.map(function(c) { return c.id; }));
            if (sig === lastSig) return;
            lastSig = sig;
            var grid = document.getElementById('dispatch-grid');
            var counter = document.getElementById('dispatch-counter');
            if (counter) counter.textContent = pretes.length + ' prete(s)';
            if (!grid) return;
            if (pretes.length === 0) {
                grid.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📦</div><p>Aucune commande à expédier</p></div>';
                return;
            }
            grid.innerHTML = '';
            pretes.forEach(function(c) {
                var card = document.createElement('div');
                card.className = 'dispatch-card';
                var info = c.mode === 'livraison' ? '🛵 ' + (c.client.adresse || 'Adresse non renseignée') : '🍽️ Sur place' + (c.client.table ? ' · Table ' + c.client.table : '');
                var optionsHTML = LIVREURS.map(function(l) { return '<option value="' + l + '">' + l + '</option>'; }).join('');
                card.innerHTML =
                    '<div class="dispatch-id">' + c.id + ' — ' + c.client.prenom + '</div>' +
                    '<div class="dispatch-info">' + info + '</div>' +
                    '<div class="dispatch-actions">' +
                    '<select class="dispatch-select" data-id="' + c.id + '"><option value="">Livreur...</option>' + optionsHTML + '</select>' +
                    '<button class="btn-success dispatch-btn" data-id="' + c.id + '">Expédier ✓</button>' +
                    '</div>';
                grid.appendChild(card);
            });
            grid.querySelectorAll('.dispatch-btn').forEach(function(btn) {
                btn.addEventListener('click', function() {
                    var id = this.dataset.id;
                    var select = grid.querySelector('select[data-id="' + id + '"]');
                    if (!select || !select.value) { RS.toast('Sélectionnez un livreur'); return; }
                    localStorage.setItem('livreur_' + id, select.value);
                    RS.setStatutCommande(id, 'livraison');
                    RS.jouerSon('success');
                    renderDispatch();
                });
            });
        }
        renderDispatch();
        RS.abonnerPolling(renderDispatch);
    }

    function initMaster() {
        var role = localStorage.getItem('role');
        if (role !== 'master') { window.location.href = 'login.html'; return; }
        bindLogout();
        var commandes = RS.getCommandes();
        var totalCA = 0;
        commandes.forEach(function(c) { totalCA += c.total || 0; });
        var nbCmd = commandes.length;
        var panierMoyen = nbCmd > 0 ? Math.round(totalCA / nbCmd) : 0;
        document.getElementById('kpi-ca').textContent = RS.formatPrix(totalCA);
        document.getElementById('kpi-commandes').textContent = nbCmd;
        document.getElementById('kpi-panier').textContent = RS.formatPrix(panierMoyen);
        document.getElementById('kpi-temps').textContent = '~12 min';

        if (typeof Chart === 'undefined') return;
        new Chart(document.getElementById('chart-bar'), {
            type: 'bar',
            data: { labels: ['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'], datasets: [{ label: 'CA', data: [12000,18000,15000,22000,30000,45000,38000], backgroundColor: 'rgba(196,30,58,.6)' }] },
            options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { ticks: { color: '#999' } }, x: { ticks: { color: '#999' } } } }
        });
        new Chart(document.getElementById('chart-donut'), {
            type: 'doughnut',
            data: { labels: ['Entrees','Specialites','Grillades','Traditionnels','Boissons'], datasets: [{ data: [15,30,25,20,10], backgroundColor: ['#C41E3A','#D4AF37','#8B1428','#E8A838','#4A90D9'] }] },
            options: { responsive: true, plugins: { legend: { position: 'bottom', labels: { color: '#ccc' } } } }
        });
        new Chart(document.getElementById('chart-line'), {
            type: 'line',
            data: { labels: ['10h','11h','12h','13h','14h','18h','19h','20h','21h'], datasets: [{ label: 'Min', data: [8,10,14,12,9,11,15,13,10], borderColor: '#D4AF37', tension: .3, fill: true, backgroundColor: 'rgba(212,175,55,.1)' }] },
            options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { ticks: { color: '#999' } }, x: { ticks: { color: '#999' } } } }
        });
    }

    window.Staff = { initLogin: initLogin, initKDS: initKDS, initDispatch: initDispatch, initMaster: initMaster };
})();

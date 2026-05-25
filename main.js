// ============================================================
// main.js - Graphiques dynamiques avec Chart.js
// Données basées sur un rapport MPCE type (à adapter)
// ============================================================

document.addEventListener('DOMContentLoaded', function () {

    // ------------------ GRAPHIQUE 1 : Évolution du taux d'exécution (2020-2023)
    const ctx1 = document.getElementById('evolutionProjets').getContext('2d');
    new Chart(ctx1, {
        type: 'line',
        data: {
            labels: ['2020', '2021', '2022', '2023'],
            datasets: [{
                label: 'Taux d\'exécution (%)',
                data: [58, 63, 68, 74],
                backgroundColor: 'rgba(26, 74, 95, 0.1)',
                borderColor: '#1a4a5f',
                borderWidth: 3,
                pointBackgroundColor: '#ffaa33',
                pointBorderColor: '#0b2b3b',
                pointRadius: 5,
                tension: 0.2,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                tooltip: { callbacks: { label: (ctx) => `${ctx.raw}%` } },
                legend: { position: 'top' }
            },
            scales: {
                y: { title: { display: true, text: 'Pourcentage (%)' }, min: 40, max: 85 }
            }
        }
    });

    // ------------------ GRAPHIQUE 2 : Répartition de la coopération par secteur (2023)
    const ctx2 = document.getElementById('repartitionCooperation').getContext('2d');
    new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: ['Infrastructures', 'Éducation', 'Santé', 'Environnement', 'Gouvernance'],
            datasets: [{
                data: [42, 18, 15, 12, 13],
                backgroundColor: ['#1a4a5f', '#ffaa33', '#2c7a4d', '#c44536', '#5f7d9c'],
                borderWidth: 0,
                hoverOffset: 7
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' },
                tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ${ctx.raw}%` } }
            }
        }
    });

    // Petite animation légère au scroll pour les cartes (optionnel)
    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0px)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});
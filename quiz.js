// Système de Quiz Linux
class LinuxQuiz {
    constructor() {
        this.currentQuestion = 0;
        this.answers = {};
        this.userInfo = {};
        this.questions = this.getQuestions();
        this.distributions = {
            ubuntu: { 
                name: 'Ubuntu', 
                score: 0, 
                description: 'Parfait pour les débutants et utilisateurs généraux', 
                icon: '🐧',
                // Option 1 : portail général des docs
                // documentation: 'https://documentation.ubuntu.com',
                // Option 2 : guide bureau directement (FR possible)
                documentation: 'https://help.ubuntu.com/stable/ubuntu-help/' // Guide desktop officiel [web:6][web:22]
            },
            kali: { 
                name: 'Kali Linux', 
                score: 0, 
                description: 'Idéal pour la sécurité et le pentesting', 
                icon: '🔒',
                documentation: 'https://www.kali.org/docs/' // Page docs officielle Kali [web:27][web:30]
            },
            debian: { 
                name: 'Debian', 
                score: 0, 
                description: 'Stable et fiable pour serveurs et postes de travail', 
                icon: '🛡️',
                documentation: 'https://www.debian.org/doc/' // Portail doc Debian [web:23]
            },
            fedora: { 
                name: 'Fedora', 
                score: 0, 
                description: 'Technologies récentes et développement', 
                icon: '⚡',
                documentation: 'https://docs.fedoraproject.org/' // Doc Fedora officielle [web:4]
            },
            arch: { 
                name: 'Arch Linux', 
                score: 0, 
                description: 'Pour utilisateurs avancés et personnalisation', 
                icon: '🎯',
                documentation: 'https://wiki.archlinux.org/' // Arch Wiki officiel [web:24]
            },
            mint: { 
                name: 'Linux Mint', 
                score: 0, 
                description: 'Simple et familier, transition depuis Windows', 
                icon: '🌿',
                documentation: 'https://linuxmint.com/documentation.php' // Page doc Mint (guides install, user, etc.) [web:11]
            },
            centos: { 
                name: 'CentOS/RHEL', 
                score: 0, 
                description: 'Entreprises et environnements professionnels', 
                icon: '💼',
                documentation: 'https://access.redhat.com/documentation/' // Portail docs Red Hat / RHEL [web:32]
            }
        };
        
    }

    getQuestions() {
        return [
            {
                id: 1,
                question: "Quel est votre niveau d'expérience avec Linux ?",
                options: [
                    { text: "Débutant complet", ubuntu: 1, mint: 1, debian: 1 },
                    { text: "Quelques bases", ubuntu: 1, mint: 1, fedora: 1 },
                    { text: "Intermédiaire", debian: 1, fedora: 1, ubuntu: 1 },
                    { text: "Avancé", arch: 1, kali: 1, debian: 1 }
                ]
            },
            {
                id: 2,
                question: "Quel est votre objectif principal ?",
                options: [
                    { text: "Apprendre les bases", ubuntu: 1, mint: 1 },
                    { text: "Sécurité et pentesting", kali: 1, arch: 1 },
                    { text: "Développement logiciel", fedora: 1, arch: 1, ubuntu: 1 },
                    { text: "Utilisation bureautique", mint: 1, ubuntu: 1 }
                ]
            },
            {
                id: 3,
                question: "Quelle est votre priorité ?",
                options: [
                    { text: "Simplicité d'utilisation", mint: 1, ubuntu: 1 },
                    { text: "Sécurité maximale", kali: 1, debian: 1 },
                    { text: "Technologies récentes", fedora: 1, arch: 1 },
                    { text: "Stabilité", debian: 1, centos: 1 }
                ]
            },
            {
                id: 4,
                question: "Venez-vous de Windows ?",
                options: [
                    { text: "Oui, je veux une transition facile", mint: 1, ubuntu: 1 },
                    { text: "Non, je connais déjà Linux", debian: 1, fedora: 1 },
                    { text: "Peu importe, je veux apprendre", ubuntu: 1, fedora: 1 },
                    { text: "Je veux quelque chose de différent", arch: 1, kali: 1 }
                ]
            },
            {
                id: 5,
                question: "Combien de temps pouvez-vous consacrer à la configuration ?",
                options: [
                    { text: "Le moins possible", mint: 1, ubuntu: 1 },
                    { text: "Quelques heures", ubuntu: 1, fedora: 1 },
                    { text: "Plusieurs jours", debian: 1, arch: 1 },
                    { text: "Autant que nécessaire", arch: 1, kali: 1 }
                ]
            },
            {
                id: 6,
                question: "Quel type de matériel utilisez-vous ?",
                options: [
                    { text: "Ordinateur récent et puissant", fedora: 1, arch: 1, ubuntu: 1 },
                    { text: "Ordinateur ancien ou faible", debian: 1, mint: 1, ubuntu: 1 },
                    { text: "Matériel moyen", ubuntu: 1, mint: 1, fedora: 1 },
                    { text: "Serveur", debian: 1, centos: 1 }
                ]
            },
            {
                id: 7,
                question: "Souhaitez-vous tester la sécurité de systèmes ?",
                options: [
                    { text: "Oui, c'est mon objectif principal", kali: 1 },
                    { text: "Parfois, pour apprendre", kali: 1, arch: 1 },
                    { text: "Non, pas vraiment", ubuntu: 1, mint: 1 },
                    { text: "Je ne sais pas", ubuntu: 1, mint: 1 }
                ]
            },
            {
                id: 8,
                question: "Quelle fréquence de mises à jour préférez-vous ?",
                options: [
                    { text: "Mises à jour fréquentes", fedora: 1, arch: 1 },
                    { text: "Mises à jour régulières", ubuntu: 1, mint: 1 },
                    { text: "Mises à jour stables et testées", debian: 1, centos: 1 },
                    { text: "Peu importe", ubuntu: 1, mint: 1 }
                ]
            },
            {
                id: 9,
                question: "Voulez-vous personnaliser votre système ?",
                options: [
                    { text: "Oui, beaucoup", arch: 1, fedora: 1 },
                    { text: "Un peu", ubuntu: 1, mint: 1 },
                    { text: "Non, je veux que ça fonctionne", mint: 1, ubuntu: 1 },
                    { text: "Je ne sais pas encore", ubuntu: 1, mint: 1 }
                ]
            },
            {
                id: 10,
                question: "Quel environnement de bureau préférez-vous ?",
                options: [
                    { text: "GNOME (moderne)", fedora: 1, ubuntu: 1 },
                    { text: "Cinnamon (familier)", mint: 1 },
                    { text: "XFCE (léger)", debian: 1, mint: 1 },
                    { text: "Je veux choisir moi-même", arch: 1, debian: 1 }
                ]
            },
            {
                id: 11,
                question: "Travaillez-vous dans un environnement professionnel ?",
                options: [
                    { text: "Oui, entreprise", centos: 1, debian: 1 },
                    { text: "Oui, éducation", ubuntu: 1, mint: 1 },
                    { text: "Non, usage personnel", ubuntu: 1, mint: 1, fedora: 1 },
                    { text: "Étudiant", ubuntu: 1, fedora: 1 }
                ]
            },
            {
                id: 12,
                question: "Avez-vous besoin d'outils de développement ?",
                options: [
                    { text: "Oui, beaucoup", fedora: 1, arch: 1, ubuntu: 1 },
                    { text: "Quelques outils", ubuntu: 1, debian: 1 },
                    { text: "Non", mint: 1, ubuntu: 1 },
                    { text: "Outils de sécurité", kali: 1, arch: 1 }
                ]
            },
            {
                id: 13,
                question: "Quelle est votre tolérance aux problèmes techniques ?",
                options: [
                    { text: "Très faible, je veux que ça marche", mint: 1, ubuntu: 1 },
                    { text: "Faible", ubuntu: 1, debian: 1 },
                    { text: "Moyenne", fedora: 1, debian: 1 },
                    { text: "Élevée, j'aime résoudre les problèmes", arch: 1, kali: 1 }
                ]
            },
            {
                id: 14,
                question: "Voulez-vous installer des logiciels depuis les sources ?",
                options: [
                    { text: "Non, je préfère les paquets", ubuntu: 1, mint: 1 },
                    { text: "Parfois", debian: 1, fedora: 1 },
                    { text: "Souvent", arch: 1, fedora: 1 },
                    { text: "Toujours", arch: 1, kali: 1 }
                ]
            },
            {
                id: 15,
                question: "Quel est votre domaine d'intérêt principal ?",
                options: [
                    { text: "Cybersécurité", kali: 1, arch: 1 },
                    { text: "Développement web", fedora: 1, ubuntu: 1 },
                    { text: "Administration système", debian: 1, centos: 1 },
                    { text: "Usage général", mint: 1, ubuntu: 1 }
                ]
            },
            {
                id: 16,
                question: "Avez-vous besoin d'un système prêt à l'emploi ?",
                options: [
                    { text: "Oui, absolument", mint: 1, ubuntu: 1 },
                    { text: "Oui, avec quelques ajustements", ubuntu: 1, fedora: 1 },
                    { text: "Non, je veux construire mon système", arch: 1, debian: 1 },
                    { text: "Outils spécialisés", kali: 1 }
                ]
            },
            {
                id: 17,
                question: "Quelle est l'importance de la communauté pour vous ?",
                options: [
                    { text: "Très importante", ubuntu: 1, mint: 1 },
                    { text: "Importante", fedora: 1, debian: 1 },
                    { text: "Moyenne", arch: 1, kali: 1 },
                    { text: "Peu importante", kali: 1, arch: 1 }
                ]
            },
            {
                id: 18,
                question: "Voulez-vous apprendre le fonctionnement interne de Linux ?",
                options: [
                    { text: "Oui, beaucoup", arch: 1, kali: 1 },
                    { text: "Un peu", debian: 1, fedora: 1 },
                    { text: "Non, je veux juste utiliser", mint: 1, ubuntu: 1 },
                    { text: "Je ne sais pas", ubuntu: 1, mint: 1 }
                ]
            },
            {
                id: 19,
                question: "Quel type de support recherchez-vous ?",
                options: [
                    { text: "Documentation complète", ubuntu: 1, debian: 1 },
                    { text: "Support communautaire actif", ubuntu: 1, fedora: 1 },
                    { text: "Support professionnel", centos: 1, debian: 1 },
                    { text: "Je me débrouille", arch: 1, kali: 1 }
                ]
            },
            {
                id: 20,
                question: "Quelle est votre philosophie concernant les logiciels ?",
                options: [
                    { text: "Logiciels libres uniquement", debian: 1, fedora: 1 },
                    { text: "Logiciels libres de préférence", ubuntu: 1, mint: 1 },
                    { text: "Peu importe, je veux que ça marche", mint: 1, ubuntu: 1 },
                    { text: "Outils spécialisés", kali: 1 }
                ]
            }
        ];
    }

    startQuiz(userInfo) {
        this.userInfo = userInfo;
        this.currentQuestion = 0;
        this.answers = {};
        this.resetScores();
        this.showQuestion();
    }

    resetScores() {
        Object.keys(this.distributions).forEach(key => {
            this.distributions[key].score = 0;
        });
    }

    showQuestion() {
        const question = this.questions[this.currentQuestion];
        const quizContainer = document.getElementById('quiz-container');
        
        quizContainer.innerHTML = `
            <div class="quiz-question">
                <div class="quiz-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${((this.currentQuestion + 1) / this.questions.length) * 100}%"></div>
                    </div>
                    <p class="progress-text">Question ${this.currentQuestion + 1} sur ${this.questions.length}</p>
                </div>
                <h2 class="question-title">${question.question}</h2>
                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <button class="quiz-option" data-index="${index}">
                            ${option.text}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;

        // Ajouter les événements
        document.querySelectorAll('.quiz-option').forEach(button => {
            button.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.selectAnswer(question.id, index);
            });
        });
    }

    selectAnswer(questionId, optionIndex) {
        const question = this.questions[this.currentQuestion];
        const selectedOption = question.options[optionIndex];
        
        // Enregistrer la réponse
        this.answers[questionId] = optionIndex;
        
        // Ajouter les scores
        Object.keys(selectedOption).forEach(key => {
            if (key !== 'text' && this.distributions[key]) {
                this.distributions[key].score += selectedOption[key];
            }
        });

        // Passer à la question suivante
        this.currentQuestion++;
        
        if (this.currentQuestion < this.questions.length) {
            setTimeout(() => this.showQuestion(), 300);
        } else {
            setTimeout(() => this.showResults(), 500);
        }
    }

    showResults() {
        // Trouver la distribution avec le score le plus élevé
        let maxScore = 0;
        let recommendedDist = null;
        
        Object.keys(this.distributions).forEach(key => {
            if (this.distributions[key].score > maxScore) {
                maxScore = this.distributions[key].score;
                recommendedDist = this.distributions[key];
            }
        });

        // Calculer le score maximum théorique pour le pourcentage
        const sortedScores = Object.values(this.distributions)
            .map(d => d.score)
            .sort((a, b) => b - a);
        const totalMaxScore = sortedScores[0] + sortedScores[1]; // Approximation pour le pourcentage

        const quizContainer = document.getElementById('quiz-container');
        quizContainer.innerHTML = `
            <div class="quiz-results">
                <div class="result-icon">${recommendedDist.icon}</div>
                <h2 class="result-title">Votre Distribution Recommandée</h2>
                <h3 class="result-distribution">${recommendedDist.name}</h3>
                <p class="result-description">${recommendedDist.description}</p>
                
                <div class="score-explanation">
                    <h4>📊 Comment sont calculés les scores ?</h4>
                    <p class="explanation-text">
                        Chaque réponse que vous avez donnée attribue <strong>1 point</strong> aux différentes distributions Linux mentionnées dans votre choix.
                        <br><br>
                        <strong>Exemple :</strong> Si vous avez répondu "Débutant complet" à la question sur votre niveau, cela donne :
                        <ul class="example-list">
                            <li>🐧 Ubuntu : <strong>1 point</strong></li>
                            <li>🌿 Linux Mint : <strong>1 point</strong></li>
                            <li>🛡️ Debian : <strong>1 point</strong></li>
                        </ul>
                        Après <strong>20 questions</strong>, les points sont additionnés pour chaque distribution. La distribution avec le <strong>score le plus élevé</strong> vous est recommandée.
                        <br><br>
                        <strong>Score maximum possible :</strong> 20 points (si une distribution est mentionnée dans toutes vos réponses).
                    </p>
                </div>

                <div class="result-scores">
                    <h4>Scores par distribution (sur 20 questions) :</h4>
                    ${Object.values(this.distributions)
                        .sort((a, b) => b.score - a.score)
                        .map(dist => {
                            const percentage = maxScore > 0 ? Math.round((dist.score / maxScore) * 100) : 0;
                            const isRecommended = dist.name === recommendedDist.name;
                            return `
                            <div class="score-item ${isRecommended ? 'recommended' : ''}">
                                <div class="score-info">
                                    <span class="score-name">${dist.icon} ${dist.name}</span>
                                    <div class="score-bar-container">
                                        <div class="score-bar" style="width: ${percentage}%"></div>
                                    </div>
                                </div>
                                <div class="score-right">
                                    <span class="score-value">${dist.score} pts</span>
                                    ${isRecommended ? `
                                        <a href="${dist.documentation}" target="_blank" rel="noopener noreferrer" class="btn-docs">
                                            📚 Documentation
                                        </a>
                                    ` : ''}
                                </div>
                            </div>
                        `;
                        }).join('')}
                    <p class="score-note">💡 Score maximum possible : 20 points (si une distribution est mentionnée dans toutes vos réponses)</p>
                </div>
                <div class="result-actions">
                    <a href="${recommendedDist.documentation}" target="_blank" rel="noopener noreferrer" class="btn-docs-primary">
                        📚 Voir la Documentation Officielle de ${recommendedDist.name}
                    </a>
                    <button class="btn-primary" onclick="quiz.restartQuiz()">Refaire le quiz</button>
                    <button class="btn-secondary" onclick="quiz.closeQuiz()">Fermer</button>
                </div>
            </div>
        `;
    }

    restartQuiz() {
        this.currentQuestion = 0;
        this.answers = {};
        this.resetScores();
        this.showQuestion();
    }

    closeQuiz() {
        document.getElementById('quiz-modal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Initialiser le quiz
const quiz = new LinuxQuiz();

// Fonctions pour gérer le quiz
function openQuiz() {
    const modal = document.getElementById('quiz-modal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        showUserForm();
    } else {
        console.error('❌ Erreur: Le modal quiz n\'a pas été trouvé');
    }
}

function showUserForm() {
    const formContainer = document.getElementById('user-form-container');
    const quizContainer = document.getElementById('quiz-container');
    if (formContainer && quizContainer) {
        formContainer.style.display = 'flex';
        quizContainer.style.display = 'none';
    }
}

function startQuizFromForm() {
    const nomInput = document.getElementById('user-nom');
    const prenomInput = document.getElementById('user-prenom');
    
    if (!nomInput || !prenomInput) {
        console.error('❌ Erreur: Les champs du formulaire n\'ont pas été trouvés');
        return;
    }
    
    const nom = nomInput.value.trim();
    const prenom = prenomInput.value.trim();
    
    if (!nom || !prenom) {
        alert('Veuillez remplir tous les champs');
        return;
    }
    
    const formContainer = document.getElementById('user-form-container');
    const quizContainer = document.getElementById('quiz-container');
    
    if (formContainer && quizContainer) {
        formContainer.style.display = 'none';
        quizContainer.style.display = 'block';
        quiz.startQuiz({ nom, prenom });
    }
}

function closeQuizModal() {
    const modal = document.getElementById('quiz-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Initialiser les event listeners après le chargement du DOM
function initQuizEventListeners() {
    // Bouton pour ouvrir le quiz
    const openQuizBtn = document.getElementById('open-quiz-btn');
    if (openQuizBtn) {
        openQuizBtn.addEventListener('click', openQuiz);
    } else {
        console.warn('⚠️ Bouton "open-quiz-btn" non trouvé');
    }
    
    // Bouton pour fermer le quiz
    const closeQuizBtn = document.getElementById('close-quiz-btn');
    if (closeQuizBtn) {
        closeQuizBtn.addEventListener('click', closeQuizModal);
    } else {
        console.warn('⚠️ Bouton "close-quiz-btn" non trouvé');
    }
    
    // Bouton pour démarrer le quiz depuis le formulaire
    const startQuizBtn = document.getElementById('start-quiz-btn');
    if (startQuizBtn) {
        startQuizBtn.addEventListener('click', startQuizFromForm);
    } else {
        console.warn('⚠️ Bouton "start-quiz-btn" non trouvé');
    }
}

// Attendre que le DOM soit chargé
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initQuizEventListeners);
} else {
    // Le DOM est déjà chargé
    initQuizEventListeners();
}

// Exposer les fonctions globalement IMMÉDIATEMENT pour éviter les erreurs
// Ceci doit être fait avant que le DOM soit chargé pour éviter les erreurs
window.openQuiz = openQuiz;
window.closeQuizModal = closeQuizModal;
window.startQuizFromForm = startQuizFromForm;
window.showUserForm = showUserForm;

// Vérification que le script est bien chargé
console.log('✅ quiz.js chargé avec succès');
console.log('✅ openQuiz disponible:', typeof window.openQuiz === 'function');


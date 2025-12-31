// Chatbot JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // DOM Elements
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotContainer = document.getElementById('chatbotContainer');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');
    const quickActions = document.querySelectorAll('.quick-action');
    
    // Chatbot State
    let isChatbotOpen = false;
    let messageHistory = [];
    
    // Base de connaissances du chatbot
    const knowledgeBase = {
        // Programme
        programme: {
            patterns: ['programme', 'projet', 'engagements', 'propositions', 'que proposes-tu', 'que proposez-vous'],
            responses: [
                "Mon programme se structure en 6 engagements :<br>" +
                "1. <strong>Communication renforcée</strong> : Canal officiel d'informations et réunions mensuelles<br>" +
                "2. <strong>Cadre académique amélioré</strong> : Tutorat, ateliers pratiques et suivi pédagogique<br>" +
                "3. <strong>Vie étudiante active</strong> : Activités socio-culturelles et événements tech<br>" +
                "4. <strong>Accueil des nouveaux</strong> : Programme structuré d'accompagnement<br>" +
                "5. <strong>Gestion transparente</strong> : Rapports trimestriels et consultation permanente<br>" +
                "6. <strong>Représentation active</strong> : Défense diplomatique des intérêts étudiants<br>" +
                "<br>Quel point vous intéresse particulièrement ?"
            ]
        },
        
        communication: {
            patterns: ['communication', 'informations', 'transparence', 'réunions', 'canal'],
            responses: [
                "Pour la communication, je propose :<br>" +
                "• Un <strong>canal officiel d'informations</strong> (WhatsApp/Email) pour toutes les annonces importantes<br>" +
                "• Des <strong>réunions mensuelles</strong> entre la présidence étudiante et l'administration<br>" +
                "• Un <strong>compte-rendu systématique</strong> de chaque réunion diffusé à tous les étudiants<br>" +
                "• Une <strong>boîte à suggestions</strong> numérique accessible 24h/24<br>" +
                "<br>L'objectif : zéro rumeur, 100% d'informations vérifiées !"
            ]
        },
        
        academique: {
            patterns: ['académique', 'cours', 'tutorat', 'études', 'difficultés', 'professeurs'],
            responses: [
                "Pour améliorer le cadre académique :<br>" +
                "• <strong>Sessions de tutorat</strong> organisées par les meilleurs étudiants de chaque filière<br>" +
                "• <strong>Ateliers pratiques</strong> avec des professionnels du numérique en partenariat avec des entreprises<br>" +
                "• <strong>Suivi personnalisé</strong> des difficultés pédagogiques avec mise en place de solutions adaptées<br>" +
                "• Création d'une <strong>médiathèque en ligne</strong> avec ressources pédagogiques<br>" +
                "<br>Votre réussite est ma priorité !"
            ]
        },
        
        'vie-etudiante': {
            patterns: ['vie étudiante', 'activités', 'événements', 'loisirs', 'sport', 'culture'],
            responses: [
                "Pour une vie étudiante épanouie :<br>" +
                "• <strong>Activités socio-culturelles</strong> : Concerts, expositions, tournois sportifs<br>" +
                "• <strong>Événements technologiques</strong> : Hackathons, conférences tech, workshops coding<br>" +
                "• <strong>Comité bien-être</strong> : Groupe d'entraide, méditation, gestion du stress<br>" +
                "• <strong>Partenariats</strong> : Réductions dans les commerces locaux, accès à des infrastructures sportives<br>" +
                "<br>L'ISI ne sera pas seulement un lieu d'études, mais un lieu de vie !"
            ]
        },
        
        accueil: {
            patterns: ['accueil', 'nouveaux', 'nouveaux étudiants', 'première année', 'parrainage'],
            responses: [
                "Pour l'accueil des nouveaux étudiants :<br>" +
                "• <strong>Programme de parrainage</strong> : Chaque nouvel étudiant est jumelé avec un ancien<br>" +
                "• <strong>Semaine d'intégration</strong> : Activités de team-building et découverte du campus<br>" +
                "• <strong>Guide du nouvel étudiant</strong> : Manuel complet avec toutes les infos pratiques<br>" +
                "• <strong>Suivi individualisé</strong> : Points réguliers pendant les 3 premiers mois<br>" +
                "<br>Personne ne se sentira perdu à l'ISI !"
            ]
        },
        
        vote: {
            patterns: ['voter', 'élections', 'comment voter', 'processus', 'bureau de vote'],
            responses: [
                "Pour voter pour Idrissa :<br>" +
                "1. Rendez-vous au <strong>bureau de vote</strong> le jour des élections<br>" +
                "2. Présentez votre <strong>carte d'étudiant</strong><br>" +
                "3. Recevez votre <strong>bulletin de vote</strong><br>" +
                "4. Cochez la case <strong>IDRISSA CAMARA</strong><br>" +
                "5. Glissez dans l'urne<br>" +
                "<br>Les élections auront lieu du 15 au 17 juin 2024. N'oubliez pas votre pièce d'identité !"
            ]
        },
        
        contact: {
            patterns: ['contacter', 'rencontrer', 'téléphone', 'email', 'adresse', 'où te trouver'],
            responses: [
                "Vous pouvez me contacter :<br>" +
                "• <strong>Email</strong> : contact@idrissa-camara.isi.sn<br>" +
                "• <strong>Téléphone</strong> : +221 77 123 45 67<br>" +
                "• <strong>Bureau de campagne</strong> : Bâtiment A, salle 203 (ISI Ziguinchor)<br>" +
                "• <strong>Réseaux sociaux</strong> : Facebook, Instagram, WhatsApp (liens dans le footer)<br>" +
                "<br>Je suis disponible pour discuter avec vous sur le campus tous les jours de 12h à 14h !"
            ]
        },
        
        idrissa: {
            patterns: ['qui es-tu', 'idrissa', 'présentation', 'parcours', 'réseau informatique'],
            responses: [
                "Je suis <strong>Idrissa Camara</strong>, étudiant en 2ème année de Réseau Informatique à l'ISI Ziguinchor.<br>" +
                "<br>Passionné par la technologie et l'organisation, je me présente à la présidence des étudiants avec la conviction que nous pouvons :<br>" +
                "• Améliorer significativement notre cadre d'études<br>" +
                "• Renforcer le dialogue avec l'administration<br>" +
                "• Créer une vraie communauté étudiante<br>" +
                "<br>Mon slogan : <em>\"Une présidence d'écoute et d'action\"</em>"
            ]
        },
        
        motivation: {
            patterns: ['motivation', 'pourquoi', 'raisons', 'pourquoi te présenter'],
            responses: [
                "Je me présente avec la conviction que la présidence des étudiants est un poste de <strong>responsabilité et d'intégrité</strong>.<br>" +
                "<br>Mon objectif est d'apporter une dynamique nouvelle fondée sur :<br>" +
                "• La <strong>rigueur</strong> dans la gestion<br>" +
                "• La <strong>transparence</strong> dans les actions<br>" +
                "• L'<strong>écoute</strong> permanente des étudiants<br>" +
                "<br>Motivé par l'amélioration du cadre étudiant et le renforcement des liens avec l'administration, je souhaite mettre mes compétences et mon engagement au service de l'ISI."
            ]
        },
        
        salutations: {
            patterns: ['bonjour', 'salut', 'coucou', 'hello', 'hi', 'salam'],
            responses: [
                "Bonjour ! Je suis AssistentISI, l'assistant de campagne d'Idrissa Camara. 👋<br>Comment puis-je vous informer sur son programme aujourd'hui ?",
                "Salutations ! Je suis là pour répondre à toutes vos questions sur la campagne d'Idrissa. 😊<br>De quoi souhaitez-vous parler ?"
            ]
        },
        
        remerciements: {
            patterns: ['merci', 'thanks', 'j\'aime', 'super', 'génial'],
            responses: [
                "Avec plaisir ! N'hésitez pas si vous avez d'autres questions. 😊",
                "Je suis content d'avoir pu vous aider ! N'oubliez pas de voter Idrissa ! ✌️"
            ]
        },
        
        defaut: {
            responses: [
                "Je ne suis pas sûr de comprendre votre question. Pouvez-vous la reformuler ?<br>Sinon, voici ce dont je peux vous parler :<br>" +
                "• Le programme complet d'Idrissa<br>" +
                "• Comment voter aux élections<br>" +
                "• Les contacts de la campagne<br>" +
                "• Les événements à venir<br>" +
                "• Le parcours d'Idrissa"
            ]
        }
    };
    
    // Initialize chatbot
    function initChatbot() {
        // Load message history from localStorage
        const savedHistory = localStorage.getItem('chatbotHistory');
        if (savedHistory) {
            messageHistory = JSON.parse(savedHistory);
            messageHistory.forEach(msg => displayMessage(msg.text, msg.sender, false));
        } else {
            // Welcome message
            setTimeout(() => {
                addBotMessage("Bonjour ! Je suis AssistentISI, l'assistant de campagne d'Idrissa Camara. 👋<br>Je peux vous parler de son programme, de son parcours, ou vous dire comment le soutenir. De quoi souhaitez-vous discuter ?");
            }, 1000);
        }
        
        // Scroll to bottom of messages
        scrollToBottom();
    }
    
    // Toggle chatbot visibility
    chatbotToggle.addEventListener('click', function() {
        isChatbotOpen = !isChatbotOpen;
        chatbotContainer.classList.toggle('active', isChatbotOpen);
        
        if (isChatbotOpen) {
            chatbotInput.focus();
            // Mark notifications as read
            document.querySelector('.notification-dot').style.display = 'none';
        }
    });
    
    chatbotClose.addEventListener('click', function() {
        isChatbotOpen = false;
        chatbotContainer.classList.remove('active');
    });
    
    // Send message function
    function sendMessage() {
        const message = chatbotInput.value.trim();
        
        if (message) {
            // Add user message
            addUserMessage(message);
            
            // Clear input
            chatbotInput.value = '';
            
            // Process and respond
            setTimeout(() => {
                processMessage(message);
            }, 500);
        }
    }
    
    // Send message on button click
    chatbotSend.addEventListener('click', sendMessage);
    
    // Send message on Enter key
    chatbotInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Quick actions
    quickActions.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            
            let message = '';
            switch(action) {
                case 'programme':
                    message = "Peux-tu me présenter le programme d'Idrissa ?";
                    break;
                case 'vote':
                    message = "Comment voter pour Idrissa ?";
                    break;
                case 'contact':
                    message = "Comment contacter Idrissa ?";
                    break;
                case 'events':
                    message = "Quels sont les prochains événements de campagne ?";
                    break;
            }
            
            addUserMessage(message);
            setTimeout(() => {
                processMessage(message);
            }, 500);
        });
    });
    
    // Add user message to chat
    function addUserMessage(text) {
        displayMessage(text, 'user');
        saveMessage(text, 'user');
    }
    
    // Add bot message to chat
    function addBotMessage(text) {
        displayMessage(text, 'bot');
        saveMessage(text, 'bot');
    }
    
    // Display message in chat
    function displayMessage(text, sender, animate = true) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            ${text}
            <span class="message-time">${time}</span>
        `;
        
        if (animate) {
            messageDiv.style.opacity = '0';
            messageDiv.style.transform = 'translateY(10px)';
        }
        
        chatbotMessages.appendChild(messageDiv);
        
        if (animate) {
            setTimeout(() => {
                messageDiv.style.transition = 'opacity 0.3s, transform 0.3s';
                messageDiv.style.opacity = '1';
                messageDiv.style.transform = 'translateY(0)';
            }, 10);
        }
        
        scrollToBottom();
    }
    
    // Show typing indicator
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.id = 'typingIndicator';
        
        typingDiv.innerHTML = `
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;
        
        chatbotMessages.appendChild(typingDiv);
        scrollToBottom();
    }
    
    // Hide typing indicator
    function hideTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    // Save message to history
    function saveMessage(text, sender) {
        messageHistory.push({
            text: text,
            sender: sender,
            timestamp: new Date().toISOString()
        });
        
        // Keep only last 50 messages
        if (messageHistory.length > 50) {
            messageHistory = messageHistory.slice(-50);
        }
        
        // Save to localStorage
        localStorage.setItem('chatbotHistory', JSON.stringify(messageHistory));
    }
    
    // Process user message and generate response
    function processMessage(message) {
        const lowerMessage = message.toLowerCase();
        
        // Show typing indicator
        showTypingIndicator();
        
        // Simulate processing time
        setTimeout(() => {
            hideTypingIndicator();
            
            let response = '';
            let matched = false;
            
            // Check each category
            for (const category in knowledgeBase) {
                if (category !== 'defaut') {
                    const patterns = knowledgeBase[category].patterns || [];
                    
                    for (const pattern of patterns) {
                        if (lowerMessage.includes(pattern.toLowerCase())) {
                            const responses = knowledgeBase[category].responses;
                            response = responses[Math.floor(Math.random() * responses.length)];
                            matched = true;
                            break;
                        }
                    }
                    
                    if (matched) break;
                }
            }
            
            // If no match, use default response
            if (!matched) {
                const defaultResponses = knowledgeBase.defaut.responses;
                response = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
            }
            
            // Add bot response
            addBotMessage(response);
            
            // Show notification dot if chat is closed
            if (!isChatbotOpen) {
                document.querySelector('.notification-dot').style.display = 'block';
            }
        }, 1000 + Math.random() * 1000);
    }
    
    // Scroll to bottom of messages
    function scrollToBottom() {
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
    
    // Initialize chatbot when page loads
    initChatbot();
});
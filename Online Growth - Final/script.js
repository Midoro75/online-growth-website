// =========================================================
// OBJET CONTENANT TOUTES LES TRADUCTIONS DU SITE
// =========================================================
const translations = {
    // --- (Votre objet de traduction complet) ---
    'fr': {
        // --- GÉNÉRAL (HEAD, NAV, FOOTER) ---
        'page-title-index': 'Online Growth | Votre Site Sur-Mesure Haut de Gamme. Accessible.',
        'page-title-creation': 'Online Growth | Nos Services de Création de Site Sur-Mesure',
        'page-title-maintenance': "Online Growth | Services d'Évolution et d'Amélioration",
        'page-title-devis': 'Online Growth | Demande de Devis Personnalisé',
        'page-title-faq': 'Online Growth | FAQ - Questions Fréquentes',

        'nav-accueil': 'Accueil',
        'nav-creation': 'Création de Site',
        'nav-maintenance': 'Évolution & Amélioration',
        'nav-faq': 'FAQ',
        'nav-devis': 'Devis Gratuit',

        'footer-copyright': '&copy; 2025 Online Growth.',
        'footer-copy': 'Tous droits réservés.',
        'footer-legal': 'Mentions Légales',

        // --- PAGE D'ACCUEIL (index.html) ---
        'hero-tagline': 'Expertise Web Française 100% Sur-Mesure',
        'hero-title-1': 'Votre Site Haut de Gamme.',
        'hero-title-2': 'Accessible.',
        'hero-subtitle': 'Nous numérisons les PME avec des solutions personnalisées, performantes et au meilleur prix du marché.',
        'cta-devis': 'Demander un Devis Gratuit 🚀',

        'usp-titre-1': ' Le Sur-Mesure',
        'usp-texte-1': "Chaque projet est unique. Nous ne travaillons qu'avec des solutions 100% personnalisées, conçues pour vos objectifs spécifiques, sans modèle préfabriqué.",
        'usp-titre-2': ' Le Prix Repensé',
        'usp-texte-2': "Grâce à notre structure allégée, nous offrons une qualité d'agence à des tarifs plus justes et plus abordables pour votre croissance.",
        'usp-titre-3': "🇫🇷 L'Expertise Locale",
        'usp-texte-3': "Un seul interlocuteur, basé en France. Simplicité, clarté et réactivité pour un partenariat numérique solide et de confiance.",
        
        'section-services': 'Nos Solutions Numériques',
        'card-vitrine-h4': 'Sites Vitrine',
        'card-vitrine-p': "Créez votre présence en ligne professionnelle et crédible. L'outil indispensable pour rassurer vos clients.",
        'card-portfolio-h4': 'Portfolios Impactants',
        'card-portfolio-p': 'Mettez en lumière vos travaux, votre art ou vos réalisations avec une plateforme visuellement optimisée et fluide.',
        'card-ecommerce-h4': 'Plateformes E-commerce',
        'card-ecommerce-p': 'Lancez votre activité de vente en ligne. Gestion des paiements, stocks et expérience utilisateur optimisée.',
        'card-link-more': 'En savoir plus →',

        'cta-final-title': 'Prêt à transformer votre entreprise ?',
        'cta-final-text': 'Le digital de haute qualité est désormais à la portée de votre PME. Ne payez plus le prix fort.',
        'cta-start-project': 'Démarrer Mon Projet',

        // --- PAGE CRÉATION (creation.html) ---
        'creation-title': 'Création de Site Web 100% Sur-Mesure',
        'creation-intro-text': "L'approche Online Growth est simple : pas de modèles, pas de limites. Nous construisons chaque plateforme de A à Z en fonction de votre image de marque et de vos objectifs commerciaux. Une expertise française accessible.",
        'process-step-1': '1. Brief & Stratégie',
        'process-step-2': '2. Design & Maquette',
        'process-step-3': '3. Développement Sur-Mesure',
        'process-step-4': '4. Lancement & Suivi',
        
        'vitrine-h3': 'Sites Vitrine Professionnels',
        'vitrine-desc': "Idéal pour les PME, artisans et indépendants qui souhaitent établir une présence en ligne solide et crédible. Votre site vitrine est votre carte de visite numérique, essentielle pour la **confiance** et la **crédibilité**.",
        'vitrine-feat-1': 'Design moderne et responsif (adapté mobile/tablette).',
        'vitrine-feat-2': "Optimisation des performances et rapidité de chargement.",
        'vitrine-feat-3': "Intégration de formulaires de contact avancés et de cartes interactives.",
        'vitrine-feat-4': "Conception axée sur la conversion et l'acquisition de leads.",
        'cta-vitrine': 'Démarrer mon Site Vitrine',

        'portfolio-h3': 'Portfolios et Galeries Impactantes',
        'portfolio-desc': "Vous êtes artiste, photographe, architecte ou agence ? Mettez votre travail au premier plan. Nous concevons des portfolios qui subliment vos réalisations et offrent une expérience utilisateur fluide.",
        'portfolio-feat-1': 'Système de galerie dynamique et navigation intuitive.',
        'portfolio-feat-2': 'Design minimaliste centré sur le contenu visuel.',
        'portfolio-feat-3': "Vitesse d'affichage des images optimisée.",
        'portfolio-feat-4': "Fonctionnalités spécifiques (filtres, catégories, études de cas détaillées).",
        'cta-portfolio': 'Créer mon Portfolio',
        
        'ecommerce-h3': 'Plateformes E-commerce Performantes',
        'ecommerce-desc': "Lancez-vous ou faites évoluer votre boutique en ligne. Que ce soit avec WooCommerce, Shopify ou une solution sur mesure, nous créons un système de vente efficace et facile à gérer.",
        'ecommerce-feat-1': "Conception d'une expérience d'achat (UX) optimisée.",
        'ecommerce-feat-2': 'Intégration de systèmes de paiement sécurisés (Stripe, PayPal, etc.).',
        'ecommerce-feat-3': 'Gestion avancée des produits, stocks et commandes.',
        'ecommerce-feat-4': 'Fonctionnalités de fidélisation (paniers abandonnés, promotions).',
        'cta-ecommerce': 'Lancer mon E-commerce',

        // --- PAGE MAINTENANCE (maintenance.html) ---
        'evolution-title': 'Maintenance = Évolution de Votre Plateforme',
        'evolution-intro-text': "Votre site web n'est pas statique, il doit grandir avec votre entreprise. Chez Online Growth, notre service d'évolution est centré sur l'ajout de **nouvelles fonctionnalités**, l'**optimisation de la performance** et la **préparation de votre croissance future**.",
        
        'evolution-point-1-h3': ' Optimisation de la Performance',
        'evolution-point-1-p': 'Nous analysons la vitesse de chargement et l\'efficacité du code pour garantir une expérience utilisateur (UX) optimale et un meilleur référencement Google.',
        'evolution-point-2-h3': ' Développement de Fonctionnalités',
        'evolution-point-2-p': "Votre PME a besoin d'un nouveau module de réservation, d'une connexion API, ou d'une section blog ? Nous développons ces ajouts sur mesure.",
        'evolution-point-3-h3': ' Mises à Jour et Évolution Technique',
        'evolution-point-3-p': 'Nous assurons que votre plateforme utilise les technologies les plus récentes pour rester compatible et évolutive, sans interruption de service.',
        
        'security-note-h4': 'Note Importante sur la Sécurité :',
        'security-note-p': "Afin de vous garantir les prix les plus justes, Online Growth se concentre sur le **développement** et l'**évolution**. La **sécurité et les sauvegardes** de votre site doivent être gérées directement par votre hébergeur (solution la plus efficace). Nous vous conseillerons les meilleures pratiques.",
        'cta-evolution': 'Demander une Évolution de Mon Site',

        // --- PAGE DEVIS (devis.html) ---
        'devis-title': 'Obtenez Votre Devis Sur-Mesure',
        'devis-intro-text': "Décrivez-nous votre projet en quelques étapes. Nous vous répondrons par e-mail avec une estimation détaillée, souvent **inférieure aux prix du marché**, sous 48h.",
        
        'form-label-nom': 'Nom :',
        'form-label-prenom': 'Prénom :',
        'form-label-entreprise': "Nom de l'entreprise :",
        'form-label-email': 'Adresse E-mail :',
        'form-label-telephone': 'Numéro de téléphone :',
        'form-label-type-site': 'Type de site à créer :',
        'form-label-commentaires': 'Commentaires (Décrivez votre projet, vos besoins spécifiques et votre budget indicatif) :',
        
        'form-option-select': 'Sélectionnez un type...',
        'form-option-vitrine': 'Site Vitrine (Présence simple)',
        'form-option-portfolio': 'Portfolio (Mise en avant visuelle)',
        'form-option-ecommerce': 'E-commerce (Vente en ligne)',
        'form-option-autre': 'Autre (Précisez dans les commentaires)',

        'form-button-submit': 'Envoyer Ma Demande de Devis',
        'form-disclaimer': '* Champs obligatoires.',

        // --- PAGE FAQ (faq.html) ---
        'faq-title': 'Vos Questions, Nos Réponses',

        'faq-q1': 'Comment proposez-vous des prix inférieurs au marché pour du travail sur mesure ?',
        'faq-a1': "Notre modèle est optimisé. En tant qu'expert travaillant en solo, je n'ai pas les frais de structure (locaux, personnel administratif, marketing intensif) qu'engendrent les agences. Je me concentre uniquement sur la production de **code et de design haut de gamme** et je répercute cette économie directement sur le prix final pour mes clients PME.",
        
        'faq-q2': 'Quel est le délai typique pour la création d\'un site vitrine ?',
        'faq-a2': "Cela dépend de la complexité, mais pour un site vitrine standard (5 à 8 pages) sur mesure, comptez généralement entre **4 et 6 semaines** à partir de la validation de la maquette. Les projets E-commerce sont plus longs (8-12 semaines). Une estimation précise vous sera donnée lors du devis.",
        
        'faq-q3': 'Assurez-vous la maintenance de sécurité après la livraison ?',
        'faq-a3': "Non. Pour maintenir des prix bas, je me concentre sur la création et l'évolution. La **sécurité et les sauvegardes** sont aujourd'hui gérées plus efficacement et à moindre coût par des solutions d'hébergement professionnelles. Je vous fournirai des recommandations claires sur les hébergeurs proposant ces services.",
        
        'faq-q4': 'Le prix inclut-il l\'hébergement et le nom de domaine ?',
        'faq-a4': "Non, ces coûts sont gérés par vous, mais sont souvent très abordables (environ 50 à 100€ par an). Mon devis couvrira uniquement la **conception, le design et le développement du site**. Je vous assisterai lors de l'achat et de la configuration de ces services essentiels.",
        
        'faq-q5': 'Qui est mon interlocuteur si je travaille avec Online Growth ?',
        'faq-a5': "Vous travaillerez directement avec moi, l'unique développeur et concepteur. Cela garantit une communication **fluide**, une **réactivité** maximale et l'assurance que votre projet sera géré par la même personne, du brief initial au lancement final.",

        // NOUVEAU POUR LE FORMULAIRE FAQ
        'contact-faq-title': 'Vous avez une autre question ?',
        'contact-faq-subtitle': 'Remplissez ce formulaire et nous vous répondrons directement par e-mail sous 24h.',
        'contact-faq-question': 'Votre Question :*',
        'contact-faq-submit': 'Envoyer Ma Question',
        
        // --- PAGES LÉGALES (legal.html, cgv.html) ---
    'page-title-legal': 'Online Growth | Mentions Légales & Confidentialité',
    'page-title-cgv': 'Online Growth | Conditions Générales de Ventes (CGV)',

    'legal-title': 'Informations Légales',
    'legal-link-mentions': 'Mentions Légales',
    'legal-link-privacy': 'Politique de Confidentialité',
    'legal-link-cookies': 'Politique de Cookies',
    'legal-link-cgv': 'Conditions Générales de Ventes (CGV)',

    'mentions-title': 'Mentions Légales',
    'mentions-intro': "Conformément aux dispositions de l'article 6, III et 19 de la Loi n° 2004-575 du 21 juin 2004 pour la Confiance dans l'Économie Numérique (LCEN), les utilisateurs du site sont informés des éléments suivants :",
    'mentions-h4-owner': '1. Propriétaire du site',
    'mentions-owner-name': "Nom de l'entreprise : Online Growth",
    'mentions-owner-legalform': "Forme juridique : EI : KILL Maxime",
    'mentions-owner-siren': "Numéro SIREN : 992569590",
    'mentions-owner-address': "Adresse du siège social : 20 Avenue de la paix 92600 Asnières sur Seine",
    'mentions-owner-contact': "Contact e-mail : killmaxime77@gmail.com",
    'mentions-h4-hosting': '2. Hébergeur du site',
    'mentions-hosting-name': "Nom de l'hébergeur : [Nom de l'Hébergeur (ex: OVH, O2Switch, AWS)]",
    'mentions-hosting-address': "Adresse : [Adresse de l'Hébergeur]",
    'mentions-hosting-contact': "Téléphone : [Contact Téléphonique de l'Hébergeur]",
    
    'privacy-title': 'Politique de Confidentialité (RGPD)',
    'privacy-intro': "Online Growth s’engage à ce que la collecte et le traitement de vos données, effectués à partir du site, soient conformes au Règlement Général sur la Protection des Données (RGPD).",
    'privacy-h4-collected': '1. Données collectées',
    'privacy-collected-detail': "Les données personnelles recueillies (nom, e-mail, téléphone) via le formulaire de devis servent uniquement à la gestion de la relation commerciale et à l'établissement de devis. Elles ne sont pas transmises à des tiers sans votre consentement.",
    'privacy-h4-rights': '2. Vos droits',
    'privacy-rights-detail': "Vous disposez d'un droit d'accès, de rectification et de suppression des données vous concernant. Vous pouvez exercer ce droit en contactant Online Growth par e-mail à [Votre Adresse E-mail].",
    
    'cookies-title': 'Politique de Cookies',
    'cookies-intro': "Ce site utilise des cookies. Les cookies sont de petits fichiers texte placés sur votre appareil pour aider le site à fournir une meilleure expérience utilisateur.",
    'cookies-h4-usage': '1. Utilisation des cookies',
    'cookies-h4-usage-detail': "Nous utilisons des cookies analytiques (ex: Google Analytics) pour recueillir des informations anonymes sur la façon dont les visiteurs utilisent notre site. Cela nous aide à l'améliorer. Nous n'utilisons pas de cookies publicitaires.",
    'cookies-h4-management': '2. Gestion des cookies',
    'cookies-h4-management-detail': "Vous pouvez désactiver les cookies en ajustant les paramètres de votre navigateur. Veuillez noter que la désactivation des cookies peut affecter la fonctionnalité de ce site et de nombreux autres sites web que vous visitez.",

    'cgv-title': 'Conditions Générales de Ventes (CGV)',
    'cgv-h3-scope': "1. Objet et Champ d'application",
    'cgv-scope-detail': "Les présentes CGV s'appliquent à toutes les prestations de création et maintenance de sites web réalisées par Online Growth pour le compte de ses clients professionnels.",
    'cgv-h3-order': '2. Commande et Formation du Contrat',
    'cgv-order-detail': "La commande est validée par la signature du devis et le versement d'un acompte de 30-50% du montant total de la prestation. Le contrat est formé à la réception de ces deux éléments.",
    'cgv-h3-price': '3. Prix et Modalités de Paiement',
    'cgv-price-detail': "Les prix des prestations sont ceux fixés sur le devis. Les paiements s'effectuent par virement bancaire ou autres moyens convenus, selon les étapes définies (acompte, intermédiaire, solde à livraison).",
    'cgv-h3-responsibilities': "4. Responsabilités du Client et d'Online Growth",
    'cgv-responsibilities-detail': "Le Client est responsable de fournir les contenus (textes, images) dans les délais. Online Growth garantit la conformité du site aux spécifications du devis pendant une durée de 1 an après la livraison.",
    'cgv-h3-delivery': '5. Livraison et Recette',
    'cgv-delivery-detail': "La livraison est effectuée lorsque le site est mis en ligne ou transmis au client. Le client dispose de 14 jours pour signaler toute non-conformité (phase de recette).",
    'cgv-h3-litigation': '6. Loi Applicable et Litiges',
    'cgv-litigation-detail': "Les présentes CGV sont régies par la loi française. Tout litige sera porté devant les tribunaux compétents de Paris.",
    'cgv-date-update': 'Date de mise à jour : 14/10/2025',
    },

    'en': {
        // --- GENERAL (HEAD, NAV, FOOTER) ---
        'page-title-index': 'Online Growth | Your Custom High-End Website. Accessible.',
        'page-title-creation': 'Online Growth | Our Custom Website Creation Services',
        'page-title-maintenance': 'Online Growth | Evolution and Improvement Services',
        'page-title-devis': 'Online Growth | Request a Personalized Quote',
        'page-title-faq': 'Online Growth | FAQ - Frequently Asked Questions',

        'nav-accueil': 'Home',
        'nav-creation': 'Website Creation',
        'nav-maintenance': 'Evolution & Improvement',
        'nav-faq': 'FAQ',
        'nav-devis': 'Free Quote',

        'footer-copyright': '&copy; 2025 Online Growth.',
        'footer-copy': 'All rights reserved.',
        'footer-legal': 'Legal Notice',

        // --- HOME PAGE (index.html) ---
        'hero-tagline': '100% Custom French Web Expertise',
        'hero-title-1': 'Your High-End Website.',
        'hero-title-2': 'Accessible.',
        'hero-subtitle': 'We digitize SMEs with personalized, high-performance solutions at the best market price.',
        'cta-devis': 'Request a Free Quote 🚀',

        'usp-titre-1': ' Custom-Made',
        'usp-texte-1': "Every project is unique. We only work with 100% personalized solutions, designed for your specific goals, without prefabricated templates.",
        'usp-titre-2': ' Reworked Pricing',
        'usp-texte-2': "Thanks to our lean structure, we offer agency quality at fairer, more affordable rates for your growth.",
        'usp-titre-3': '🇫🇷 Local Expertise',
        'usp-texte-3': "A single point of contact, based in France. Simplicity, clarity, and responsiveness for a solid, trustworthy digital partnership.",
        
        'section-services': 'Our Digital Solutions',
        'card-vitrine-h4': 'Showcase Websites',
        'card-vitrine-p': "Create your professional and credible online presence. The essential tool for reassuring your clients.",
        'card-portfolio-h4': 'Impactful Portfolios',
        'card-portfolio-p': 'Highlight your work, art, or achievements with a visually optimized and smooth platform.',
        'card-ecommerce-h4': 'E-commerce Platforms',
        'card-ecommerce-p': 'Launch your online sales activity. Optimized payment, inventory, and user experience management.',
        'card-link-more': 'Learn more →',

        'cta-final-title': 'Ready to transform your business?',
        'cta-final-text': 'High-quality digital is now within reach of your SME. Stop paying high prices.',
        'cta-start-project': 'Start My Project',

        // --- CREATION PAGE (creation.html) ---
        'creation-title': '100% Custom Website Creation',
        'creation-intro-text': "The Online Growth approach is simple: no templates, no limits. We build every platform from A to Z according to your brand image and business goals. Accessible French expertise.",
        'process-step-1': '1. Brief & Strategy',
        'process-step-2': '2. Design & Mockup',
        'process-step-3': '3. Custom Development',
        'process-step-4': '4. Launch & Follow-up',
        
        'vitrine-h3': 'Professional Showcase Websites',
        'vitrine-desc': "Ideal for SMEs, artisans, and freelancers who want to establish a solid, credible online presence. Your showcase site is your digital business card, essential for **trust** and **credibility**.",
        'vitrine-feat-1': 'Modern and responsive design (mobile/tablet adapted).',
        'vitrine-feat-2': "Performance optimization and fast loading speed.",
        'vitrine-feat-3': "Integration of advanced contact forms and interactive maps.",
        'vitrine-feat-4': "Design focused on conversion and lead acquisition.",
        'cta-vitrine': 'Start my Showcase Website',

        'portfolio-h3': 'Impactful Portfolios and Galleries',
        'portfolio-desc': "Are you an artist, photographer, architect, or agency? Bring your work to the forefront. We design portfolios that showcase your achievements and offer a smooth user experience.",
        'portfolio-feat-1': 'Dynamic gallery system and intuitive navigation.',
        'portfolio-feat-2': 'Minimalist design focused on visual content.',
        'portfolio-feat-3': "Optimized image display speed.",
        'portfolio-feat-4': "Specific functionalities (filters, categories, detailed case studies).",
        'cta-portfolio': 'Create my Portfolio',
        
        'ecommerce-h3': 'High-Performance E-commerce Platforms',
        'ecommerce-desc': "Launch or scale your online store. Whether with WooCommerce, Shopify, or a custom solution, we create an efficient and easy-to-manage sales system.",
        'ecommerce-feat-1': "Design of an optimized purchasing experience (UX).",
        'ecommerce-feat-2': 'Integration of secure payment systems (Stripe, PayPal, etc.).',
        'ecommerce-feat-3': 'Advanced product, inventory, and order management.',
        'ecommerce-feat-4': 'Loyalty features (abandoned carts, promotions).',
        'cta-ecommerce': 'Launch my E-commerce',

        // --- MAINTENANCE PAGE (maintenance.html) ---
        'evolution-title': 'Maintenance = Platform Evolution',
        'evolution-intro-text': "Your website is not static; it must grow with your business. At Online Growth, our evolution service focuses on adding **new functionalities**, **performance optimization**, and **preparing for your future growth**.",
        
        'evolution-point-1-h3': ' Performance Optimization',
        'evolution-point-1-p': "We analyze loading speed and code efficiency to ensure an optimal user experience (UX) and better Google ranking.",
        'evolution-point-2-h3': ' Feature Development',
        'evolution-point-2-p': "Does your SME need a new booking module, an API connection, or a blog section? We develop these additions on a custom basis.",
        'evolution-point-3-h3': ' Technical Updates and Evolution',
        'evolution-point-3-p': 'We ensure your platform uses the latest technologies to remain compatible and scalable, without service interruption.',
        
        'security-note-h4': 'Important Note on Security:',
        'security-note-p': "To guarantee the fairest prices, Online Growth focuses on **development** and **evolution**. The **security and backup** of your site should be managed directly by your web host (the most effective solution). We will advise you on the best practices.",
        'cta-evolution': 'Request an Evolution for My Site',

        // --- QUOTE PAGE (devis.html) ---
        'devis-title': 'Get Your Custom Quote',
        'devis-intro-text': "Describe your project in a few steps. We will reply by email with a detailed estimate, often **lower than market prices**, within 48 hours.",
        
        'form-label-nom': 'Last Name:',
        'form-label-prenom': 'First Name:',
        'form-label-entreprise': 'Company Name:',
        'form-label-email': 'Email Address:',
        'form-label-telephone': 'Phone Number:',
        'form-label-type-site': 'Type of website to create:',
        'form-label-commentaires': 'Comments (Describe your project, specific needs, and indicative budget):',
        
        'form-option-select': 'Select a type...',
        'form-option-vitrine': 'Showcase Website (Simple Presence)',
        'form-option-portfolio': 'Portfolio (Visual Showcase)',
        'form-option-ecommerce': 'E-commerce (Online Sales)',
        'form-option-autre': 'Other (Specify in comments)',

        'form-button-submit': 'Send My Quote Request',
        'form-disclaimer': '* Required fields.',

        // --- FAQ PAGE (faq.html) ---
        'faq-title': 'Your Questions, Our Answers',

        'faq-q1': 'How can you offer below-market prices for custom work?',
        'faq-a1': "Our model is optimized. As a solo expert, I don't incur the overhead costs (offices, administrative staff, intensive marketing) that agencies do. I focus solely on producing **high-end code and design** and pass those savings directly on to my SME clients.",
        
        'faq-q2': 'What is the typical turnaround time for creating a showcase website?',
        'faq-a2': "It depends on complexity, but for a standard custom showcase site (5 to 8 pages), expect generally between **4 and 6 weeks** from mockup validation. E-commerce projects take longer (8-12 weeks). A precise estimate will be provided in the quote.",
        
        'faq-q3': 'Do you provide security maintenance after delivery?',
        'faq-a3': "No. To keep prices low, I focus on creation and evolution. **Security and backups** are managed more efficiently and cost-effectively today by professional hosting solutions. I will provide clear recommendations on hosts offering these services.",
        
        'faq-q4': 'Does the price include hosting and domain name?',
        'faq-a4': "No, these costs are managed by you, but are often very affordable (around €50 to €100 per year). My quote will cover only the **site conception, design, and development**. I will assist you with the purchase and configuration of these essential services.",
        
        'faq-q5': 'Who is my contact person if I work with Online Growth?',
        'faq-a5': "You will work directly with me, the sole developer and designer. This ensures **fluid communication**, maximum **responsiveness**, and the assurance that your project is handled by the same person, from the initial brief to the final launch.",

        // --- LEGAL PAGES (legal.html, cgv.html) ---
    'page-title-legal': 'Online Growth | Legal Notice & Privacy Policy',
    'page-title-cgv': 'Online Growth | General Terms and Conditions of Sale (GTC)',

    'legal-title': 'Legal Information',
    'legal-link-mentions': 'Legal Notice',
    'legal-link-privacy': 'Privacy Policy',
    'legal-link-cookies': 'Cookie Policy',
    'legal-link-cgv': 'General Terms of Sale (GTC)',

    'mentions-title': 'Legal Notice',
    'mentions-intro': "In accordance with the provisions of Article 6, III and 19 of Law No. 2004-575 of June 21, 2004 for Confidence in the Digital Economy (LCEN), users of the site are informed of the following:",
    'mentions-h4-owner': '1. Site Owner',
    'mentions-owner-name': "Company Name: Online Growth",
    'mentions-owner-legalform': "Legal form: EI : KILL Maxime",
    'mentions-owner-siren': "SIREN Number: 992569590",
    'mentions-owner-address': "Head office address: 20 Avenue de la paix 92600 Asnières sur Seine",
    'mentions-owner-contact': "Email contact: killmaxime77@gmail.com",
    'mentions-h4-hosting': '2. Site Host',
    'mentions-hosting-name': "Host name: [Host Name (e.g., OVH, O2Switch, AWS)]",
    'mentions-hosting-address': "Address: [Host Address]",
    'mentions-hosting-contact': "Phone: [Host Phone Contact]",
    
    'privacy-title': 'Privacy Policy (GDPR)',
    'privacy-intro': "Online Growth commits to ensuring that the collection and processing of your data, carried out from the site, comply with the General Data Protection Regulation (GDPR).",
    'privacy-h4-collected': '1. Data Collected',
    'privacy-collected-detail': "Personal data collected (name, email, phone) via the quote form are used solely for managing the commercial relationship and issuing quotes. They are not transmitted to third parties without your consent.",
    'privacy-h4-rights': '2. Your Rights',
    'privacy-rights-detail': "You have a right to access, rectify, and delete data concerning you. You can exercise this right by contacting Online Growth by email at [Your Email Address].",
    
    'cookies-title': 'Cookie Policy',
    'cookies-intro': "This site uses cookies. Cookies are small text files placed on your device to help the site provide a better user experience.",
    'cookies-h4-usage': '1. Use of Cookies',
    'cookies-h4-usage-detail': "We use analytical cookies (e.g., Google Analytics) to collect anonymous information about how visitors use our site. This helps us improve it. We do not use advertising cookies.",
    'cookies-h4-management': '2. Managing Cookies',
    'cookies-h4-management-detail': "You can disable cookies by adjusting your browser settings. Please note that disabling cookies may affect the functionality of this site and many other websites you visit.",

    'cgv-title': 'General Terms and Conditions of Sale (GTC)',
    'cgv-h3-scope': '1. Purpose and Scope',
    'cgv-scope-detail': "These GTC apply to all website creation and maintenance services provided by Online Growth on behalf of its professional clients.",
    'cgv-h3-order': '2. Order and Contract Formation',
    'cgv-order-detail': "The order is validated by the signing of the quote and the payment of a deposit of 30-50%  of the total service amount. The contract is formed upon receipt of both elements.",
    'cgv-h3-price': '3. Price and Payment Terms',
    'cgv-price-detail': "Service prices are those set out in the quote. Payments are made by bank transfer or other agreed methods, according to the defined stages (deposit, intermediate payment, balance upon delivery).",
    'cgv-h3-responsibilities': '4. Responsibilities of the Client and Online Growth',
    'cgv-responsibilities-detail': "The Client is responsible for providing content (text, images) within deadlines. Online Growth guarantees the site's conformity to the quote specifications for a period of 1 year after delivery.",
    'cgv-h3-delivery': '5. Delivery and Acceptance',
    'cgv-delivery-detail': "Delivery is completed when the site is launched online or transferred to the client. The client has 14 days to report any non-conformity (acceptance phase).",
    'cgv-h3-litigation': '6. Loi Applicable et Litiges',
    'cgv-litigation-detail': "These GTC are governed by French law. Any dispute will be brought before the competent courts of Paris.",
    'cgv-date-update': 'Date of update: 10/14/2025',

    }
};

// ----------------------------------------------------
// 🌟 MODIFICATION CLÉ POUR LA PERSISTANCE DE LANGUE 🌟
// Lit la langue enregistrée dans le localStorage ou utilise 'fr' par défaut.
const storedLang = localStorage.getItem('siteLang');
let currentLang = storedLang || 'fr';
// ----------------------------------------------------


/**
 * 1. FONCTION GLOBALE DE TRADUCTION
 */
function translatePage(lang) {
    const translationSet = translations[lang];
    if (!translationSet) return;

    document.title = translationSet[document.title.toLowerCase().replace(/[^a-z]/g, '-')] || document.title;
    
    document.querySelectorAll('[data-translate-key]').forEach(element => {
        const key = element.getAttribute('data-translate-key');
        if (translationSet[key]) {
            if (element.tagName === 'OPTION' && element.value !== "") {
                element.textContent = translationSet[key];
            } 
            else if (element.tagName === 'A' || element.tagName === 'BUTTON') {
                element.textContent = translationSet[key];
            } 
            else {
                element.innerHTML = translationSet[key];
            }
        }
    });
    
    document.documentElement.lang = lang;
    currentLang = lang;
    
    // 🌟 ENREGISTRE LA NOUVELLE LANGUE DANS LE LOCAL STORAGE
    localStorage.setItem('siteLang', lang);
}

/**
 * 2. FONCTION DU CLIC DE LANGUE
 */
function switchLanguage(targetElement, newLang) {
    const langSwitch = targetElement.parentNode;

    if (targetElement.classList.contains('lang-active')) {
        return; 
    }
    
    const currentlyActive = langSwitch.querySelector('.lang-active');
    if (currentlyActive) {
        currentlyActive.classList.remove('lang-active');
        currentlyActive.classList.add('lang-inactive');
    }

    targetElement.classList.add('lang-active');
    targetElement.classList.remove('lang-inactive');

    translatePage(newLang);
}

/**
 * 3. GESTION DE L'ACCORDÉON (FAQ)
 */
function setupFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        item.addEventListener('toggle', (event) => {
            const currentItem = event.target;

            if (currentItem.open) {
                faqItems.forEach(otherItem => {
                    if (otherItem !== currentItem && otherItem.open) {
                        otherItem.open = false;
                    }
                });
            }
        });
    });
}


// =========================================================
// 4. GESTION DES FORMULAIRES AVEC EMAILJS (CODE CRITIQUE - NON MODIFIÉ)
// =========================================================

// !!! VOS CLÉS EMAILJS SONT CI-DESSOUS !!!
const EMAILJS_PUBLIC_KEY = 'YCps10PE9n3ELhZeG'; 
const DEVIS_SERVICE_ID = 'service_cpkcazk'; 
const DEVIS_TEMPLATE_ID = 'template_c66n6ph'; 
const FAQ_TEMPLATE_ID = 'template_uml0vv8';     
// =========================================================

function sendEmail(form, serviceID, templateID) {
    const submitButton = form.querySelector('button[type="submit"]');
    
    const originalTextKey = submitButton.getAttribute('data-translate-key');
    // Utilise la langue persistante
    const originalText = translations[currentLang][originalTextKey] || submitButton.textContent;
    
    if (submitButton) {
        submitButton.textContent = 'Envoi en cours...';
        submitButton.disabled = true;
        
        emailjs.sendForm(serviceID, templateID, form)
            .then(function() {
                console.log('SUCCÈS !', 'Le message a été envoyé.');
                
                window.location.href = 'success.html'; 
                
            }, function(error) {
                console.log('ÉCHEC...', error);
                alert('Une erreur est survenue lors de l\'envoi. Veuillez réessayer plus tard. Erreur: ' + (error.text || error.toString()));
                
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                if (originalTextKey) {
                    translatePage(currentLang); 
                }
            });
    }
}

function setupEmailJSSubmission(formId, serviceID, templateID) {
    const form = document.getElementById(formId);
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); 
            sendEmail(this, serviceID, templateID);
        });
    }
}


// =========================================================
// 5. LANCEMENT DU CODE (DOMContentLoaded)
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // Initialisation FR/EN
    const langSwitch = document.querySelector('.language-switch');
    if (langSwitch) {
        langSwitch.querySelectorAll('a').forEach(a => {
            // Utilise currentLang qui détient la préférence du localStorage
            if (a.textContent.toLowerCase() === currentLang) { 
                a.classList.add('lang-active');
                a.classList.remove('lang-inactive');
            } else {
                a.classList.add('lang-inactive');
                a.classList.remove('lang-active');
            }
        });
    }

    setupFaqAccordion();

    // ----------------------------------------------------
    // INITIALISATION EMAILJS & FORMULAIRES
    // ----------------------------------------------------
    if (window.emailjs) { 
        try {
            emailjs.init(EMAILJS_PUBLIC_KEY);
            
            setupEmailJSSubmission('devis-form', DEVIS_SERVICE_ID, DEVIS_TEMPLATE_ID);
            setupEmailJSSubmission('faq-form', DEVIS_SERVICE_ID, FAQ_TEMPLATE_ID); 
            
        } catch (e) {
            console.error("Erreur lors de l'initialisation d'EmailJS. Vérifiez l'inclusion du SDK et vos IDs.", e);
        }
    } else {
        console.warn("Le SDK EmailJS n'a pas été chargé. Vérifiez l'inclusion dans le HTML.");
    }
    // ----------------------------------------------------
    
    // TRADUIT LA PAGE AVEC LA LANGUE PERSISTANTE
    translatePage(currentLang);
});
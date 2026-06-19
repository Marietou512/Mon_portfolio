import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  link?: string;
   github?: string; 
}

interface Skill {
  name: string;
  category: string;
}

interface Experience {
  poste: string;
  entreprise: string;
  lieu: string;
  periode: string;
  missions: string[];
  technologies: string[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  skillCategories = ['Frontend', 'Backend', 'Outils & Base de données'];

skills: Skill[] = [
  // Frontend
  { name: 'Angular', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'HTML/CSS', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  
  // Backend
  { name: 'Java Core', category: 'Backend' },
  { name: 'Spring Boot', category: 'Backend' },
  { name: 'Spring Security', category: 'Backend' },
  { name: 'Spring Data JPA', category: 'Backend' },
  { name: 'Hibernate', category: 'Backend' },
  { name: 'PHP', category: 'Backend' },
  { name: 'Python', category: 'Backend' },
   { name: 'Flask', category: 'Backend' },
  
  
  // Outils
  { name: 'PostgreSQL', category: 'Outils & Base de données' },
  { name: 'MySQL', category: 'Outils & Base de données' },
  { name: 'Docker', category: 'Outils & Base de données' },
  { name: 'Git', category: 'Outils & Base de données' },
  { name: 'Power BI', category: 'Outils & Base de données' },
  { name: 'UML', category: 'Outils & Base de données' },
  { name: 'Google analytics', category: 'Outils & Base de données' },
  { name: 'Tranformer', category: 'Outils & Base de données' },
  { name: 'PowerPlay', category: 'Outils & Base de données' },
  { name: 'Broker mosquitto', category: 'Outils & Base de données' },
  { name: 'FTP|FileZila', category: 'Outils & Base de données' },
  { name: 'Azure', category: 'Outils & Base de données' },
  { name: 'Spark', category: 'Outils & Base de données' }
];

  formations = [
    {
      titre: 'Master 2 MIAGE option ACSI',
      periode: 'Septembre 2025 - Septembre 2026',
      ecole: 'Institut des sciences du Digital Management et Cognition (IDMC)',
      lieu: 'Nancy',
      description: 'Audit et Conception de Systèmes d\'Information'
    },
    {
      titre: 'Master 1 MIAGE',
      periode: 'Septembre 2024 - Juin 2025',
      ecole: 'Institut des sciences du Digital Management et Cognition (IDMC)',
      lieu: 'Nancy',
      description: 'Méthode Informatique Appliquée à la Gestion des Entreprises'
    },
    {
      titre: 'Licence MIASHS parcours MIAGE',
      periode: 'Septembre 2022 - Juin 2024',
      ecole: 'Institut des sciences du Digital Management et Cognition (IDMC)',
      lieu: 'Nancy',
      description: 'Mathématique et Informatique Appliquée aux Sciences Humaines et Sociales'
    },
    {
      titre: 'DUT AP parcours Génie logiciel',
      periode: 'Janvier 2020 - Juin 2022',
      ecole: 'TechnoLab ISTA',
      lieu: 'Bamako',
      description: 'Analyste programmation'
    }
  ];
  experiences: Experience[] = [
     {
    poste: 'Stage - Développement & Data Engineering',
    entreprise: 'CROUS de Lorraine',
    lieu: 'Nancy',
    periode: 'Fécrier 2026 - Juillet 2026',  
    missions: [
    'Conception et développement d\'une Data Lakehouse complète (architecture Medallion)',
    'Ingestion de données depuis MariaDB H3 avec Apache Spark',
    'Création de transformations Silver et Gold avec tables de dimensions et faits',
    'Développement de 35+ vues SQL pour les domaines métier',
    'Design et implémentation de dashboards Power BI avec DirectQuery',
    'Gestion de l\'infrastructure avec Docker Compose et MinIO (stockage objet)',
    'Développement d\'une application web Node.js/Express pour le registre des actions',
    'Implémentation de workflows Power Automate pour approbations multi-étapes',
    'Mise en place de pipelines d\'automatisation et orchestration de données'
    ],
    technologies: ['Apache Spark', 'Python', 'PostgreSQL', 'MinIO', 'Power BI', 'Docker', 'Power Automate', 'SharePoint']
  },
  {
    poste: 'Stage - Développement Web',
    entreprise: '57informatique',
    lieu: 'Buhl-Lorraine',
    periode: 'Avril 2024 - Juin 2024',
    missions: [
      'Amélioration et sécurisation d\'un site annuaire',
      'Intégration des systèmes de paiement PayPal et Stripe',
      'Analyse de l\'activité des utilisateurs avec Google Analytics',
      'Création d\'une application de notification push',
      'Amélioration d\'un script de gestion de blogs'
    ],
    technologies: ['PHP', 'JavaScript', 'PayPal', 'Stripe', 'Google Analytics']
  },
  {
    poste: 'Formation Spring Boot',
    entreprise: 'Udemy',
    lieu: 'En ligne',
    periode: 'Décembre 2024 - Février 2025',
    missions: [
      'Développement d\'applications Java avec Spring Boot',
      'Gestion des API REST avec Spring Web',
      'Implémentation de la sécurité avec Spring Security (JWT, OAuth2)',
      'Accès aux bases de données avec Spring Data JPA & Hibernate',
      'Gestion des transactions et injection de dépendances',
      'Déploiement avec Docker'
    ],
    technologies: ['Spring Boot', 'Spring Security', 'Spring Data JPA', 'Docker', 'JWT']
  },
  {
  poste: 'Formation Angular',
  entreprise: 'Udemy',
  lieu: 'En ligne',
  periode: 'Septembre 2025 - Novembre 2025',
  missions: [
    'Création d\'applications web dynamiques avec Angular',
    'Utilisation des composants, directives et pipes personnalisés',
    'Gestion du routage et de la navigation entre les vues',
    'Communication avec des API REST via HttpClient',
    'Implémentation de formulaires réactifs et validation des données',
    'Déploiement et optimisation d\'applications Angular'
  ],
  technologies: ['Angular', 'TypeScript', 'HTML', 'CSS', 'REST API']
}

];

  projects: Project[] = [
    {
  title: 'TaskManager - Gestionnaire de tâches',
  description: 'Application web permettant de gérer, organiser et suivre des tâches. Développée avec Angular pour le front-end et Spring Boot (Java) pour le back-end.',
  technologies: ['Angular', 'TypeScript', 'Spring Boot', 'Java', 'Spring Data JPA', 'REST API', 'H2-database', 'Bootstrap'],
  image: 'assets/projets/taskmanager.png',
  link: '#',
  github: 'https://gitlab.univ-lorraine.fr/cisse99u/si_cisse_soulaimana_togo'
},

    {
      title: 'Système de gestion d\'un Club nautique',
      description: 'Application complète développée en PHP pour la gestion des membres, embarcations et réservations d\'un club nautique.',
      technologies: ["PHP", "MySQL", "HTML/CSS", "JavaScript", "Bootstrap"],
      image: 'assets/projets/club_nautique.png',
      link: '#',
        github: 'https://github.com/Marietou512/club_nautique'
    },
     {
      title: 'Pizz\'App - Application de commande de pizzas',
      description: 'Application Java de Simulation de commande de pizzas.',
      technologies: ["Java", "JavaFX", "Maven", "Mosquitto"],
      image: 'assets/projets/pizza_app.png',
      link: '#',
       github: 'https://gitlab.univ-lorraine.fr/cisse99u/pizzeria-gtack'

    },
    {
      title: 'Visionneuse Web de données de santé',
      description: 'Application Python sur système Ubuntu pour visualiser et analyser des données de santé avec interface web intuitive.',
      technologies:  ["Python", "Flask", "Ubuntu", "JavaScript", "Chart.js", "Bootstrap"],
      image: 'assets/projets/visionneuse-sante.jpeg',
      link: '#'
    },
     {
      title: 'Système de gestion d\'une Bibliothèque',
      description: 'Solution complète en PHP pour la gestion des livres, emprunts et utilisateurs d\'une bibliothèque municipale.',
      technologies:  ["PHP", "MySQL", "Bootstrap", "jQuery", "HTML/CSS"],
      image:'assets/projets/biblio2.png',
      link: '#'
    },
     {
      title: 'Tri-ACT - Application de gestion de tri d\'actualité',
      description: 'Application web en Flask pour la gestion et le tri d\'actualités avec interface utilisateur intuitive.',
      technologies: ["Flask", "CSS", "JavaScript", "HTML", "Bootstrap", "MongoDB (NoSQL)"],
      image: 'assets/projets/Tri-Act1.png',
      link: '#',
       github: 'https://gitlab.univ-lorraine.fr/cisse99u/structurationdocument/-/tree/main/tri-act_abct?ref_type=heads'
    },
    {
      title: 'SweetTravel - Projet Universitaire',
      description: 'Application de gestion de réservations de vols avec interface graphique complète, gestion de base de données et CRUD complet.',
      technologies: ['Java Swing', 'MySQL', 'JDBC'],
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400',
      link: '#'
    }
  ];

  getSkillsByCategory(category: string): Skill[] {
    return this.skills.filter(skill => skill.category === category);
  }

  scrollTo(section: string): void {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  
  

}

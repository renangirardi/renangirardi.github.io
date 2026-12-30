import { PortfolioItem } from '../models/portfolio-item';

export const PORTFOLIO: PortfolioItem[] = [
  {
    title: 'Personal Website',
    year: '2025',
    summary:
      'Personal website built with Angular to showcase career background and portfolio. The project leverages native framework features and follows a modern, scalable architecture.',
    technologies: [
      'Angular',
      'TypeScript',
      'CSS',
      'HTML',
      'Karma',
      'Git',
      'Gist',
    ],
    description:
      'This project was developed as a personal website with the purpose of both showcasing my professional profile and strengthening my technical skills. The main focus was on frontend development, where I chose Angular as the core framework to structure and build the application. Throughout the process, I deepened my understanding of component-based architecture, data binding, and state management, while also improving my ability to design clean and maintainable code. One of the most challenging aspects I faced in the beginning was implementing responsive design, ensuring the layout would adapt seamlessly to different screen sizes and devices. This difficulty motivated me to study best practices in CSS and responsive patterns, which ultimately became a valuable learning experience. Beyond the technical aspects, this project represents an important milestone in my journey as a developer, since it reflects both my capacity to solve problems and my dedication to continuous growth. It stands as a practical example of my skills, while also serving as a foundation to build more complex projects in the future.',
    features: [
      'Button Component',
      'Image Gallery Component',
      'Image Slider Component',
      'Skill Bar Component',
      'Tag Component',
      'CSS Animations',
      'Services',
    ],
    imageUrls: [
      '/assets/images/portfolio/personal-website/personal-webiste-01.png',
      '/assets/images/portfolio/personal-website/personal-webiste-02.png',
      '/assets/images/portfolio/personal-website/personal-webiste-03.png',
      '/assets/images/portfolio/personal-website/personal-webiste-04.png',
      '/assets/images/portfolio/personal-website/personal-webiste-05.png',
    ],
    links: [
      '<object type="image/svg+xml" data="https://gh-card.dev/repos/renangirardi/renangirardi.github.io.svg?link_target=_blank" ></object>',
    ],
    isFeatured: true,
    route: 'personal-website',
  },
  {
    title: 'Pantry Planner Mobile',
    year: '2026',
    summary:
      'Offline-first mobile application for smart pantry management and dynamic shopping lists. Built with a highly modular architecture featuring file-based routing and a custom design.',
    technologies: [
      'React Native',
      'Expo',
      'TypeScript',
      'NativeWind',
      'Tailwind CSS',
      'Git',
    ],
    description:
      'This project was developed to simplify household grocery management through a fully offline-first mobile application. The main focus was on creating a highly modular and scalable architecture using React Native and Expo Router for file-based routing. Throughout the development process, I prioritized performance, clean code, and a seamless user experience by implementing a custom, context-responsive design system using NativeWind. One of the most challenging aspects was handling native modal z-indexes and ensuring data integrity with AsyncStorage, particularly when building bulk-insert data seeding mechanisms and contextual shortcuts for on-the-fly item creation. Overcoming these obstacles significantly deepened my understanding of mobile-specific UI/UX paradigms and local state management. This project represents a major step in my mobile development journey, showcasing my ability to architect, design, and deliver a complete, production-ready app from scratch.',
    features: [
      'Dynamic Shopping Lists',
      'Contextual Shortcuts (Nested Modals)',
      'Offline-First Local Storage',
      'Data Backup & Restore System',
      'Custom Contextual Design System',
      'Smart Tutorial System',
    ],
    imageUrls: [
      '/assets/images/portfolio/pantry-planner/pantry-planner-01.png',
      '/assets/images/portfolio/pantry-planner/pantry-planner-02.png',
      '/assets/images/portfolio/pantry-planner/pantry-planner-03.png',
      '/assets/images/portfolio/pantry-planner/pantry-planner-04.png',
      '/assets/images/portfolio/pantry-planner/pantry-planner-05.png',
    ],
    links: [
      '<object type="image/svg+xml" data="https://gh-card.dev/repos/renangirardi/pantry-planner-mobile.svg?link_target=_blank" ></object>',
    ],
    isFeatured: true,
    route: 'pantry-planner-mobile',
  },
];

// src/data/certificates.js
const certificates = [
  {
    id: 1,
    title: 'Machine Learning A-Z',
    issuer: 'Udemy',
    year: '2024',
    description: 'Comprehensive ML course covering supervised, unsupervised learning, and model evaluation.',
    logo: '/images/icons8-udemy.svg',
    link: 'https://ude.my/UC-b1fc8c5b-2d47-4ec5-b7e0-67e8b9f8a4b4-1',
    visible: true,   // shown by default
  },
  {
    id: 2,
    title: 'DSA Master Course',
    issuer: 'CodeHelp',
    year: '2024',
    description: 'In-depth study of data structures, algorithms, and problem-solving strategies for interviews.',
    logo: null,
    link: 'https://drive.google.com/file/d/10MZpzSun2LeeBLQZ_pgCSwK4nqzclZLk/view',
    visible: true,
  },
  {
    id: 3,
    title: 'The Ultimate MySQL Crash Course',
    issuer: 'Udemy',
    year: '2023',
    description: 'Learned to manage, query, and optimize MySQL databases with real-world examples.',
    logo: '/images/icons8-udemy.svg',
    link: 'https://ude.my/UC-ce604a89-084e-4f16-b145-9a41531c323c-2',
    visible: false,  // hidden under "Show More"
  },
  {
    id: 4,
    title: 'Enhancing Soft Skills and Personality',
    issuer: 'NPTEL',
    year: '2023',
    description: 'Focused on communication, emotional intelligence, and personal development techniques.',
    logo: '/images/nptel.png',
    link: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL23HS30S4377040704174477',
    visible: false,
  },
  {
    id: 5,
    title: 'Group Dynamics',
    issuer: 'NPTEL',
    year: '2024',
    description: 'Studied team behavior, leadership roles, and effective collaboration within groups.',
    logo: '/images/nptel.png',
    link: 'https://archive.nptel.ac.in/content/noc/NOC24/SEM1/Ecertificates/109/noc24-hs33/Course/NPTEL24HS33S64910071330107310.pdf',
    visible: false,
  },
  {
    id: 6,
    title: 'The Joy of Computing Using Python',
    issuer: 'NPTEL',
    year: '2023',
    description: 'Explored creative problem-solving techniques through Python in real-world contexts.',
    logo: '/images/nptel.png',
    link: 'https://archive.nptel.ac.in/content/noc/NOC23/SEM2/Ecertificates/106/noc23-cs108/Course/NPTEL23CS108S63760062220244855.pdf',
    visible: false,
  },
  // ➕ Add future certificates here
];

export default certificates;
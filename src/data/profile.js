/**
 * Confirmed personal information for Raksha D O.
 * Optional fields are intentionally left null so no unverified details are rendered.
 */
export const profile = {
  name: 'Raksha D O',
  brandMark: 'RAKSHA D O',
  designation: 'Aspiring AI/ML Engineer & Full-Stack Developer',
  heroKicker: "HELLO, I'M",
  heroName: 'RAKSHA D O',
  heroHeadlineTop: 'AI/ML &',
  heroHeadlineBottom: 'FULL-STACK DEVELOPER',
  introduction:
    'Aspiring AI/ML Engineer and Full-Stack Developer passionate about intelligent applications, machine learning, cybersecurity, and modern web development.',
  aboutLead:
    'Building intelligent software systems that bridge applied machine learning, security analytics, and clean full-stack architecture.',
  aboutParagraphs: [
    'As a final-year B.E. Information Science & Engineering student, my work focuses on designing systems that combine statistical rigor with thoughtful interfaces. Across behavioural security intelligence, retrieval-augmented learning systems, and full-stack web utilities, I focus on structured problem solving and maintainable code.',
    'From Python APIs and relational/graph databases to responsive React and Next.js interfaces, I enjoy contributing across the complete engineering lifecycle — from raw data ingestion pipelines to production-ready user experiences.',
  ],
  careerFocus: 'AI/ML Engineering & Full-Stack Development',
  primaryDomains: [
    'Artificial Intelligence & Machine Learning',
    'Behavioural Cybersecurity Analytics',
    'Full-Stack Web Engineering',
  ],
  stripFocus: [
    { label: 'Focus', value: 'AI/ML · Full-Stack · Security' },
    { label: 'Core Stack', value: 'Python · FastAPI · React · SQL' },
    { label: 'Education', value: 'Final-Year B.E. ISE' },
  ],
  /**
   * Resume button in Navbar is rendered ONLY when a real PDF path or verified URL is supplied.
   * Example: resumeUrl: '/resume/Raksha_DO_Resume.pdf'
   */
  resumeUrl: '/Raksha_Resume.pdf',
  social: {
    linkedin: 'https://www.linkedin.com/in/rakshado/',
    github: 'https://github.com/RakshaDO',
    email: 'rakshado069@gmail.com',
  },
  education: [
    {
      id: 'be-ise',
      degree: 'B.E. Information Science & Engineering',
      status: 'Final Year',
      // Optional fields — populate only with confirmed information:
      institution: null,
      location: null,
      period: null,
      score: null,
      coursework: [],
    },
  ],
  certifications: [
    {
      id: 'ml-ai-foundations',
      title: 'Machine Learning & AI Foundations Course',
      subtitle: null,
      provider: 'Udemy',
      instructor: 'Data Science Academy, School of AI',
      completionDate: 'March 16, 2026',
      duration: '2.5 total hours',
      pdfUrl: '/certificates/Machine_Learning_AI_Foundations.pdf',
      downloadFilename: 'Machine_Learning_AI_Foundations.pdf',
    },
    {
      id: 'full-stack-java-dev',
      title: 'Full Stack Java Development',
      subtitle: 'Java + JSP + Spring + Spring Boot + JavaScript + React',
      provider: 'Udemy',
      instructor: 'StudyEasy Organization, Chaand Sheikh',
      completionDate: 'February 17, 2026',
      duration: '84.5 total hours',
      pdfUrl: '/certificates/Full_Stack_Java_Development.pdf',
      downloadFilename: 'Full_Stack_Java_Development.pdf',
    },
  ],
  achievements: [],
};

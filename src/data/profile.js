export const profile = {
  name: "Manoj Prabhu M",
  nickname: "Mano",
  role: "Full Stack Developer",
  experience: "5+ years",
  location: "Chennai, India",
  tagline:
    "I build web applications with React, Vue.js, PHP/Laravel and Python (FastAPI).",
  linkedin: "https://www.linkedin.com/in/manoj-prabhu-m1",
  github: "https://github.com/Manoj-Prabhu",
  email: "manojprabhu101@gmail.com",
  // Put a square photo in the public/ folder (e.g. public/profile.jpg) and set "/profile.jpg".
  // Leave it empty to show initials instead.
  photo: "",
  about:
    "Full Stack Developer with 5+ years of experience (3+ years full stack, 1+ year frontend) building scalable web applications with React, Python, Vue.js, Laravel, PHP and JavaScript. I build responsive frontends, secure backend services and RESTful APIs across finance, hospitality, e-commerce and Shopify platforms. I have hands-on experience building Shopify embedded apps, customising Shopify themes with Liquid, and working with PostgreSQL, MySQL and MongoDB. I care about clean, maintainable code and keep learning modern web technologies.",
  skills: [
    {
      category: "Frontend",
      icon: "🎨",
      items: ["React", "Vue.js", "Angular", "Remix", "JavaScript", "HTML / CSS"],
    },
    {
      category: "Backend",
      icon: "⚙️",
      items: ["PHP", "Laravel", "Python", "FastAPI", "REST APIs"],
    },
    {
      category: "Database",
      icon: "🗄️",
      items: ["PostgreSQL", "MySQL", "MongoDB"],
    },
    {
      category: "Platforms & APIs",
      icon: "🛍️",
      items: ["Shopify Liquid", "Shopify Apps", "Google API", "Git"],
    },
  ],
  jobs: [
    {
      role: "Full Stack Developer",
      company: "Constient Global Solutions",
      period: "Mar 2023 – Present",
      points: [
        "Build React and Vue.js frontends with Python (FastAPI) and Laravel/PHP backends for finance, hospitality and e-commerce clients.",
        "Design RESTful APIs and integrate third-party services such as Odoo, Zoho, Google Sheets and Shopify.",
        "Develop Shopify embedded apps and data pipelines with AI-based matching.",
      ],
    },
    {
      role: "Frontend Developer (Vue.js)",
      company: "Blackgold Innovations Private Limited",
      period: "Nov 2021 – Jan 2023",
      points: [
        "Built interactive, component-based user interfaces with Vue.js, responsive across modern browsers.",
        "Worked with designers and backend developers to implement smooth data flow and user interactions.",
        "Turned UI/UX designs into clean, reusable code and optimised frontend performance.",
      ],
    },
  ],
  projects: [
    {
      title: "A4 Finance",
      description:
        "Responsive React frontend to display and manage invoice/PO data for efficient review and tracking. Secure Python backend services that fetch, process and normalise financial data from third-party APIs (Odoo & Zoho).",
      tech: ["React", "Python", "MongoDB", "PostgreSQL"],
      type: "Professional",
    },
    {
      title: "A24 Hospitality",
      description:
        "Modern, responsive React UI for managing guest lists, complaints and user profile settings. Python backend services and RESTful APIs for guest data, complaints and room booking records.",
      tech: ["React", "Python", "PostgreSQL"],
      type: "Professional",
    },
    {
      title: "Ebixpro (E-commerce Platform)",
      description:
        "E-commerce platform built with Laravel and Vue.js: product, order and customer management, RESTful APIs for frontend-backend communication, and optimised database queries.",
      tech: ["Vue.js", "Laravel", "PHP", "MySQL"],
      type: "Professional",
    },
    {
      title: "Shopify App",
      description:
        "Embedded Shopify application built with Remix, with Laravel/PHP backend services, Vue.js components embedded in an iframe, and secure API endpoints between the app and the backend.",
      tech: ["Remix", "React", "Laravel", "PHP", "Vue.js"],
      type: "Professional",
    },
    {
      title: "Data Engineering: Candidate Pipeline",
      description:
        "Data pipeline that syncs candidate details from the Google Sheets API into PostgreSQL, a React frontend to manage them, and AI-based matching of sheet details against updated resumes.",
      tech: ["Python", "FastAPI", "React", "PostgreSQL", "Google API"],
      type: "Professional",
    },
    {
      title: "Shopify Theme Development",
      description:
        "Shopify Online Store 2.0 theme work with Liquid: responsive UI components, custom sections, snippets, templates and theme settings.",
      tech: ["Shopify Liquid", "HTML", "CSS", "JavaScript", "Shopify CLI"],
      type: "Self-learning",
    },
  ],
};

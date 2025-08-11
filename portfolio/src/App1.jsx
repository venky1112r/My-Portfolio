import { useState, useEffect } from 'react';
import {
  Briefcase,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  User,
  LayoutGrid,
} from 'lucide-react';
import { motion } from 'framer-motion';
import VenkateshPhoto from './assets/Venkatesh.jpg'; // Ensure this path is correct

// Portfolio data, updated with information from your appraisal form.
const resumeUrl = 'https://drive.google.com/your-resume-link'; // Update with your actual resume link
const testimonials = [
  {
    name: 'John Doe',
    feedback: 'Venkatesh is a dedicated and skilled engineer. His work on our Salesforce integration was outstanding!',
    position: 'Manager, Example Corp.'
  },
  {
    name: 'Jane Smith',
    feedback: 'A pleasure to work with, always delivers high-quality solutions on time.',
    position: 'Team Lead, Tech Solutions'
  }
];

const myData = {
  name: 'Venkatesh R',
  title: 'Software Engineer',
  bio: 'A dedicated Software Engineer with a strong foundation in Salesforce development, cloud technologies, and web development. Experienced in building full-stack applications and integrating various APIs, with a focus on delivering high-quality solutions. My skills include Salesforce, ReactJs, AWS, Postgres, and MySQL.',
  linkedinUrl: 'https://www.linkedin.com/in/your-profile',
  githubUrl: 'https://github.com/venky1112r',
  email: 'venky1112r@gmail.com',
  photoUrl: VenkateshPhoto,
  skills: [
    'ReactJs',
    'Salesforce Administration',
    'Salesforce Development',
    'Lightning Web Components (LWC)',
    'Apex',
    'AWS (RDS, S3, Lambda)',
    'Postgres',
    'MySQL',
  ],
  projects: [
    {
      id: 1,
      title: 'Salesforce Expenses Claim App',
      description: 'Created objects, fields, and relationships. Used Lightning Web Components (LWC) for the login and expense forms. Explored payment integration with Stripe.',
      githubLink: '#', // Add your GitHub repository link here
      liveLink: '#',   // Add a live demo link here
    },
    {
      id: 2,
      title: 'Salesforce Flight Booking App',
      description: 'Developed a custom UI using ReactJs for booking and payments. Created custom page layouts, reports, and dashboards. Implemented Google Maps and Chargent Payment integrations.',
      githubLink: '#', // Add your GitHub repository link here
      liveLink: '#',   // Add a live demo link here
    },
    {
      id: 3,
      title: 'Escalon Project',
      description: 'Worked with AWS services including RDS, Quicksight, Glue, S3, and Lambda. Gained knowledge on Amazon Lex and SageMaker. Performed ETL jobs and data visualization with Postgres.',
      githubLink: '#', // Add your GitHub repository link here
      liveLink: '#',   // Add a live demo link here
    },
    {
      id: 4,
      title: 'Gages Project',
      description: 'Developed a full-stack web application using ReactJs and Python. Implemented user authentication, role-based access control, and integrated third-party APIs.',
      githubLink: '#', // Add your GitHub repository link here
      liveLink: '#',   // Add a live demo link here
    },
  ],
};

// Resume Button
const ResumeButton = () => (
  <div className="flex justify-center md:justify-end mb-8">
    <a
      href={resumeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block px-6 py-3 bg-indigo-600 text-white font-semibold rounded-full shadow hover:bg-indigo-700 transition-colors text-base"
    >
      Download Resume
    </a>
  </div>
);

// Testimonials Section
const Testimonials = () => (
  <div className="max-w-3xl mx-auto">
    <div className="grid gap-8 md:grid-cols-2">
      {testimonials.map((t, idx) => (
        <div key={idx} className="bg-white/80 rounded-xl shadow p-6 border border-gray-100">
          <p className="text-gray-700 italic mb-4">“{t.feedback}”</p>
          <div className="font-bold text-indigo-700">{t.name}</div>
          <div className="text-sm text-gray-500">{t.position}</div>
        </div>
      ))}
    </div>
  </div>
);

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 shadow-md border-b border-gray-200">
      <div className="w-full flex items-center justify-between px-6 py-3 md:py-5">
        <a href="#about" className="flex items-center space-x-2 text-left">
          <span className="text-2xl font-extrabold text-indigo-700 tracking-tight">{myData.name}</span>
          <span className="hidden md:inline text-sm text-gray-500 font-medium border-l border-gray-300 pl-3">{myData.title}</span>
        </a>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-200 px-2 py-1 rounded hover:bg-indigo-50"
            >
              {link.name}
            </a>
          ))}
        </nav>
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-gray-700 hover:text-indigo-600 focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="md:hidden bg-white border-t border-gray-200 shadow"
        >
          <div className="flex flex-col items-center py-3 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center text-base text-gray-700 hover:bg-indigo-50 py-2 rounded transition"
              >
                {link.name}
              </a>
            ))}
          </div>
        </motion.nav>
      )}
    </header>
  );
};
// Skills Section
const Skills = () => (
  <div className="flex flex-wrap gap-3 justify-center md:justify-start">
    {myData.skills.map((skill, idx) => (
      <span
        key={idx}
        className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold shadow-sm border border-indigo-200"
      >
        {skill}
      </span>
    ))}
  </div>
);

const Section = ({ id, children, title, icon }) => {
  return (
    <section id={id} className="py-24 flex items-center justify-center">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center mb-10 space-x-3 text-indigo-600">
          {icon}
          <h2 className="text-4xl font-extrabold text-gray-800">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
};

const AboutMe = () => (
  <div className="flex flex-col-reverse md:flex-row items-center gap-10">
    <div className="w-full md:w-1/2">
      <h3 className="text-2xl font-bold text-gray-700 mb-2">Hello, I'm {myData.name}!</h3>
      <h4 className="text-lg font-semibold text-indigo-600 mb-4">{myData.title}</h4>
      <p className="text-gray-600 leading-relaxed">{myData.bio}</p>
      <div className="mt-8 flex space-x-4">
        <a
          href={myData.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-gray-200 text-gray-600 hover:bg-indigo-600 hover:text-white transition-colors rounded-full"
          aria-label="LinkedIn Profile"
        >
          <Linkedin size={20} />
        </a>
        <a
          href={myData.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-gray-200 text-gray-600 hover:bg-indigo-600 hover:text-white transition-colors rounded-full"
          aria-label="GitHub Profile"
        >
          <Github size={20} />
        </a>
        <a
          href={`mailto:${myData.email}`}
          className="p-3 bg-gray-200 text-gray-600 hover:bg-indigo-600 hover:text-white transition-colors rounded-full"
          aria-label="Send me an email"
        >
          <Mail size={20} />
        </a>
      </div>
    </div>
    <div className="w-full md:w-1/2 flex justify-center mb-8 md:mb-0">
      <div className="w-40 h-40 md:w-64 md:h-64 bg-gray-300 rounded-full overflow-hidden flex items-center justify-center">
        {/* Placeholder for an image */}
        <span className="text-gray-500 text-sm"><img src={myData.photoUrl} alt={myData.name} /></span>
      </div>
    </div>
  </div>
);

const Projects = () => (
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {myData.projects.map((project) => (
      <motion.div
        key={project.id}
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="bg-gray-50 rounded-xl shadow-lg p-6 flex flex-col justify-between h-full"
      >
        <div>
          <h4 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h4>
          <p className="text-gray-600 text-sm mb-4">{project.description}</p>
        </div>
        <div className="flex justify-end space-x-2 mt-4">
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-indigo-600 hover:text-white transition-colors text-sm"
          >
            <Github size={16} className="mr-2" />
            GitHub
          </a>
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm"
          >
            <ExternalLink size={16} className="mr-2" />
            Live Demo
          </a>
        </div>
      </motion.div>
    ))}
  </div>
);

const Contact = () => (
  <div className="text-center max-w-2xl mx-auto">
    <p className="text-lg text-gray-600 mb-6">
      I'm always open to new opportunities and collaborations. Feel free to reach out to me!
    </p>
    <a
      href={`mailto:${myData.email}`}
      className="inline-flex items-center px-8 py-4 bg-indigo-600 text-white rounded-full font-bold text-lg shadow-lg hover:bg-indigo-700 transition-colors"
    >
      <Mail size={24} className="mr-3" />
      Get in Touch
    </a>
  </div>
);

const Footer = () => (
  <footer className="bg-gray-800 text-white py-6">
    <div className="container mx-auto px-4 text-center text-sm text-gray-400">
      &copy; {new Date().getFullYear()} {myData.name}. All rights reserved.
    </div>
  </footer>
);

export default function App() {
  // Use useEffect to handle smooth scrolling to anchor links
  useEffect(() => {
    const handleHashChange = () => {
      const { hash } = window.location;
      if (hash) {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="relative min-h-screen font-sans antialiased text-gray-800 overflow-x-hidden">
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 -z-10 animate-gradient bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 bg-[length:400%_400%]" style={{animation: 'gradientBG 12s ease-in-out infinite'}} />
      <Header />
      <main>
        <Section id="about" title="About Me" icon={<User size={36} />}>
          <AboutMe />
          <ResumeButton />
        </Section>
        <Section id="skills" title="Skills" icon={<LayoutGrid size={36} />}>
          <Skills />
        </Section>
        {/* <Section id="testimonials" title="Testimonials" icon={<Mail size={36} />}>
          <Testimonials />
        </Section> */}
        <Section id="projects" title="Projects" icon={<LayoutGrid size={36} />}>
          <Projects />
        </Section>
        <Section id="contact" title="Contact" icon={<Briefcase size={36} />}>
          <Contact />
        </Section>
      </main>
      <Footer />
      {/* Custom keyframes for gradient animation */}
      <style>{`
        @keyframes gradientBG {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </div>
  );
}

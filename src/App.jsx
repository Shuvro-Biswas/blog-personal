import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  GraduationCap, 
  BookOpen, 
  Briefcase, 
  Code, 
  Award, 
  Mail, 
  Phone, 
  ExternalLink,
  Download,
  User,
  Calendar,
  MapPin,
  FileText,
  Github,
  Linkedin,
  Globe,
  Star,
  Users,
  Target,
  Zap,
  ChevronDown,
  Menu,
  X
} from 'lucide-react'
import './App.css'

// Import profile image
import profileImage from './assets/profile-placeholder.jpg'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Navigation items
  const navItems = [
    { id: 'home', label: 'Home', icon: <User className="w-4 h-4" /> },
    { id: 'education', label: 'Education', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'research', label: 'Research', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'projects', label: 'Projects', icon: <Code className="w-4 h-4" /> },
    { id: 'skills', label: 'Skills', icon: <Target className="w-4 h-4" /> },
    { id: 'awards', label: 'Awards', icon: <Award className="w-4 h-4" /> },
    { id: 'contact', label: 'Contact', icon: <Mail className="w-4 h-4" /> }
  ]

  // Education data
  const education = [
    {
      degree: "MSc in Computer Science & Engineering",
      institution: "Rajshahi University of Engineering & Technology",
      period: "2025 - Enrolled",
      status: "Currently Enrolled",
      description: "Advanced studies in computer science with focus on artificial intelligence, machine learning, and software engineering methodologies."
    },
    {
      degree: "BSc in Mechatronics Engineering",
      institution: "Rajshahi University of Engineering & Technology",
      period: "Feb 2019 - Apr 2024",
      status: "CGPA: 3.57",
      description: "Comprehensive engineering education combining mechanical, electrical, and computer engineering principles with specialization in automation and control systems."
    },
    {
      degree: "Higher Secondary Certificate (Science)",
      institution: "Ideal College, Dhaka",
      period: "Jan 2016 - May 2018",
      status: "GPA: 5.00",
      description: "Excellent academic performance in science subjects with perfect GPA, demonstrating strong foundation in mathematics, physics, and chemistry."
    }
  ]

  // Research publications
  const publications = [
    {
      title: "Elevating Neurological Diagnosis: Unleashing Transfer Learning and Single Channel-wise Attention for MRI Brain Tumor Classification using Hybrid CNN Model",
      venue: "ACM International Conference",
      year: "2024",
      role: "First Author",
      type: "Conference Paper",
      description: "Developed an innovative hybrid CNN model incorporating transfer learning and attention mechanisms for accurate brain tumor classification from MRI images, achieving state-of-the-art performance in medical image analysis."
    },
    {
      title: "Low-Cost Sensitive Cricket LED Stump Design and Implementation Using Deep Learning",
      venue: "IEEE International Symposium",
      year: "2024",
      role: "Principal Investigator",
      type: "Thesis Work",
      description: "Designed and implemented an innovative cricket stump system using deep learning algorithms for accurate decision-making in cricket matches, providing a cost-effective alternative to existing technologies."
    },
    {
      title: "Unraveling the Enigmatic Frontier: Deciphering the Distinction Between AI-Generated and Real Images",
      venue: "IEEE Computer Vision Conference",
      year: "2024",
      role: "Co-Author",
      type: "Conference Paper",
      description: "Developed advanced algorithms for detecting AI-generated images, addressing critical challenges in digital media authenticity and contributing to cybersecurity and digital forensics."
    },
    {
      title: "Sustainable Energy-Based Voice-Controlled Home Automation Using IoT",
      venue: "IEEE IoT Conference",
      year: "2023",
      role: "Co-Author",
      type: "Conference Paper",
      description: "Created an integrated IoT solution for smart home automation with voice control capabilities and sustainable energy management, promoting environmental sustainability."
    }
  ]

  // Submitted manuscripts
  const submittedPapers = [
    {
      title: "Towards Virtual Modern Offices based on Metaverse: Framework, Trends, and Recommendations",
      journal: "Q1 Journal",
      role: "First Author",
      status: "Under Review",
      description: "Comprehensive framework for implementing metaverse technologies in modern office environments, analyzing trends and providing strategic recommendations for digital workplace transformation."
    },
    {
      title: "Towards Next Generation Load Forecasting of Internet of Energy Systems: Technical Frameworks, Challenges, and Opportunities",
      journal: "Q1 Journal",
      role: "Co-Author",
      status: "Under Review",
      description: "Advanced research on load forecasting methodologies for Internet of Energy systems, addressing technical challenges and identifying future opportunities in smart grid technologies."
    }
  ]

  // Professional experience
  const experience = [
    {
      title: "Software Engineer",
      company: "Walton",
      period: "2025 - Present",
      location: "Dhaka, Bangladesh",
      type: "Full-time",
      description: "Leading full-stack development projects with expertise in modern web technologies and AI/ML integration. Specialized in developing enterprise-scale applications and OCR-based systems.",
      achievements: [
        "Delivered two full-scale projects using Spring Boot, Laravel, React, and MySQL",
        "Specialized in AI/ML integration and OCR-based system development",
        "Demonstrated strong proficiency in Python, deep learning, and full-stack development",
        "Contributed to enterprise-level software solutions for manufacturing industry"
      ],
      technologies: ["Spring Boot", "Laravel", "React", "MySQL", "Python", "AI/ML", "OCR"]
    },
    {
      title: "Industrial Training (Software) - Trainee",
      company: "Chittagong Urea Fertilizer Company Limited (CUFL)",
      period: "1 month, 2022",
      location: "Chittagong, Bangladesh",
      type: "Training Program",
      description: "Comprehensive industrial training program focused on software development in high-tech manufacturing environments, gaining expertise in enterprise software systems.",
      achievements: [
        "Mastered Java Core 8+ development for industrial applications",
        "Gained proficiency in Spring Framework for enterprise solutions",
        "Learned database optimization techniques using MySQL",
        "Understood industrial automation and manufacturing software requirements"
      ],
      technologies: ["Java Core 8+", "Spring Framework", "MySQL", "Industrial Automation"]
    },
    {
      title: "Internet of Things (IoT) Training - Trainee",
      company: "Bangabandhu Sheikh Mujib Hi-tech Park",
      period: "5 months, 2023",
      location: "Dhaka, Bangladesh",
      type: "Training Program",
      description: "Intensive IoT systems training covering hardware, sensors, cloud platforms, and real-time data processing with focus on practical implementation.",
      achievements: [
        "Gained proficiency in IoT architecture and MQTT protocols",
        "Developed expertise in REST APIs using Spring Framework",
        "Learned real-time data processing and cloud integration",
        "Completed training with score of 69/100, demonstrating solid understanding"
      ],
      technologies: ["IoT Architecture", "MQTT", "REST APIs", "Spring", "Cloud Platforms"]
    }
  ]

  // Technical projects
  const projects = [
    {
      title: "RealTime Fault Entry System",
      company: "Walton Digi-Tech Industries Ltd (QM)",
      description: "Enterprise-level real-time fault tracking and management system designed for quality management in manufacturing environments. Features comprehensive reporting, analytics, and real-time monitoring capabilities.",
      technologies: ["Spring Boot", "React", "MySQL", "Real-time Processing"],
      type: "Enterprise Application",
      status: "Production",
      links: {
        github: "#",
        demo: "#"
      }
    },
    {
      title: "Manpower Dashboard",
      company: "Walton DigiTech QM Department",
      description: "Comprehensive workforce management dashboard providing insights into employee productivity, resource allocation, and departmental analytics with interactive visualizations.",
      technologies: ["React", "Node.js", "MongoDB", "Data Visualization"],
      type: "Business Intelligence",
      status: "Production",
      links: {
        github: "#",
        demo: "#"
      }
    },
    {
      title: "E-commerce Website",
      description: "Full-featured online shopping platform with product catalog, shopping cart, payment integration, and order management system built using modern web technologies.",
      technologies: ["Spring Boot", "MySQL", "React", "Payment Integration"],
      type: "Web Application",
      status: "Completed",
      links: {
        github: "#"
      }
    },
    {
      title: "Hotel Management System",
      description: "Comprehensive hotel booking and management system featuring room allocation, reservation management, billing, and customer relationship management capabilities.",
      technologies: ["Spring Boot", "MySQL", "Bootstrap", "JPA"],
      type: "Management System",
      status: "Completed",
      links: {
        github: "#"
      }
    },
    {
      title: "Contact Manager",
      description: "Modern contact management application with advanced search, filtering, and organization features built using React.js with responsive design.",
      technologies: ["React.js", "Local Storage", "CSS3", "Responsive Design"],
      type: "Web Application",
      status: "Completed",
      links: {
        github: "#"
      }
    },
    {
      title: "TweetBar",
      description: "Social media platform clone featuring real-time messaging, user interactions, and social networking capabilities built with Django framework.",
      technologies: ["Django", "PostgreSQL", "WebSocket", "Social Features"],
      type: "Social Platform",
      status: "Completed",
      links: {
        github: "#"
      }
    }
  ]

  // Technical skills
  const skills = {
    "Programming Languages": [
      "Python", "Java", "JavaScript", "C++", "C"
    ],
    "Frameworks & Libraries": [
      "Spring Boot", "React.js", "Laravel", "Django", "Flask", "Fast API", "Node.js", "TensorFlow", "PyTorch"
    ],
    "Databases": [
      "MySQL", "PostgreSQL", "Oracle", "MongoDB"
    ],
    "Data Structures & Algorithms": [
      "Arrays", "Linked Lists", "Trees", "Graphs", "Sorting Algorithms", "Searching Algorithms", "Dynamic Programming"
    ],
    "AI & Machine Learning": [
      "Machine Learning", "Deep Learning", "Natural Language Processing", "Computer Vision", "Large Language Models"
    ],
    "Development Methodologies": [
      "Agile", "Scrum", "CI/CD", "Test-Driven Development"
    ],
    "Tools & Technologies": [
      "Git", "GitHub", "GitLab", "Bitbucket", "Docker", "REST APIs", "MQTT", "IoT"
    ]
  }

  // Awards and recognition
  const awards = [
    {
      title: "Technical Board Scholarship",
      organization: "Rajshahi University of Engineering & Technology",
      year: "2019-2024",
      frequency: "3 times",
      description: "Prestigious scholarship awarded for academic excellence and outstanding performance in engineering studies."
    },
    {
      title: "Convenor Award",
      organization: "Onuronon RUET Cultural Club",
      year: "2024",
      description: "Recognition for exceptional leadership and organizational skills in cultural activities and event management."
    },
    {
      title: "Excellence Award",
      organization: "Rotaract Club of Approach Rajshahi",
      year: "2023",
      description: "Award for outstanding contribution to community service and professional development activities."
    },
    {
      title: "National Champion - Nazrul Sangeet",
      organization: "National Cultural Competition",
      year: "2006, 2007, 2010",
      frequency: "3 times",
      description: "Multiple national championships in Nazrul Sangeet, demonstrating exceptional musical talent and cultural contribution."
    },
    {
      title: "National Champion - Rabindra Sangeet",
      organization: "National Cultural Competition",
      year: "2006, 2008, 2010",
      frequency: "3 times",
      description: "Multiple national championships in Rabindra Sangeet, showcasing versatility in classical Bengali music."
    },
    {
      title: "Champion - Dhaka Utsab",
      organization: "Dhaka Cultural Festival",
      year: "2017",
      description: "First place in both Nazrul Sangeet and Desh Gaan categories at prestigious Dhaka cultural festival."
    }
  ]

  // Professional certifications
  const certifications = [
    {
      title: "Python for Data Science, AI & Development",
      provider: "Coursera",
      year: "2023",
      description: "Comprehensive certification in Python programming for data science and artificial intelligence applications."
    },
    {
      title: "Python Project for Data Science",
      provider: "Coursera",
      year: "2023",
      description: "Practical project-based certification demonstrating proficiency in data science project implementation."
    }
  ]

  // Leadership positions
  const leadership = [
    {
      title: "Vice-President",
      organization: "MTE Career Club",
      year: "2024",
      description: "Led career development initiatives and professional networking events for engineering students."
    },
    {
      title: "Joint Secretary",
      organization: "ONURONON RUET Cultural Club",
      year: "2024",
      description: "Organized cultural events and promoted artistic activities within the university community."
    },
    {
      title: "Joint Secretary",
      organization: "Greater Kushtia Association of RUET",
      year: "2024",
      description: "Facilitated regional student networking and community building activities."
    }
  ]

  // References
  const references = [
    {
      name: "Md. Firoj Ali",
      title: "Head, Department of Mechatronics Engineering",
      institution: "Rajshahi University of Engineering & Technology",
      phone: "+8801722723898",
      email: "firoj@mte.ruet.ac.bd"
    },
    {
      name: "Sajal K. Das",
      title: "Assistant Professor, Department of Mechatronics Engineering",
      institution: "Rajshahi University of Engineering & Technology",
      phone: "+0881719363933",
      email: "sajal.das@mte.ruet.ac.bd"
    }
  ]

  // Scroll to section function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(sectionId)
      setIsMenuOpen(false)
    }
  }

  // Handle scroll for active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.id)
      const currentSection = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (currentSection) {
        setActiveSection(currentSection)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll reveal animation
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, observerOptions)

    const elements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right')
    elements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Academic Header */}
      <header className="academic-header">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white serif-font mb-2">
            Shuvro Biswas
          </h1>
          <p className="text-xl text-blue-100 accent-font mb-2">
            Software Engineer & Research Scholar
          </p>
          <p className="text-blue-200">
            Rajshahi University of Engineering & Technology
          </p>
        </div>
      </header>

      {/* Academic Navigation */}
      <nav className="academic-nav">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="hidden md:flex space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`academic-nav-item flex items-center space-x-2 ${
                    activeSection === item.id ? 'active' : ''
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-gray-900 focus:outline-none"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left flex items-center space-x-2 ${
                    activeSection === item.id
                      ? 'text-orange-600 bg-orange-50'
                      : 'text-gray-700 hover:text-orange-600 hover:bg-gray-50'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Home Section */}
      <section id="home" className="academic-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-1 text-center fade-in-left">
              <img 
                src={profileImage} 
                alt="Shuvro Biswas" 
                className="academic-photo"
              />
              <div className="flex justify-center space-x-4 mt-6">
                <a href="mailto:suvrobiswas555@gmail.com" className="text-gray-600 hover:text-orange-600 transition-colors">
                  <Mail size={24} />
                </a>
                <a href="#" className="text-gray-600 hover:text-orange-600 transition-colors">
                  <Github size={24} />
                </a>
                <a href="#" className="text-gray-600 hover:text-orange-600 transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href="#" className="text-gray-600 hover:text-orange-600 transition-colors">
                  <Globe size={24} />
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-2 fade-in-right">
              <h2 className="text-3xl font-bold mb-6 serif-font">Academic Profile</h2>
              <div className="academic-text text-lg leading-relaxed mb-6">
                <p className="mb-4">
                  I am a dedicated Software Engineer and Research Scholar currently pursuing my Master's degree in 
                  Computer Science & Engineering at the prestigious Rajshahi University of Engineering & Technology. 
                  My academic and professional journey reflects a strong commitment to advancing the fields of 
                  artificial intelligence, machine learning, and software engineering.
                </p>
                <p className="mb-4">
                  As a published researcher with multiple IEEE and ACM papers, I have contributed to cutting-edge 
                  research in IoT systems, medical image analysis for brain tumor detection, and AI-generated 
                  image classification. My work bridges the gap between theoretical research and practical 
                  applications in industry settings.
                </p>
                <p>
                  Currently serving as a Software Engineer at Walton, I specialize in full-stack development 
                  with expertise in AI/ML integration and OCR-based systems. My technical proficiency spans 
                  multiple programming languages and frameworks, enabling me to deliver comprehensive solutions 
                  for complex engineering challenges.
                </p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="text-center academic-card">
                  <BookOpen className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-navy-800">4+</div>
                  <div className="text-sm text-gray-600">Publications</div>
                </div>
                <div className="text-center academic-card">
                  <Code className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-navy-800">6+</div>
                  <div className="text-sm text-gray-600">Projects</div>
                </div>
                <div className="text-center academic-card">
                  <Award className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-navy-800">10+</div>
                  <div className="text-sm text-gray-600">Awards</div>
                </div>
                <div className="text-center academic-card">
                  <Users className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-navy-800">5+</div>
                  <div className="text-sm text-gray-600">Leadership Roles</div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => scrollToSection('research')}
                  className="academic-button"
                >
                  <BookOpen className="mr-2 h-5 w-5" />
                  View Research
                </button>
                <button className="academic-button-secondary">
                  <Download className="mr-2 h-5 w-5" />
                  Download CV
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="academic-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="text-3xl font-bold mb-4 serif-font">Academic Qualifications</h2>
            <hr className="academic-divider" />
          </div>
          
          <div className="academic-timeline fade-in-up">
            {education.map((edu, index) => (
              <div key={index} className="academic-timeline-item">
                <div className="academic-card">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="academic-title">{edu.degree}</h3>
                      <p className="academic-subtitle">{edu.institution}</p>
                    </div>
                    <div className="text-right">
                      <div className="academic-badge">{edu.status}</div>
                      <div className="academic-meta mt-2">{edu.period}</div>
                    </div>
                  </div>
                  <p className="academic-text">{edu.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="academic-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="text-3xl font-bold mb-4 serif-font">Research & Publications</h2>
            <hr className="academic-divider" />
          </div>
          
          <div className="mb-12 fade-in-up">
            <h3 className="text-2xl font-bold mb-6 serif-font">Published Research</h3>
            <div className="space-y-6">
              {publications.map((pub, index) => (
                <div key={index} className="academic-publication">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="academic-publication-title">{pub.title}</h4>
                      <div className="academic-publication-venue">{pub.venue} ({pub.year})</div>
                      <div className="academic-publication-authors">Role: {pub.role} | Type: {pub.type}</div>
                    </div>
                    <button className="academic-button mt-4 md:mt-0">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Paper
                    </button>
                  </div>
                  <p className="academic-text">{pub.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="fade-in-up">
            <h3 className="text-2xl font-bold mb-6 serif-font">Submitted Manuscripts</h3>
            <div className="space-y-6">
              {submittedPapers.map((paper, index) => (
                <div key={index} className="academic-publication">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="academic-publication-title">{paper.title}</h4>
                      <div className="academic-publication-venue">{paper.journal}</div>
                      <div className="academic-publication-authors">Role: {paper.role} | Status: {paper.status}</div>
                    </div>
                    <div className="academic-badge mt-4 md:mt-0">{paper.status}</div>
                  </div>
                  <p className="academic-text">{paper.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="academic-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="text-3xl font-bold mb-4 serif-font">Professional Experience</h2>
            <hr className="academic-divider" />
          </div>
          
          <div className="space-y-8 fade-in-up">
            {experience.map((exp, index) => (
              <div key={index} className="academic-card">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="academic-title">{exp.title}</h3>
                    <p className="academic-subtitle">{exp.company}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </div>
                      <div className="academic-badge">{exp.type}</div>
                    </div>
                  </div>
                </div>
                
                <p className="academic-text mb-4">{exp.description}</p>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-navy-800 mb-2">Key Achievements:</h4>
                  <ul className="space-y-1">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-700">
                        <Zap className="w-4 h-4 text-orange-600 mt-1 flex-shrink-0" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-navy-800 mb-2">Technologies:</h4>
                  <div className="academic-skill-list">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="academic-skill-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="academic-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="text-3xl font-bold mb-4 serif-font">Technical Projects</h2>
            <hr className="academic-divider" />
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 fade-in-up">
            {projects.map((project, index) => (
              <div key={index} className="academic-project-card">
                <div className="academic-project-header">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  {project.company && (
                    <p className="text-blue-100">{project.company}</p>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <span className="bg-white text-navy-800 px-2 py-1 rounded text-xs font-semibold">
                      {project.type}
                    </span>
                    <span className="bg-orange-600 text-white px-2 py-1 rounded text-xs font-semibold">
                      {project.status}
                    </span>
                  </div>
                </div>
                
                <div className="academic-project-body">
                  <p className="academic-text mb-4">{project.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-navy-800 mb-2">Technologies:</h4>
                    <div className="academic-skill-list">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="academic-skill-tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    {project.links.github && (
                      <button className="academic-button-secondary">
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </button>
                    )}
                    {project.links.demo && (
                      <button className="academic-button">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Demo
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="academic-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="text-3xl font-bold mb-4 serif-font">Technical Competencies</h2>
            <hr className="academic-divider" />
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 fade-in-up">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="academic-skill-category">
                <h4>{category}</h4>
                <div className="academic-skill-list">
                  {skillList.map((skill, index) => (
                    <span key={index} className="academic-skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section id="awards" className="academic-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="text-3xl font-bold mb-4 serif-font">Awards & Recognition</h2>
            <hr className="academic-divider" />
          </div>
          
          <div className="space-y-8 fade-in-up">
            <div>
              <h3 className="text-2xl font-bold mb-6 serif-font">Academic & Professional Awards</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {awards.slice(0, 3).map((award, index) => (
                  <div key={index} className="academic-card">
                    <div className="flex items-start gap-4">
                      <Award className="w-8 h-8 text-orange-600 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="academic-title text-lg">{award.title}</h4>
                        <p className="academic-subtitle">{award.organization}</p>
                        <div className="academic-meta mb-2">
                          {award.year} {award.frequency && `(${award.frequency})`}
                        </div>
                        <p className="academic-text">{award.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-6 serif-font">Cultural Achievements</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {awards.slice(3).map((award, index) => (
                  <div key={index} className="academic-card">
                    <div className="flex items-start gap-4">
                      <Star className="w-8 h-8 text-orange-600 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="academic-title text-lg">{award.title}</h4>
                        <p className="academic-subtitle">{award.organization}</p>
                        <div className="academic-meta mb-2">
                          {award.year} {award.frequency && `(${award.frequency})`}
                        </div>
                        <p className="academic-text">{award.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-6 serif-font">Professional Development</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="academic-card">
                  <h4 className="academic-title text-lg mb-4">Certifications</h4>
                  <div className="space-y-3">
                    {certifications.map((cert, index) => (
                      <div key={index} className="border-l-4 border-orange-600 pl-4">
                        <h5 className="font-semibold text-navy-800">{cert.title}</h5>
                        <p className="text-sm text-gray-600">{cert.provider} ({cert.year})</p>
                        <p className="text-sm text-gray-700 mt-1">{cert.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="academic-card">
                  <h4 className="academic-title text-lg mb-4">Leadership Positions</h4>
                  <div className="space-y-3">
                    {leadership.map((position, index) => (
                      <div key={index} className="border-l-4 border-orange-600 pl-4">
                        <h5 className="font-semibold text-navy-800">{position.title}</h5>
                        <p className="text-sm text-gray-600">{position.organization} ({position.year})</p>
                        <p className="text-sm text-gray-700 mt-1">{position.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="academic-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="text-3xl font-bold mb-4 serif-font">Contact & References</h2>
            <hr className="academic-divider" />
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 fade-in-up">
            <div>
              <div className="academic-contact-card mb-8">
                <h3 className="text-2xl font-bold mb-6">Professional Contact</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-6 h-6" />
                    <div>
                      <div className="font-semibold">Email</div>
                      <div>suvrobiswas555@gmail.com</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Github className="w-6 h-6" />
                    <div>
                      <div className="font-semibold">GitHub</div>
                      <div>github.com/shuvro</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-6 h-6" />
                    <div>
                      <div className="font-semibold">LinkedIn</div>
                      <div>linkedin.com/in/shuvro</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="w-6 h-6" />
                    <div>
                      <div className="font-semibold">Portfolio</div>
                      <div>shuvro-portfolio.com</div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <button className="academic-button w-full">
                    <Mail className="mr-2 h-5 w-5" />
                    Send Message
                  </button>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-6 serif-font">Academic References</h3>
              <div className="space-y-6">
                {references.map((ref, index) => (
                  <div key={index} className="academic-reference-card">
                    <h4 className="academic-title text-lg">{ref.name}</h4>
                    <p className="academic-subtitle">{ref.title}</p>
                    <p className="text-gray-700 mb-3">{ref.institution}</p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-gray-600" />
                        <span>{ref.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-gray-600" />
                        <span>{ref.email}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold serif-font">Shuvro Biswas</h3>
              <p className="text-blue-200">Software Engineer & Research Scholar</p>
            </div>
            <div className="flex items-center space-x-6">
              <a href="mailto:suvrobiswas555@gmail.com" className="text-blue-200 hover:text-white transition-colors">
                <Mail size={20} />
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Globe size={20} />
              </a>
            </div>
          </div>
          <div className="border-t border-blue-700 mt-6 pt-6 text-center text-blue-200">
            <p>© 2025 Shuvro Biswas. All rights reserved. Academic CV & Research Profile.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App


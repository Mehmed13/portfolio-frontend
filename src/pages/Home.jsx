import React, { useState, useEffect } from 'react';
import { ChevronRight, Mail, Github, Instagram, Linkedin, ExternalLink } from 'lucide-react';
import { FaLinkedin, FaGithub, FaInstagram, FaEnvelope } from "react-icons/fa";


const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const technologies = [
    { name: 'Python', icon: '🐍' },
    { name: 'JavaScript', icon: 'JS' },
    { name: 'TensorFlow', icon: '🧠' },
    { name: 'PyTorch', icon: '🔥' },
    { name: 'Docker', icon: '🐳' }
  ];

  const projects = [
    {
      id: 1,
      title: 'VeriFind',
      description: '.',
      image: '/VeriFind.png',
      gradient: 'from-orange-500 to-red-600', 
      link: 'https://github.com/ScientiFolks/VeriFind '
    },
    {
      id: 2,
      title: 'TerraFarm',
      description: '.',
      image: '/TerraFarm.png',
      gradient: 'from-blue-500 to-cyan-600',
      link: 'https://github.com/orgs/TerraFarm-TaniMakmur88/repositories '
    },
    {
      id: 3,
      title: 'Tourism Recommender System',
      subtitle: 'Content-based & collaborative filtering for Indonesian tourism destinations',
      image: '🏖️',
      gradient: 'from-green-500 to-teal-600',
      link: 'https://github.com/Mehmed13/SistemRekomendasiDestinasiWisata'
    },
    {
      id: 4,
      title: 'Fishing Zone Predictor',
      subtitle: 'Binary classification using oceanographic parameters & ensemble learning',
      image: '🎣',
      gradient: 'from-blue-500 to-indigo-600',
      link: 'https://colab.research.google.com/drive/1bpp70LeFKZNX6zAYWKm6IBf2ncF_MHpZ?usp=sharing'
    },
    {
      id: 5,
      title: 'ANTM Stock Forecasting',
      subtitle: 'Time series forecasting using FBProphet',
      image: '📈',
      gradient: 'from-purple-500 to-pink-600',
      link: 'https://github.com/Mehmed13/PrediksiHargaSahamANTM.git'
    },
    {
      id: 6,
      title: 'NYC Temperature Prediction',
      subtitle: 'Time series forecasting using LSTM',
      image: '🌡️',
      gradient: 'from-red-500 to-yellow-600',
      link: 'https://colab.research.google.com/drive/1QaRWjAClGK48PfUBiZgNq7-_V1XluBVv?usp=drive_link'
    },
    {
      id: 7,
      title: 'Tweet Sentiment Analysis',
      subtitle: 'Multiclass classification using LSTM',
      image: '🐦',
      gradient: 'from-blue-500 to-purple-600',
      link: 'https://colab.research.google.com/drive/1pEoSJrRiXH5qovJ0WxdilTbnnZapfmD4?usp=drive_link'
    },
    {
      id: 8,
      title: 'Image Classification CNN',
      subtitle: 'Multiclass image classification using Convolutional Neural Networks',
      image: '🖼️',
      gradient: 'from-green-500 to-blue-600',
      link: 'https://colab.research.google.com/drive/1BqGyCEGcfMJgu5Pcim4odS-3pZ-ZaW4w?usp=drive_link'
    },
    {
      id: 9,
      title: 'Delivery Delay Prediction',
      subtitle: 'Binary classification using Boosting Algorithm',
      image: '🚚',
      gradient: 'from-yellow-500 to-red-600',
      link: 'https://deepnote.com/workspace/gege-12c1-56b6579b-165c-4c61-8b94-166cfd8ae2a4/project/Tahap-1-Intelligo-Data-Competition-fc5480c7-04e6-44ae-846d-976588629bd8/notebook/EDA-d48d8bd6ad3346c1a91fece4c9decc19'
    },
    {
      id: 10,
      title: 'Booking Status Predictor',
      subtitle: 'Binary classification for accommodation booking prediction',
      image: '🏨',
      gradient: 'from-purple-500 to-indigo-600',
      link: 'https://www.kaggle.com/code/muhammadfadhilamri/dsqual-muhammad-fadhil-amri-13521066'
    },
    {
      id: 11,
      title: 'Tweet Analysis with IndoBERG',
      subtitle: 'Multiclass classification using fine-tuned IndoBERG model',
      image: '📱',
      gradient: 'from-pink-500 to-rose-600',
      link: 'https://deepnote.com/workspace/fadhil-amri-9cbc152d-5d35-45b2-88e3-9de9e7802d55/project/Meureun-Tech-IFEST-DAC-a0a91f22-2ca4-426c-8379-d544d4b057ce/notebook/Model_MeureunTech_Pretrained-0ddd7362e8524d38b1a516ae0fa383f1'
    },
    {
      id: 12,
      title: 'Traffic Forecasting',
      subtitle: 'Time series forecasting using SARIMAX model',
      image: '🚦',
      gradient: 'from-orange-500 to-amber-600',
      link: 'https://deepnote.com/workspace/gege-12c1-56b6579b-165c-4c61-8b94-166cfd8ae2a4/project/Datathon-Ristek-2023-e9010259-937a-4724-b133-2492b7170b1b/notebook/SARIMAX_Hierarchical-e2d2a0335d0d4854880a72f9d64d390b'
    },
    {
      id: 13,
      title: 'Jakarta Flood Prediction',
      subtitle: 'Time series forecasting using FBProphet',
      image: '🌊',
      gradient: 'from-cyan-500 to-blue-600',
      link: 'https://deepnote.com/workspace/gege-12c1-56b6579b-165c-4c61-8b94-166cfd8ae2a4/project/Compfest-Academy-2023-8d8ee82e-aa84-42c7-8213-cf7286b18cd8/notebook/Model-599d7294de644515aa586558b6d42652'
    },
    {
      id: 14,
      title: 'License Plate Detection',
      subtitle: 'CNN and OCR for license plate detection',
      image: '🚗',
      gradient: 'from-slate-500 to-gray-600',
      link: 'https://deepnote.com/workspace/gege-12c1-56b6579b-165c-4c61-8b94-166cfd8ae2a4/project/Penyisihan-BDC-2023-726eab62-ea04-45ec-96ca-a46b0a38b789/notebook/License%20Plate%20Detector-da8079cecb1f491bb5213969b9087edc'
    },
    {
      id: 15,
      title: 'Soccer Match Prediction',
      subtitle: 'Binary classification using Support Vector Classifier',
      image: '⚽',
      gradient: 'from-green-500 to-emerald-600',
      link: 'https://deepnote.com/workspace/gege-12c1-56b6579b-165c-4c61-8b94-166cfd8ae2a4/project/Penyisihan-BDC-Lokal-5572bf76-fa71-4c4e-a2fa-9070b2c10848/notebook/eda-3a9470c08a3143c08d26d15ca6c294fa'
    },
    {
      id: 16,
      title: 'Earthquake Damage Analysis',
      subtitle: 'Multiclass classification using XGBoost',
      image: '🏚️',
      gradient: 'from-red-500 to-orange-600',
      link: 'https://deepnote.com/workspace/gege-12c1-56b6579b-165c-4c61-8b94-166cfd8ae2a4/project/Joints-2023-64d741a5-ef9c-42d8-a5f4-977f94a0e10f/notebook/GegeVens_more_reduced-4-4a924484083542888fccfbf82ef4d2b3'
    }
  ];

  const experiences = [
    {
      role: 'AI Engineer at Qiscus',
      period: 'Dec 2024 - Present',
      description: 'I developed advanced AI prototypes, including a Retrieval-Augmented Generation (RAG) system that achieved 95% accuracy on complex question-answering tasks. In parallel, I built a low-latency voice bot using WebRTC that delivered 89% accuracy with sub-second performance, demonstrating my ability to engineer and deploy high-performance, real-time AI solutions.',
      icon: '/Qiscus Logo.png'
    },
    {
      role: 'Backend Engineer Intern at Qiscus',
      period: 'Jun 2024 - Dec 2024',
      description: 'I spearheaded a testing initiative to improve codebase stability, implementing comprehensive unit tests that successfully increased code coverage from 60% to 87%. This directly resulted in greater feature reliability and a more robust stable foundation for future development.',
      icon: '/Qiscus Logo.png'
    },
    {
      role: 'Robot Programmer at ITB Robotics Club',
      period: 'May 2022 - Aug 2023',
      description: 'I re-engineered the ring shooter robot\'s software to solve critical performance issues. I delivered a dramatic performance leap over its predecessor: an 80% reduction in processing time and a 300% increase in accuracy, directly translating to a faster and more reliable robot.',
      icon: '/logo_uro 1.png'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-gray-900/80 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-bold bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
            Portfolio
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="hover:text-orange-400 transition-colors">Home</a>
            <a href="#projects" className="hover:text-orange-400 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-orange-400 transition-colors">Experience</a>
            <a href="#contact" className="hover:text-orange-400 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {/* Profile Image */}
            <div className="w-48 h-48 mx-auto mb-8 rounded-full bg-gradient-to-br from-orange-400 to-pink-400 p-1">
              <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-6xl">
                <img src="/Fadhil.jpg" alt="Profile" className="rounded-full object-cover w-full h-full" />
              </div>
            </div>

            {/* Name with Gradient */}
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
                Muhammad Fadhil
              </span>
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent ml-4">
                Amri
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
              As a Machine Learning practitioner and Institut Teknologi Bandung
              Informatics student, I have two years of experience building complete
              solutions by combining robust backend engineering with advanced model
              development. My expertise spans predictive analytics, NLP, and computer
              vision, with a deep specialization in generative AI (multi-agent, RAG), all of
              which I apply to build innovative products with meaningful impact.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="px-8 py-3 bg-white text-gray-900 font-semibold rounded-full hover:bg-gray-100 transition-colors text-center"
            >
              Get In Touch
            </a>
            <a
              href="https://drive.google.com/uc?export=download&id=1nI42kqM924o6f3ZblmWvVygj-kB2DtHA"
              className="px-8 py-3 border-2 border-gray-600 text-white font-semibold rounded-full hover:border-orange-400 hover:text-orange-400 transition-colors text-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
            </a>
          </div>
        </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-center text-gray-400 mb-8 text-lg font-semibold tracking-wider">
            EXPERIENCE WITH
          </h3>
          <div className="flex justify-center items-center space-x-8 md:space-x-12">
            {technologies.map((tech, index) => (
              <div key={tech.name}
                className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                  <span className="text-2xl font-bold">{tech.icon}</span>
                </div>
                <p className="text-sm text-center mt-2 text-gray-400 group-hover:text-white transition-colors">
                  {tech.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
            PROJECTS
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <a
                href={project.link}
                key={project.id}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 hover:scale-105 transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setActiveProject(project.id)}
                onMouseLeave={() => setActiveProject(null)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                {project.image.startsWith('/') && (
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity"
                  />
                )}
                <div className="relative p-8 h-64 flex flex-col justify-between z-10">
                  <div>
                    {!project.image.startsWith('/') && (
                      <div className="text-4xl mb-4">{project.image}</div>
                    )}
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                      <p className="text-gray-400 text-sm mb-4">{project.subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">CLICK HERE TO VISIT</span>
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <ExternalLink className="w-4 h-4 text-gray-900" />
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            EXPERIENCE
          </h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="group">
                <div className="flex items-start space-x-4 p-6 rounded-xl bg-gray-800/50 hover:bg-gray-800 transition-all duration-300">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                    <img src={exp.icon} alt={exp.role} className="w-10 h-10 object-contain" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-semibold text-green-400">{exp.role}</h3>
                      <span className="text-sm text-gray-400 bg-gray-700 px-3 py-1 rounded-full">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Contact</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Full-time AI Engineer with over 2 years of hands-on experience in designing
            and implementing robust, scalable, and innovative AI solutions. Adept at leveraging a
            comprehensive skill set encompassing back-end and AI technologies.
          </p>

          <div className="mb-8">
            <a href="mailto:fadhil3311@gmail.com"
              className="inline-flex items-center space-x-2 text-orange-400 hover:text-orange-300 transition-colors">
              <Mail className="w-5 h-5" />
              <span>fadhil133113@gmail.com</span>
            </a>
          </div>

          <div className="flex justify-center gap-6 mt-6">
          <a href="https://www.linkedin.com/in/fadhilamri/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="text-white text-2xl hover:text-orange-400" />
          </a>
          <a href="https://github.com/Mehmed13" target="_blank" rel="noopener noreferrer">
            <FaGithub className="text-white text-2xl hover:text-orange-400" />
          </a>
          <a href="https://www.instagram.com/fadhil133113" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="text-white text-2xl hover:text-orange-400" />
          </a>
        </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 Muhammad Fadhil Amri. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
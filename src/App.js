import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Twitter, Mail, Globe, ChevronUp, BarChart3, Code2, MessageSquare, Heart } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Error:', error);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <input 
          type="text" 
          placeholder="Full Name" 
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          required
          className="px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all" 
        />
        <input 
          type="email" 
          placeholder="Email Address" 
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          required
          className="px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all" 
        />
      </div>
      <textarea 
        placeholder="Your Message" 
        rows="6" 
        value={formData.message}
        onChange={(e) => setFormData({...formData, message: e.target.value})}
        required
        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all resize-none"
      ></textarea>
      <button 
        onClick={handleSubmit}
        disabled={isSubmitting}
        className={`w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {isSubmitting ? 'Sending...' : 'Submit'}
      </button>
      {status === 'success' && (
        <p className="text-green-600 text-center font-semibold">✓ Message sent successfully!</p>
      )}
      {status === 'error' && (
        <p className="text-red-600 text-center font-semibold">✗ Failed to send message. Please try again.</p>
      )}
    </div>
  );
};

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isWebDevModalOpen, setIsWebDevModalOpen] = useState(false);
  const [isNlpModalOpen, setIsNlpModalOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
      
      const sections = ['home', 'services', 'portfolio', 'blog', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
          <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 transition-colors">
              <X size={24} />
            </button>
          </div>
          <div className="p-6">
            {children}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <a href="#home" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Joana Lawer
            </a>
            
            <nav className="hidden md:flex space-x-8">
              {['home', 'services', 'portfolio', 'blog', 'contact'].map(item => (
                <a
                  key={item}
                  href={`#${item}`}
                  className={`capitalize transition-colors ${
                    activeSection === item ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  {item}
                </a>
              ))}
            </nav>

            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <nav className="flex flex-col space-y-4 px-4 py-6">
              {['home', 'services', 'portfolio', 'blog', 'contact'].map(item => (
                <a
                  key={item}
                  href={`#${item}`}
                  className="capitalize text-gray-700 hover:text-blue-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative flex justify-center md:order-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                  <img src="/images/lawer.jpg" alt="Joana Lawer" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            <div className="space-y-6 md:order-1">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Hello, World! 
              </h1>
              <p className="text-lg text-gray-700 leading-relaxed">
                Ready to see some beautiful code that solves real problems? 
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Innovation Begins Here!</span>
              </p>
              <button 
                onClick={() => setIsProfileModalOpen(true)}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all"
              >
                View Profile
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Modal */}
      <Modal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} title="Hi, I'm Joana">
        <div className="space-y-6">
          <div className="space-y-4 text-gray-700">
            <p className="text-lg text-gray-700 leading-relaxed">
              I'm a Web Developer who builds user-friendly systems that solve real-world problems.
              I believe in using technology to make a positive impact, and I actively contribute to various volunteering initiatives.
            </p>
            <p><strong>Skills:</strong> Web Development, Data Analysis</p>
            <p><strong>Experience:</strong> Full-stack developer with expertise in Flask, React, and Python</p>
            <p><strong>Fun Fact:</strong> Astrophilia, Crochet Craft</p>
            <p><strong>Resume:</strong> Available upon request</p>
          </div>
          
          <div className="flex space-x-4 pt-4">
            <a href="https://github.com/joanalawer" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-blue-600 transition-colors">
              <Github size={28} />
            </a>
            <a href="https://www.linkedin.com/in/joanalawer" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-blue-600 transition-colors">
              <Linkedin size={28} />
            </a>
            <a href="https://x.com/joana_lawer" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-blue-600 transition-colors">
              <Twitter size={28} />
            </a>
          </div>

          <a href="#contact" onClick={() => setIsProfileModalOpen(false)} className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all">
            Let's Talk
          </a>
        </div>
      </Modal>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Services</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Here are some services I provide based on skills and expertise.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 hover:shadow-xl transition-all transform hover:-translate-y-2 cursor-pointer" onClick={() => setIsWebDevModalOpen(true)}>
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Code2 size={32} className="text-white"/>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Web Development</h3>
              <p className="text-gray-600">Front-end and back-end development, database management, and ensuring seamless functionality.</p>
            </div>

            <div className="group text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 hover:shadow-xl transition-all transform hover:-translate-y-2">
              <a href="analysis.html" className="block">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <BarChart3 size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Data Analysis</h3>
                <p className="text-gray-600">Data visualization, developing and maintaining dashboards, database management and reporting.</p>
              </a>
            </div>

            <div className="group text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 hover:shadow-xl transition-all transform hover:-translate-y-2">
              <a href="volunteer.html" className="block">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Heart size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Volunteering & Training</h3>
                <p className="text-gray-600">I actively take part in volunteering initiatives, sharing my experience to younger generations through workshops and mentorship programs.</p>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Portfolio</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Explore some projects I have worked on</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'PrivaVerse', desc: 'An API to compare privacy policies and highlight key differences in updates.', img: '/images/privacy.jpeg', link: 'pending.html' },
              { title: 'Online Banking', desc: 'A banking web application that includes basic online transactions.', img: '/images/PeriBANK.png', link: 'pending.html' },
              { title: 'Text Classification', desc: 'A simple classification Web App to predict if a message is spam or ham (not spam).', img: '/images/text.jpg', link: 'https://cybrex.onrender.com' }
            ].map((project, idx) => (
              <div key={idx} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
                <div className="h-48 overflow-hidden">
                  <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.desc}</p>
                  <a href={project.link} target={project.link.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all">
                    Explore
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Blog</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">I write on experiences and findings from projects and other engagements</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { title: 'Text Classification', desc: 'Building a Spam Classification Web App with Flask: A Step-by-Step Guide', link: 'https://medium.com/@joanalawer001/spam-classification-web-app-with-flask-a-step-by-step-guide-part-1-8e906deedae4' },
              { title: 'Deploying a Web App (Render)', desc: 'How to deploy a simple Flask Web App for public access using Render.', link: 'pending.html' }
            ].map((post, idx) => (
              <div key={idx} className="group bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl hover:shadow-xl transition-all transform hover:-translate-y-2">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{post.title}</h3>
                <p className="text-gray-600 mb-6">{post.desc}</p>
                <a href={post.link} target={post.link.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all">
                  Read
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Thank you for reaching out. Leave a message and I will do well to reply as soon as I can.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-gray-700">
                  <Mail className="text-blue-600" size={24} />
                  <span>lawerjoana477@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-700">
                  <Globe className="text-blue-600" size={24} />
                  <span>joanalawer.github.io</span>
                </div>
              </div>

              <div className="flex space-x-4">
                <a href="https://github.com/joanalawer" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white hover:shadow-lg transform hover:-translate-y-1 transition-all">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/joanalawer" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white hover:shadow-lg transform hover:-translate-y-1 transition-all">
                  <Linkedin size={24} />
                </a>
                <a href="https://x.com/joana_lawer" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white hover:shadow-lg transform hover:-translate-y-1 transition-all">
                  <Twitter size={24} />
                </a>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2026. By Joana Lawer | All Rights Reserved.</p>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all z-40"
        >
          <ChevronUp size={24} />
        </button>
      )}
    </div>
  );
}
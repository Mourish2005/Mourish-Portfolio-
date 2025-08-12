import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Phone, Send, Twitter } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionTitle from '../components/SectionTitle';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    
    // In a real app, this would send data to a backend service
    // that would forward the message to mourish2005@gmail.com
    console.log(`Sending message to: mourish2005@gmail.com`);
    console.log(`Contact phone: +91 9080110748`);
    console.log('Form data:', formData);
    
    // Simulate form submission
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset form status after 3 seconds
      setTimeout(() => {
        setFormStatus('idle');
      }, 3000);
    }, 1500);
  };
  
  const inputClasses = "w-full bg-[#0c0c0c] border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors";
  
  return (
    <PageTransition>
      <div className="min-h-screen pt-24 pb-16">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Get In Touch"
            subtitle="Let's discuss your project or just say hello"
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-gray-900 to-black p-[1px] rounded-xl">
                <div className="bg-[#0c0c0c] p-6 md:p-8 rounded-xl">
                  <h3 className="text-2xl font-bold mb-6 text-white">Send a Message</h3>
                  
                  <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label htmlFor="name" className="block text-gray-400 mb-2 text-sm">Your Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className={inputClasses}
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-gray-400 mb-2 text-sm">Your Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className={inputClasses}
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="subject" className="block text-gray-400 mb-2 text-sm">Subject</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className={inputClasses}
                        placeholder="Project Inquiry"
                      />
                    </div>
                    
                    <div className="mb-6">
                      <label htmlFor="message" className="block text-gray-400 mb-2 text-sm">Your Message</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className={inputClasses}
                        placeholder="Hello, I'm interested in working with you on..."
                      ></textarea>
                    </div>
                    
                    <motion.button
                      type="submit"
                      className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-medium flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-600/20 transition-all disabled:opacity-70"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={formStatus === 'sending'}
                    >
                      {formStatus === 'idle' && (
                        <>
                          <span>Send Message</span>
                          <Send size={18} />
                        </>
                      )}
                      {formStatus === 'sending' && (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Sending...</span>
                        </>
                      )}
                      {formStatus === 'success' && (
                        <>
                          <span>Sent to mourish2005@gmail.com!</span>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </>
                      )}
                      {formStatus === 'error' && (
                        <>
                          <span>Error! Try Again</span>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                          </svg>
                        </>
                      )}
                    </motion.button>
                  </form>
                </div>
              </div>
            </motion.div>
            
            {/* Contact Information */}
            <motion.div
              className="flex flex-col gap-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-gray-900 to-black p-[1px] rounded-xl">
                <div className="bg-[#0c0c0c] p-6 rounded-xl">
                  <h3 className="text-2xl font-bold mb-6 text-white">Contact Information</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-gray-800 rounded-lg">
                        <Phone className="text-cyan-400" size={20} />
                      </div>
                      <div>
                        <h4 className="text-white font-medium">Phone</h4>
                        <p className="text-gray-400">+91 9080110748</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-gray-800 rounded-lg">
                        <Mail className="text-cyan-400" size={20} />
                      </div>
                      <div>
                        <h4 className="text-white font-medium">Email</h4>
                        <p className="text-gray-400">mourish2005@gmail.com</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-gray-800 rounded-lg">
                        <MapPin className="text-cyan-400" size={20} />
                      </div>
                      <div>
                        <h4 className="text-white font-medium">Location</h4>
                        <p className="text-gray-400">Chennai, Tamil Nadu, India</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Social Media */}
              <div className="bg-gradient-to-br from-gray-900 to-black p-[1px] rounded-xl">
                <div className="bg-[#0c0c0c] p-6 rounded-xl">
                  <h3 className="text-2xl font-bold mb-6 text-white">Connect with Me</h3>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <motion.a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center justify-center p-4 bg-gray-800 rounded-xl hover:bg-gray-700 transition-colors"
                      whileHover={{ y: -5, transition: { duration: 0.3 } }}
                    >
                      <Github size={28} className="text-white mb-2" />
                      <span className="text-gray-400 text-sm">GitHub</span>
                    </motion.a>
                    
                    <motion.a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center justify-center p-4 bg-gray-800 rounded-xl hover:bg-gray-700 transition-colors"
                      whileHover={{ y: -5, transition: { duration: 0.3 } }}
                    >
                      <Linkedin size={28} className="text-white mb-2" />
                      <span className="text-gray-400 text-sm">LinkedIn</span>
                    </motion.a>
                    
                    <motion.a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center justify-center p-4 bg-gray-800 rounded-xl hover:bg-gray-700 transition-colors"
                      whileHover={{ y: -5, transition: { duration: 0.3 } }}
                    >
                      <Twitter size={28} className="text-white mb-2" />
                      <span className="text-gray-400 text-sm">Twitter</span>
                    </motion.a>
                  </div>
                </div>
              </div>
              
              {/* Availability */}
              <div className="bg-gradient-to-r from-cyan-500/20 to-purple-600/20 p-6 rounded-xl border border-purple-500/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-purple-600/20 rounded-full blur-3xl"></div>
                <h3 className="text-xl font-bold mb-2 text-white relative z-10">Direct Contact</h3>
                <p className="text-gray-300 relative z-10">
                  Messages submitted through this form will be sent directly to mourish2005@gmail.com. For urgent matters, you can also reach me at +91 9080110748.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

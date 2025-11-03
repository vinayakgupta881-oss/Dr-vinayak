import { useState, FormEvent } from 'react';
import { Send, Loader2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('https://formsubmit.co/ajax/vinayakgupta881@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _captcha: 'false'
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section className="py-16 px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute w-40 h-40 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-10 -top-20 -right-20 animate-pulse"></div>
        <div className="absolute w-40 h-40 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-10 -bottom-20 -left-20" style={{animation: 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) 2s infinite'}}></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold mb-8 border-b-2 border-gray-700 pb-4 hover:border-white transition-colors duration-300 inline-block">
          CONTACT ME
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6 p-8 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-gray-500 transition-all duration-500">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="group">
              <label htmlFor="name" className="block text-gray-300 mb-2 font-medium group-hover:text-white transition-colors">
                Name
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-white focus:bg-gray-600 transition-all duration-300 text-white"
                placeholder="Your name"
              />
            </div>

            <div className="group">
              <label htmlFor="email" className="block text-gray-300 mb-2 font-medium group-hover:text-white transition-colors">
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-white focus:bg-gray-600 transition-all duration-300 text-white"
                placeholder="your.email@example.com"
              />
            </div>
          </div>

          <div className="group">
            <label htmlFor="subject" className="block text-gray-300 mb-2 font-medium group-hover:text-white transition-colors">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              required
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-white focus:bg-gray-600 transition-all duration-300 text-white"
              placeholder="Subject of your message"
            />
          </div>

          <div className="group">
            <label htmlFor="message" className="block text-gray-300 mb-2 font-medium group-hover:text-white transition-colors">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={6}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-white focus:bg-gray-600 transition-all duration-300 text-white resize-none"
              placeholder="Your message..."
            />
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full md:w-auto px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Send Message
              </>
            )}
          </button>

          {status === 'success' && (
            <p className="text-green-400 font-medium animate-in fade-in duration-300">Message sent successfully!</p>
          )}

          {status === 'error' && (
            <p className="text-red-400 font-medium animate-in fade-in duration-300">Failed to send message. Please try again.</p>
          )}
        </form>
      </div>

      <footer className="mt-16 text-center text-gray-500 border-t border-gray-800 pt-8 hover:text-gray-400 transition-colors duration-300">
        <p>&copy; {new Date().getFullYear()} Dr Vinayak Gupta. All rights reserved.</p>
      </footer>
    </section>
  );
}

import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  // NEW: State to track your form fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'Full-time Role',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      // Points to your local Node.js server
      const response = await fetch('http://localhost:5000/api/send-mail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        // Clear form after success
        setFormData({ name: '', email: '', type: 'Full-time Role', message: '' });
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (err) {
      console.error("SMTP Error:", err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-20">
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-8">Get in <span className="text-blue-600">Touch.</span></h1>
              <p className="text-xl text-slate-600 leading-relaxed max-w-md">
                Interested in starting a project or just want to chat about engineering? Reach out below.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6 items-center">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl text-blue-600">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Send an Email</h4>
                  <a href="mailto:hammadarshad470@gmail.com" className="text-xl font-bold hover:text-blue-600 transition-colors">hammadarshad470@gmail.com</a>
                </div>
              </div>
              <div className="flex gap-6 items-center">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl text-blue-600">
                  <i className="fa-brands fa-linkedin-in"></i>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">LinkedIn Profile</h4>
                  <a href="https://www.linkedin.com/in/hammad-arshad-691553379/" target="_blank" rel="noopener noreferrer" className="text-xl font-bold hover:text-blue-600 transition-colors">Hammad Arshad</a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="bg-white p-10 lg:p-14 rounded-[3rem] shadow-xl border border-slate-100 space-y-10">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
                  <input 
                    required 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-medium text-slate-900" 
                    placeholder="John Doe" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
                  <input 
                    required 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-medium text-slate-900" 
                    placeholder="john@example.com" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Inquiry Type</label>
                <select 
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-medium text-slate-900"
                >
                  <option>Full-time Role</option>
                  <option>Project Consultancy</option>
                  <option>Speaker Request</option>
                  <option>General Inquiry</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Your Message</label>
                <textarea 
                  required 
                  rows={5} 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-medium text-slate-900 resize-none" 
                  placeholder="Tell me about your inquiry..."
                ></textarea>
              </div>

              <button 
                disabled={status !== 'idle'}
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-2xl transition-all shadow-xl shadow-blue-100 flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {status === 'idle' ? (
                  <>Send Message <i className="fa-solid fa-paper-plane"></i></>
                ) : status === 'sending' ? (
                  <><i className="fa-solid fa-spinner animate-spin"></i> Processing...</>
                ) : status === 'success' ? (
                  <>Inquiry Sent Successfully <i className="fa-solid fa-check"></i></>
                ) : (
                  <>Error Sending <i className="fa-solid fa-circle-exclamation"></i></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
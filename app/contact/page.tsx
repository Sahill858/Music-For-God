// app/contact/page.tsx
'use client';

import { useState, FormEvent } from 'react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('idle');
    
    // --- In a real application, replace this with an API call ---
    // Example: fetch('/api/contact', { method: 'POST', body: JSON.stringify({ name, email, message })})

    try {
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate delay
        console.log({ name, email, message });
        setStatus('success');
        setName(''); setEmail(''); setMessage(''); // Clear form on success
    } catch (error) {
        setStatus('error');
    } finally {
        setLoading(false);
    }
  };
  
  // Reuse classes from LoginForm.module.css for professional form styling
  const formStyles = {
    input: "contact-input", 
    label: "contact-label", 
    button: "contact-button",
    // We'll define these basic classes in the style block below
  };

  return (
    <section className="page-section">
      <div className="content-container contact-layout">
        
        <div className="contact-info">
          <h1 className="page-title"> Get in Touch</h1>
          <p>
We'd love to hear from you! Whether you have a question about a tone package, need support, or just want to share your music, please use the form or the links below.
          </p>
          
          <div className="details-card">
            <h3>Direct Contact</h3>
            <p><strong>Contact:</strong> 7898135368</p>
            <p><strong>Email:</strong> sahasahu135@gmail.com</p>
            <p>
              <strong>YouTube:</strong> 
              {/* --- FIX APPLIED HERE --- */}
              <a 
                href="https://www.youtube.com/@musicforgod8008" 
                target="_blank" 
                rel="noopener noreferrer"
              > MusicForGodChannel
              </a>
              {/* --- END FIX --- */}
            </p>
            <p><strong>Hours:</strong> Mon - Fri, 9am - 5pm IST</p>
          </div>
        </div>

        <div className="contact-form-card">
          <h2 className="form-heading">Send Us a Message</h2>
          <form onSubmit={handleSubmit}>

            {/* Name Input */}
            <div className="input-group">
              <label htmlFor="name" className={formStyles.label}>Your Name</label>
              <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className={formStyles.input} />
            </div>

            {/* Email Input */}
            <div className="input-group">
              <label htmlFor="email" className={formStyles.label}>Your Email</label>
              <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={formStyles.input} />
            </div>

            {/* Message Textarea */}
            <div className="input-group">
              <label htmlFor="message" className={formStyles.label}>Message</label>
              <textarea id="message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} required className={formStyles.input}></textarea>
            </div>

            {status === 'success' && <p className="status-message success">Thank you! Your message has been sent successfully.</p>}
            {status === 'error' && <p className="status-message error">Sorry, there was an issue sending your message. Please try again later.</p>}

            <button type="submit" disabled={loading} className={formStyles.button}>
              {loading ? 'Sending...' : 'Submit Message'}
            </button>
          </form>
        </div>
      </div>
      
      {/* Basic Contact Form Styling (add to your app/globals.css or use internal <style jsx>) */}
      <style jsx>{`
        .contact-layout {
            display: grid;
            grid-template-columns: 1fr 1.5fr; /* Info on left, Form on right */
            gap: 4rem;
        }
        @media (max-width: 768px) {
            .contact-layout {
                grid-template-columns: 1fr;
            }
        }
        .contact-info {
            padding-right: 2rem;
        }
        .details-card {
            margin-top: 2rem;
            padding: 1.5rem;
            background-color: #f9fafb;
            border-radius: 8px;
            border-left: 4px solid #10b981;
        }
        .details-card h3 {
            color: #1f2937;
            margin-top: 0;
        }
        
        .contact-form-card {
            background: white;
            padding: 2rem;
            border-radius: 10px;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
        }
        .form-heading {
            font-size: 1.5rem;
            margin-bottom: 1.5rem;
            color: #1f2937;
        }
        .input-group {
            margin-bottom: 1rem;
        }
        
        /* Reused/Defined Form Styles */
        .contact-label {
            display: block;
            font-size: 0.9rem;
            font-weight: 600;
            color: #374151;
            margin-bottom: 0.4rem;
        }
        .contact-input {
            width: 100%;
            padding: 0.75rem 1rem;
            border: 1px solid #d1d5db; 
            border-radius: 6px;
            font-size: 1rem;
            transition: border-color 0.2s, box-shadow 0.2s;
            box-sizing: border-box; 
        }
        .contact-input:focus {
            border-color: #3b82f6; 
            outline: none;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2); 
        }
        .contact-button {
            background-color: #10b981;
            color: white;
            border: none;
            border-radius: 6px;
            padding: 0.75rem 1rem;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: background-color 0.2s, opacity 0.2s;
            width: 100%;
            margin-top: 1rem;
        }
        .contact-button:hover:not(:disabled) {
            background-color: #059669;
        }
        .status-message {
            padding: 1rem;
            border-radius: 6px;
            text-align: center;
            margin-bottom: 1rem;
            font-weight: 500;
        }
        .status-message.success {
            background-color: #d1fae5; 
            color: #065f46;
            border: 1px solid #34d399;
        }
        .status-message.error {
            background-color: #fee2e2; 
            color: #991b1b;
            border: 1px solid #f87171;
        }
        a {
            color: inherit; /* Ensures the link color matches the surrounding text */
            text-decoration: none;
        }
        a:hover {
            text-decoration: underline;
        }
      `}</style>
    </section>
  );
}
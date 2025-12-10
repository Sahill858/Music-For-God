// components/SignUpForm.tsx
'use client'; 

import { useState, FormEvent } from 'react';
import styles from './LoginForm.module.css'; // Reusing the same professional styles!

export default function SignUpForm() {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // 1. Client-Side Validation
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      setLoading(false);
      return;
    }
    
    // --- Replace this with your actual Registration API call ---
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000)); 

      console.log('Registering user:', { name, email });
      
      // Simulate successful registration
      alert('Registration Successful! Redirecting to login...');
      // In a real app, use useRouter().push('/login');
      
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Registration failed due to an unexpected error.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Join Music for God</h2>
      <p className={styles.subtitle}>Create your new account.</p>

      <form onSubmit={handleSubmit} className={styles.form}>
        
        {/* Name Input */}
        <div className={styles.inputGroup}>
          <label htmlFor="name" className={styles.label}>Full Name</label>
          <input
            type="text"
            id="name"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className={styles.input}
            disabled={loading}
          />
        </div>

        {/* Email Input */}
        <div className={styles.inputGroup}>
          <label htmlFor="email" className={styles.label}>Email Address</label>
          <input
            type="email"
            id="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={styles.input}
            disabled={loading}
          />
        </div>

        {/* Password Input */}
        <div className={styles.inputGroup}>
          <label htmlFor="password" className={styles.label}>Password</label>
          <input
            type="password"
            id="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className={styles.input}
            disabled={loading}
          />
        </div>
        
        {/* Confirm Password Input (New Field) */}
        <div className={styles.inputGroup}>
          <label htmlFor="confirmPassword" className={styles.label}>Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className={styles.input}
            disabled={loading}
          />
        </div>
        
        {/* Error Message */}
        {error && <p className={styles.error}>{error}</p>}

        {/* Submit Button */}
        <button
          type="submit"
          className={styles.button}
          disabled={loading}
        >
          {loading ? 'Registering...' : 'Create Account'}
        </button>

        <div className={styles.footerLink}>
          Already have an account? <a href="/login">Sign In</a>
        </div>
      </form>
    </div>
  );
}
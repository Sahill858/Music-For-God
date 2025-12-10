// components/LoginForm.tsx
'use client'; 

import { useState, FormEvent } from 'react';
import styles from './LoginForm.module.css'; // Import the CSS Module

export default function LoginForm() {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Type the event as FormEvent<HTMLFormElement> for proper submission handling
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // --- API Call Simulation ---
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500)); 

      if (email === 'admin@music.com' && password === '12345') {
        alert('Login Successful! Redirecting...');
        // In a real app, use next/navigation's useRouter().push('/dashboard');
      } else {
        throw new Error('Invalid email or password provided.');
      }
    } catch (err) {
      // TypeScript type guard for Error object
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Welcome to Music for God</h2>
      <p className={styles.subtitle}>Please sign in to continue to your account.</p>

      <form onSubmit={handleSubmit} className={styles.form}>
        
        {/* Email Input */}
        <div className={styles.inputGroup}>
          <label htmlFor="email" className={styles.label}>Email Address</label>
          <input
            type="email"
            id="email"
            placeholder="your@email.com"
            value={email}
            // Input change events are typed as React.ChangeEvent<HTMLInputElement>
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
        
        {/* Error Message */}
        {error && <p className={styles.error}>{error}</p>}

        {/* Submit Button */}
        <button
          type="submit"
          className={styles.button}
          disabled={loading}
        >
          {loading ? 'Authenticating...' : 'Sign In'}
        </button>

        <div className={styles.footerLink}>
          Don't have an account? <a href="/signup">Sign Up</a>
        </div>
      </form>
    </div>
  );
}
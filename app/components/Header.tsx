// components/Header.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
// Import the types we created
import { User, AuthContextType } from '@/types/user';


// Placeholder hook for authentication state (to be implemented in Phase 3)
// --- UPDATED useAuth Hook with Typing ---
const useAuth = (): AuthContextType => {
    // For now, hardcode a logged-out state. 
    // We explicitly define the return value matches the AuthContextType
    return { 
        user: null, // user is explicitly null
        isLoading: false, 
        logout: () => alert('Logging out...') 
    }; 
    
    // --- TEMPORARY LOGGED-IN STATE EXAMPLE (Uncomment to test logged-in view) ---
    /*
    const mockUser: User = {
        id: '123',
        name: 'Saha Sahu', // Now TypeScript knows 'name' exists
        email: 'sahasahu135@gmail.com'
    };
    return {
        user: mockUser,
        isLoading: false,
        logout: () => alert('Logging out...')
    };
    */
};
// --- END useAuth Hook ---
export default function Header() {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Tones & Rhythms', href: '/shop' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="app-header">
      <div className="header-content">
        {/* Left Side: Logo/Brand */}
        <div className="brand">
          <Link href="/">
            <span className="logo-text"> Music For God</span>
          </Link>
        </div>

        {/* Center: Main Navigation */}
        <nav className="main-nav">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className={`nav-link ${pathname === link.href ? 'active' : ''}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Side: Auth/Cart */}
        <div className="auth-actions">
          {isLoading ? (
            <span>Loading...</span>
          ) : user ? (
            <>
              <Link href="/cart" className="action-link">🛒 Cart</Link>
              <span className="user-name">Welcome, {user.name}</span>
              <button onClick={logout} className="logout-button">Logout</button>
            </>
          ) : (
            <>
              <Link href="/login" className="action-link">Sign In</Link>
              <Link href="/signup" className="action-link primary-button">Sign Up</Link>
            </>
          )}
        </div>
      </div>
      {/* CSS for Header (You'll put this in app/globals.css) */}
      <style jsx global>{`
        .app-header {
          background-color: #ffffff;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          padding: 1rem 2rem;
          position: sticky;
          top: 0;
          z-index: 1000;
        }
        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1200px; /* Optional: Center header content */
          margin: 0 auto; 
        }
        .logo-text {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1f2937; /* Dark text */
          cursor: pointer;
          text-decoration: none;
        }
        .main-nav {
          display: flex;
          gap: 1.5rem;
        }
        .nav-link {
          color: #4b5563; /* Muted text */
          text-decoration: none;
          padding: 0.5rem;
          font-weight: 500;
          transition: color 0.2s, border-bottom 0.2s;
        }
        .nav-link:hover, .nav-link.active {
          color: #10b981; /* Primary brand color (Green/Teal for music) */
          border-bottom: 2px solid #10b981;
        }
        .auth-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .action-link {
          color: #3b82f6; /* Blue secondary color */
          text-decoration: none;
        }
        .primary-button {
          background-color: #10b981;
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          text-decoration: none;
          transition: background-color 0.2s;
        }
        .primary-button:hover {
          background-color: #059669;
        }
        .logout-button {
            border: none;
            background: none;
            color: #ef4444; /* Red for danger action */
            cursor: pointer;
            font-size: 1rem;
            font-weight: 500;
        }
      `}</style>
    </header>
  );
}
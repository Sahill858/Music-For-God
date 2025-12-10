// app/login/page.tsx

import LoginForm from '../components/LoginForm';

// By default, App Router components are async Server Components
export default function LoginPage() {
  return (
    <div className="login-page-container">
      {/* The login-page-container class should be defined in your global CSS 
        (e.g., app/globals.css) to center the LoginForm.
      */}
      <LoginForm />
    </div>
  );
}
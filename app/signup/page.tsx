// app/signup/page.tsx

import SignUpForm from '../components/SignUpForm';

export default function SignUpPage() {
  return (
    // Reuse the professional centering container style
    <div className="login-page-container">
      <SignUpForm />
    </div>
  );
}
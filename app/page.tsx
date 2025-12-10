"use client";
import Link from "next/link";

// app/page.tsx
export default function HomePage() {
  return (
    <section className="hero-section">
      <div className="hero-text-content">
        <h1>High-Quality Tones & Rhythms for Worship and Production</h1>
        <p>Elevate your music with custom sounds designed for the worship environment, crafted by the team at Music For God.</p>
        <Link href="/shop" className="primary-button hero-button">Browse Tones & Rhythms</Link>
      </div>
      {/*  */}
      
      {/* Add more content sections here (e.g., featured products, testimonials) */}
      <style jsx>{`
        .hero-section {
          padding: 4rem 2rem;
          text-align: center;
          /* Add background image or gradient styles here */
        }
        .hero-text-content {
          max-width: 800px;
          margin: 0 auto;
        }
        .hero-text-content h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
          color: #1f2937;
        }
        .hero-text-content p {
          font-size: 1.25rem;
          color: #4b5563;
          margin-bottom: 2rem;
        }
        .hero-button {
            display: inline-block;
            padding: 0.75rem 2rem;
            font-size: 1.1rem;
        }
      `}</style>
    </section>
  );
}
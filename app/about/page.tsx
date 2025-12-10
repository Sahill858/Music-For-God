// app/about/page.tsx
"use client";
export default function AboutPage() {
  return (
    <section className="page-section">
      <div className="content-container">
        
        <h1 className="page-title">Our Mission: Music For God</h1>
        
        <p className="intro-paragraph">
          Welcome! We are the team behind the "Music For God" YouTube channel, dedicated to providing high-quality, faith-focused music resources. Our mission is simple: to equip musicians and worship leaders with the tools they need to enhance their musical offerings, whether in church, studio, or at home.
        </p>

        <div className="mission-details">
          <h2>What We Offer</h2>
          <ul>
            <li>
              Tutorials & Education: Through our YouTube channel, we provide clear, step-by-step tutorials for piano and keyboard, making complex music theory and song arrangement accessible.
            </li>
            <li>
              Worship Resources: We upload worship songs, arrangements, and backing tracks to support your musical journey.
            </li>
            <li>
              Professional Tones & Rhythms: This website is the culmination of our sound design work, offering custom-crafted rhythms and tones for purchase, designed to integrate seamlessly into modern worship settings.
            </li>
          </ul>
        </div>

        <div className="vision-statement">
          <h2>Our Commitment to Quality</h2>
          <p>
            Every product—from a simple rhythm pattern to a complex tone bank—is meticulously created to ensure the highest audio quality and musicality. We stand by our resources because we use them ourselves. Thank you for supporting our work and allowing us to be a part of your music.
          </p>
          <a href="/contact" className="contact-link">Have a question? Get in touch with our team.</a>
        </div>

      </div>
      
      {/* Basic page styling (add to your app/globals.css or use internal <style jsx>) */}
      <style jsx>{`
        .page-section {
            padding: 4rem 2rem;
            max-width: 900px;
            margin: 0 auto;
        }
        .content-container {
            line-height: 1.6;
        }
        .page-title {
            font-size: 2.5rem;
            font-weight: 700;
            color: #1f2937;
            margin-bottom: 2rem;
            border-bottom: 2px solid #e5e7eb;
            padding-bottom: 0.5rem;
        }
        .intro-paragraph {
            font-size: 1.15rem;
            margin-bottom: 3rem;
            color: #4b5563;
        }
        .mission-details h2, .vision-statement h2 {
            font-size: 1.75rem;
            color: #10b981; /* Brand accent color */
            margin-top: 2rem;
            margin-bottom: 1rem;
        }
        .mission-details ul {
            list-style: disc;
            margin-left: 1.5rem;
        }
        .mission-details li {
            margin-bottom: 1rem;
            color: #374151;
        }
        .contact-link {
            display: inline-block;
            margin-top: 1.5rem;
            color: #3b82f6; /* Secondary accent */
            font-weight: 600;
            text-decoration: none;
        }
        .contact-link:hover {
            text-decoration: underline;
        }
      `}</style>
    </section>
  );
}
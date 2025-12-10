'use client';
// app/shop/page.tsx
import Link from 'next/link';
import { mockProducts } from '../lib/mockProducts'; // Assuming @/lib resolves to lib/
import { Product } from '@/types/product';
import Image from 'next/image';

// --- Reusable Client Component: Product Card ---
// In a real app, this would be in components/ProductCard.tsx
function ProductCard({ product }: { product: Product }) {
  // Use a placeholder image path until you add real images to /public/images
  const imgSrc = product.imageUrl.startsWith('/') ? product.imageUrl : '/images/placeholder.jpg';

  return (
    <div className="product-card">
      <div className="product-image-container">
        {/* Use next/image for optimized images */}
        <Image 
          src={imgSrc} 
          alt={product.name} 
          width={300} 
          height={200} 
          objectFit="cover"
        />
        <span className="category-tag">{product.category}</span>
      </div>
      
      <div className="product-details">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-instrument">{product.instrument}</p>
        <p className="product-description">{product.description.substring(0, 70)}...</p>
      </div>

      <div className="product-actions">
        <span className="product-price">₹{product.price.toFixed(2)}</span>
        {/* The Add to Cart Button will be a Client Component hook */}
        <button className="add-to-cart-button">
          Add to Cart 🛒
        </button>
      </div>
      
    </div>
  );
}
// --- End Product Card Component ---


// --- Main Shop Page Component ---
export default function ShopPage() {
  const categories = ['All', 'Tone', 'Rhythm', 'Worship Pack'];
  const instruments = ['All', 'Keyboard', 'Piano', 'Synth'];
  
  // In a real app, you would fetch data here using useQuery or static fetching
  const products = mockProducts; 

  return (
    <section className="shop-section">
      <header className="shop-header">
        <h1>Tones & Rhythms Store</h1>
        <p>Browse our custom-designed sounds for worship and music production.</p>
      </header>

      <div className="shop-layout-grid">
        {/* Sidebar for Filters (Static for now) */}
        <aside className="shop-sidebar">
          <h2>Filter</h2>
          <div className="filter-group">
            <h4>Category</h4>
            {categories.map(cat => (
              <label key={cat} className="filter-item">
                <input type="checkbox" name="category" value={cat} /> {cat}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h4>Instrument</h4>
            {instruments.map(inst => (
              <label key={inst} className="filter-item">
                <input type="checkbox" name="instrument" value={inst} /> {inst}
              </label>
            ))}
          </div>
        </aside>

        {/* Product Grid */}
        <main className="product-list-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </main>
      </div>

      <style jsx global>{`
        /* Global Shop Page Styling */
        .shop-section {
          padding: 2rem 4rem;
          max-width: 1400px;
          margin: 0 auto;
        }
        .shop-header {
          text-align: center;
          margin-bottom: 3rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #e5e7eb;
        }
        .shop-layout-grid {
          display: grid;
          grid-template-columns: 250px 1fr; /* Fixed sidebar, flexible content */
          gap: 3rem;
        }
        
        /* Sidebar Styling */
        .shop-sidebar {
          padding: 1rem;
          border-right: 1px solid #e5e7eb;
        }
        .shop-sidebar h2 {
            font-size: 1.5rem;
            color: #1f2937;
            margin-bottom: 1.5rem;
        }
        .filter-group {
            margin-bottom: 2rem;
        }
        .filter-group h4 {
            font-size: 1rem;
            color: #4b5563;
            margin-bottom: 0.75rem;
            font-weight: 600;
        }
        .filter-item {
            display: block;
            margin-bottom: 0.5rem;
            font-size: 0.95rem;
            color: #374151;
            cursor: pointer;
        }

        /* Product Grid Styling */
        .product-list-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }
        
        /* Product Card Styling */
        .product-card {
          background: white;
          border-radius: 10px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
          overflow: hidden;
          transition: transform 0.3s, box-shadow 0.3s;
          display: flex;
          flex-direction: column;
        }
        .product-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
        }
        .product-image-container {
            width: 100%;
            height: 200px; /* Fixed height for consistent look */
            position: relative;
            overflow: hidden;
        }
        .category-tag {
            position: absolute;
            top: 10px;
            right: 10px;
            background-color: #10b981; /* Brand accent color */
            color: white;
            padding: 0.3rem 0.6rem;
            border-radius: 4px;
            font-size: 0.8rem;
            font-weight: 600;
        }
        .product-details {
            padding: 1rem 1.25rem;
            flex-grow: 1;
        }
        .product-name {
            font-size: 1.3rem;
            color: #1f2937;
            margin-bottom: 0.25rem;
        }
        .product-instrument {
            font-size: 0.85rem;
            color: #6b7280;
            margin-bottom: 0.75rem;
        }
        .product-description {
            font-size: 0.95rem;
            color: #4b5563;
        }
        .product-actions {
            padding: 1.25rem;
            border-top: 1px solid #f3f4f6;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .product-price {
            font-size: 1.5rem;
            font-weight: 700;
            color: #1f2937;
        }
        .add-to-cart-button {
            background-color: #3b82f6; /* Secondary blue */
            color: white;
            border: none;
            padding: 0.6rem 1rem;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 600;
            transition: background-color 0.2s;
        }
        .add-to-cart-button:hover {
            background-color: #2563eb;
        }
      `}</style>
    </section>
  );
}
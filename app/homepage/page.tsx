'use client';

import { useState, useEffect } from 'react';
import ImageUpload from '../../components/ImageUpload';

export default function Homepage() {
  const [heroImage, setHeroImage] = useState<string>('');
  const [featureImages, setFeatureImages] = useState<string[]>([]);
  const [showUpload, setShowUpload] = useState(false);
  const [uploadTarget, setUploadTarget] = useState<'hero' | 'feature' | null>(null);
  const [featureBlockImages, setFeatureBlockImages] = useState<string[]>([]);

  // Fetch existing images from blob storage on component mount
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch('/api/list-images');
        if (response.ok) {
          const data = await response.json();
          // Use the first 3 images for the feature blocks
          if (data.images && data.images.length > 0) {
            setFeatureBlockImages(data.images.slice(0, 3).map((img: any) => img.url));
          }
        }
      } catch (error) {
        console.error('Error fetching images:', error);
      }
    };
    fetchImages();
  }, []);

  const handleImageUpload = (url: string) => {
    if (uploadTarget === 'hero') {
      setHeroImage(url);
    } else if (uploadTarget === 'feature') {
      setFeatureImages([...featureImages, url]);
    }
    setShowUpload(false);
    setUploadTarget(null);
  };

  const openUploadModal = (target: 'hero' | 'feature') => {
    setUploadTarget(target);
    setShowUpload(true);
  };

  return (
    <>
      <main className="min-h-[calc(100vh-80px)]">
        <div className="p-8">
          <div className="text-center py-16 px-4 max-w-[800px] mx-auto relative">
            {heroImage && (
              <div className="absolute inset-0 z-0 overflow-hidden rounded-lg">
                <img
                  src={heroImage}
                  alt="Hero background"
                  className="w-full h-full object-cover opacity-10"
                />
              </div>
            )}

            <div className="relative z-10">
              <h1 className="text-[3rem] font-bold mb-4 text-[#1a1a1a] md:text-[3rem] sm:text-[2rem]">
                Make AI Work For You
              </h1>
              <p className="text-[1.25rem] text-[#666] mb-8 md:text-[1.25rem] sm:text-base">
                Delivering AI solutions that deliver real business results
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <button className="px-8 py-3 bg-[#0070f3] text-white rounded-lg font-medium hover:bg-[#0051cc] transition-all duration-300">
                  Contact Us
                </button>
              </div>
            </div>
          </div>

          <section className="max-w-[1200px] mx-auto mt-16 px-4">
            <div className="flex items-center justify-center gap-4 mb-12">
              <h2 className="text-center text-[2rem] font-bold text-[#1a1a1a]">
                Leverage AI With Confidence
              </h2>
            </div>

            {/* Display uploaded feature images */}
            {featureImages.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
                {featureImages.map((image, index) => (
                  <div key={index} className="relative aspect-square overflow-hidden rounded-lg border border-gray-200">
                    <img
                      src={image}
                      alt={`Feature ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                    <button
                      onClick={() => setFeatureImages(featureImages.filter((_, i) => i !== index))}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 transition-colors"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-[#f9f9f9] rounded-lg overflow-hidden">
                {featureBlockImages[2] && (
                  <div className="h-48 w-full">
                    <img
                      src={featureBlockImages[2]}
                      alt="Immediate Impact"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-8 text-center">
                  <h3 className="text-[1.25rem] mb-4 text-[#1a1a1a]">
                    Immediate Impact
                  </h3>
                  <p className="text-[#666] leading-relaxed">
                    We focus on areas where AI can drive immediate efficiency and boost productivity
                  </p>
                </div>
              </div>
              <div className="bg-[#f9f9f9] rounded-lg overflow-hidden">
                {featureBlockImages[0] && (
                  <div className="h-48 w-full">
                    <img
                      src={featureBlockImages[0]}
                      alt="Custom AI Workflows"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-8 text-center">
                  <h3 className="text-[1.25rem] mb-4 text-[#1a1a1a]">
                    Custom AI Workflows
                  </h3>
                  <p className="text-[#666] leading-relaxed">
                    Tailored AI solutions for your unique business
                  </p>
                </div>
              </div>
              <div className="bg-[#f9f9f9] rounded-lg overflow-hidden">
                {featureBlockImages[1] && (
                  <div className="h-48 w-full">
                    <img
                      src={featureBlockImages[1]}
                      alt="Turnkey Solution"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-8 text-center">
                  <h3 className="text-[1.25rem] mb-4 text-[#1a1a1a]">
                    Turnkey Solutions
                  </h3>
                  <p className="text-[#666] leading-relaxed">
                    We manage every detail, from design to final delivery
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Industry Niches Section */}
          <section className="max-w-[1400px] mx-auto mt-16 px-4 pb-16">
            <h2 className="text-center text-[2rem] font-bold mb-12 text-[#1a1a1a]">
              Our Industry Niches
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="relative h-40 bg-[#0070f3] rounded-lg overflow-hidden hover:bg-[#0051cc] transition-all duration-300 cursor-pointer">
                <div className="flex flex-col items-center justify-center h-full px-4 gap-2">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L4 7v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V7l-8-5zm0 2.18l6 3.71v5.01c0 4.47-2.98 8.57-6 9.88-3.02-1.31-6-5.41-6-9.88V7.89l6-3.71z" />
                    <path d="M12 7L9 10l1.41 1.41L12 9.83l3.59 3.58L17 12l-5-5z" />
                  </svg>
                  <h3 className="text-xl font-bold text-white text-center">Insurance</h3>
                </div>
              </div>
              <div className="relative h-40 bg-[#0070f3] rounded-lg overflow-hidden hover:bg-[#0051cc] transition-all duration-300 cursor-pointer">
                <div className="flex flex-col items-center justify-center h-full px-4 gap-2">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
                  </svg>
                  <h3 className="text-xl font-bold text-white text-center">Accounting</h3>
                </div>
              </div>
              <div className="relative h-40 bg-[#0070f3] rounded-lg overflow-hidden hover:bg-[#0051cc] transition-all duration-300 cursor-pointer">
                <div className="flex flex-col items-center justify-center h-full px-4 gap-2">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 8h-2v3h-3v2h3v3h2v-3h3v-2h-3zM4 8h8v2H4zM4 13h8v2H4zM4 18h8v2H4z" />
                    <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h8.5c-.31-.62-.5-1.3-.5-2H4V6h16v6.08c.72.1 1.41.33 2 .67V6c0-1.11-.89-2-2-2z" fill="currentColor" />
                  </svg>
                  <h3 className="text-xl font-bold text-white text-center">Healthcare</h3>
                </div>
              </div>
              <div className="relative h-40 bg-[#0070f3] rounded-lg overflow-hidden hover:bg-[#0051cc] transition-all duration-300 cursor-pointer">
                <div className="flex flex-col items-center justify-center h-full px-4 gap-2">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" />
                  </svg>
                  <h3 className="text-xl font-bold text-white text-center leading-tight">Real Estate & Property Management</h3>
                </div>
              </div>
              <div className="relative h-40 bg-[#0070f3] rounded-lg overflow-hidden hover:bg-[#0051cc] transition-all duration-300 cursor-pointer">
                <div className="flex flex-col items-center justify-center h-full px-4 gap-2">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    <path d="M19 14v-2c1.38 0 2.5-1.12 2.5-2.5S20.38 7 19 7c-.72 0-1.38.31-1.83.82l-1.42-1.42c.86-.86 2.03-1.4 3.25-1.4 2.48 0 4.5 2.02 4.5 4.5S21.48 14 19 14z" />
                  </svg>
                  <h3 className="text-xl font-bold text-white text-center leading-tight">Recruiting & HR Agencies</h3>
                </div>
              </div>
              <div className="relative h-40 bg-[#0070f3] rounded-lg overflow-hidden hover:bg-[#0051cc] transition-all duration-300 cursor-pointer">
                <div className="flex flex-col items-center justify-center h-full px-4 gap-2">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 5.5C13 3.5 15 2 17.5 2c1.38 0 2.64.56 3.54 1.46.9.9 1.46 2.16 1.46 3.54 0 2.5-2 4.5-4 6l-6.5 5.5-6.5-5.5c-2-1.5-4-3.5-4-6 0-1.38.56-2.64 1.46-3.54C3.86 2.56 5.12 2 6.5 2 9 2 11 3.5 12 5.5z" />
                    <path d="M6 14c-1.5 0-3 .5-3 2s1 2 2 2.5c.5.25 1-.25 1.5-.75L9 14.5c.5-.5 1-.5 1.5 0l2.5 3.25c.5.5 1 1 1.5.75 1-.5 2-1 2-2.5 0-1.5-1.5-2-3-2H6z" opacity="0.5" />
                  </svg>
                  <h3 className="text-xl font-bold text-white text-center">Nonprofits</h3>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer Section */}
      <footer className="bg-[#1a365d] text-white py-16">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Let's Stay In Touch */}
            <div className="lg:col-span-1">
              <h3 className="text-2xl font-bold mb-6">Stay In Touch</h3>
              <form className="flex flex-col gap-3">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  className="w-full px-4 py-2 bg-[#2c5282] border border-[#2d3748] rounded text-white placeholder-gray-400 focus:outline-none focus:border-[#0070f3]"
                />
                <button
                  type="submit"
                  className="w-full px-6 py-2 bg-[#0070f3] hover:bg-[#0051cc] rounded font-medium transition-colors"
                >
                  Submit
                </button>
              </form>
            </div>

            {/* How to Contact Us */}
            <div>
              <h3 className="text-lg font-bold mb-6 uppercase">How to Contact Us</h3>
              <div className="space-y-3 text-gray-300">
                <p>123 Innovation Drive, Suite 500</p>
                <p>San Francisco, CA 94105</p>
                <p className="mt-4">(555) 401-4148</p>
                <p>hello@apexai.com</p>
              </div>
            </div>

            {/* Menu */}
            <div>
              <h3 className="text-lg font-bold mb-6 uppercase">Menu</h3>
              <ul className="space-y-3 text-gray-300">
                <li><a href="/about" className="hover:text-[#0070f3] transition-colors">About Us</a></li>
                <li><a href="/industries" className="hover:text-[#0070f3] transition-colors">Industry Niches</a></li>
                <li><a href="/solutions" className="hover:text-[#0070f3] transition-colors">Solutions</a></li>
                <li><a href="/blog" className="hover:text-[#0070f3] transition-colors">Blog</a></li>
                <li><a href="/contact" className="hover:text-[#0070f3] transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Our Services */}
            <div>
              <h3 className="text-lg font-bold mb-6 uppercase">AI Solutions</h3>
              <ul className="space-y-3 text-gray-300">
                <li>Custom AI Workflows</li>
                <li>Process Automation</li>
                <li>AI Training & Support</li>
              </ul>
            </div>
          </div>

          {/* Copyright Section */}
          <div className="mt-12">
            <div className="text-right">
              <p className="text-gray-400 text-sm">© 2025 Apex AI | All Rights Reserved</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-lg w-full relative">
            <button
              onClick={() => {
                setShowUpload(false);
                setUploadTarget(null);
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl font-light w-8 h-8 flex items-center justify-center"
            >
              ×
            </button>
            <h2 className="text-xl font-bold mb-4 text-gray-900">
              Upload {uploadTarget === 'hero' ? 'Hero' : 'Feature'} Image
            </h2>
            <ImageUpload onUploadSuccess={handleImageUpload} />
          </div>
        </div>
      )}
    </>
  );
}
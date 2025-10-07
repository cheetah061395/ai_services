export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-[#0070f3] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Apex AI</h1>
          <p className="text-xl md:text-2xl opacity-95">
            Transforming businesses through intelligent AI solutions that deliver measurable results
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Our Mission</h2>
              <p className="text-lg text-[#666] mb-4">
                At Apex AI, we believe that artificial intelligence should be accessible, practical, and 
                transformative for businesses of all sizes. Our mission is to bridge the gap between 
                cutting-edge AI technology and real-world business applications.
              </p>
              <p className="text-lg text-[#666]">
                We specialize in creating custom AI workflows that integrate seamlessly into your existing 
                operations, driving immediate efficiency gains and long-term competitive advantages.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#0070f3] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Understand Your Needs</h3>
                    <p className="text-[#666]">We start by deeply understanding your unique business challenges</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#0070f3] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Design Custom Solutions</h3>
                    <p className="text-[#666]">Create tailored AI workflows that fit your specific requirements</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#0070f3] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Deliver & Support</h3>
                    <p className="text-[#666]">Implement solutions with ongoing support to ensure success</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1a1a1a] text-center mb-12">Why Choose Apex AI</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-[#0070f3]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Industry Expertise</h3>
              <p className="text-[#666]">
                Deep knowledge across insurance, healthcare, real estate, accounting, recruiting, and nonprofit sectors
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-[#0070f3]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Rapid Implementation</h3>
              <p className="text-[#666]">
                Get up and running quickly with our proven methodologies and turnkey solutions
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-[#0070f3]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Proven Results</h3>
              <p className="text-[#666]">
                Track record of delivering measurable ROI and operational improvements for our clients
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1a1a1a] text-center mb-12">Our Core Values</h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-[#0070f3]">
              <h3 className="text-xl font-semibold mb-2">Innovation with Purpose</h3>
              <p className="text-[#666]">
                We leverage cutting-edge AI technology not for its own sake, but to solve real business problems
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-[#0070f3]">
              <h3 className="text-xl font-semibold mb-2">Client-Centric Approach</h3>
              <p className="text-[#666]">
                Your success is our success. We work as partners, not vendors, ensuring solutions that truly fit your needs
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-[#0070f3]">
              <h3 className="text-xl font-semibold mb-2">Transparency & Trust</h3>
              <p className="text-[#666]">
                Clear communication, honest timelines, and no hidden surprises. We build lasting relationships on trust
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-[#0070f3]">
              <h3 className="text-xl font-semibold mb-2">Continuous Improvement</h3>
              <p className="text-[#666]">
                AI evolves rapidly, and so do we. We constantly refine our solutions to deliver the best possible outcomes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-[#0070f3] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Business with AI?</h2>
          <button className="px-8 py-4 bg-white text-[#0070f3] rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors">
            Book A Consultation
          </button>
        </div>
      </section>
    </main>
  );
}
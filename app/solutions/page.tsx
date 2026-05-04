'use client';

import { useState } from 'react';

type IndustryKey = 'healthcare' | 'legal' | 'accounting' | 'insurance';

export default function SolutionsPage() {
  const [activeIndustry, setActiveIndustry] = useState<IndustryKey>('healthcare');

  const industries = {
    healthcare: {
      title: 'Healthcare Clinics & Nursing Facilities',
      painPoints: 'Brutal busy season crunch, mountains of compliance paperwork, patient intake, and reporting.',
      solutions: [
        {
          title: 'Intake Document Automation',
          description: 'Use AI to automatically extract structured data (patient name, insurance ID, medications, past procedures) from scanned intake forms, lab reports, and doctor\'s notes. This eliminates manual data entry, reducing administrative time by an estimated 80%.'
        },
        {
          title: 'AI-Generated Visit Notes',
          description: 'Implement a system where a simple, secure recording of a patient interaction can be transcribed and summarized by AI to draft accurate, compliant visit notes and care summaries in the required medical format. This frees nurses and doctors to focus on care, not charting.'
        },
        {
          title: 'Insurance Pre-Authorization Drafts',
          description: 'AI reviews the patient\'s record (via secure internal search) and the insurance carrier\'s policy rules to draft the initial pre-authorization request letter or form, flagging any missing information.'
        }
      ]
    },
    legal: {
      title: 'Law Firms & Legal Services',
      painPoints: 'Document review, contract drafting, litigation support, and high potential for automation in legal occupations.',
      solutions: [
        {
          title: 'GenAI-Powered Contract Review & Summarization',
          description: 'Implement an AI tool that can ingest long contracts or case files and summarize key clauses, identify risks, and flag non-standard terms. This drastically cuts down the time junior associates spend on document review.'
        },
        {
          title: 'Client FAQ & Knowledge Chatbot',
          description: 'Deploy a custom chatbot trained on the firm\'s specific knowledge base, common legal Q&As, and client context. It handles routine client questions (e.g., "What documents do you need for my case?") 24/7, freeing up paralegals and attorneys for higher-value work.'
        },
        {
          title: 'Automated Document Comparison',
          description: 'Use AI to automatically compare different versions of a legal document (e.g., leases, wills, or briefs) to identify all changes and inconsistencies instantly, ensuring accuracy and compliance.'
        }
      ]
    },
    accounting: {
      title: 'Accounting & Bookkeeping Firms',
      painPoints: 'Invoice/expense processing, manual data entry, compliance documentation, and brutal busy season crunch.',
      solutions: [
        {
          title: 'Invoice & Receipt Processing Automation',
          description: 'Implement an Intelligent Document Processing (IDP) solution that uses AI/OCR to automatically extract, categorize, and enter data from invoices, receipts, and bank statements directly into the accounting software (e.g., QuickBooks, Xero). This reduces manual errors and speeds up accounts payable/receivable.'
        },
        {
          title: 'Financial Report Drafting Assistant',
          description: 'Use GenAI to draft initial narrative summaries for quarterly financial reports based on the structured data in your existing accounting system. The AI can flag anomalies for human review, turning raw data into an easily digestible report for clients.'
        },
        {
          title: 'Client Communication Drafting',
          description: 'Utilize a generative AI tool to draft personalized follow-up emails for missing client documentation or to explain complex tax issues in simple terms, ensuring faster client communication and compliance.'
        }
      ]
    },
    insurance: {
      title: 'Insurance Agencies & Brokers',
      painPoints: 'Claims processing, policy comparisons, managing huge document volume, and high client churn risk.',
      solutions: [
        {
          title: 'Claims Document Triage & Extraction',
          description: 'Use AI to quickly classify incoming claims documents (photos, police reports, statements) and extract key data for initial review and routing. This allows agents to provide a faster initial response, which is key to a competitive edge and reducing churn.'
        },
        {
          title: 'Policy Comparison Generator',
          description: 'An AI agent ingests a client\'s existing policy documents and a set of new proposals to generate a clear, side-by-side comparison summary of coverages, exclusions, and premiums. This dramatically shortens the quote-to-bind time.'
        },
        {
          title: 'Automated Renewal & Follow-Up Notices',
          description: 'Implement an AI workflow that reviews policy expiration dates and uses GenAI to draft and personalize renewal notices or pre-emptive follow-up messages, ensuring timely client engagement and high retention rates.'
        }
      ]
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-[#0070f3] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Industry-Specific AI Solutions</h1>
          <p className="text-xl md:text-2xl opacity-95">
            Tailored AI solutions that address your industry's unique challenges
          </p>
        </div>
      </section>

      {/* Industry Selector */}
      <section className="py-8 px-4 bg-white border-b">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setActiveIndustry('healthcare')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeIndustry === 'healthcare' 
                  ? 'bg-[#0070f3] text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Healthcare
            </button>
            <button
              onClick={() => setActiveIndustry('legal')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeIndustry === 'legal' 
                  ? 'bg-[#0070f3] text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Legal Services
            </button>
            <button
              onClick={() => setActiveIndustry('accounting')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeIndustry === 'accounting' 
                  ? 'bg-[#0070f3] text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Accounting
            </button>
            <button
              onClick={() => setActiveIndustry('insurance')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeIndustry === 'insurance' 
                  ? 'bg-[#0070f3] text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Insurance
            </button>
          </div>
        </div>
      </section>

      {/* Industry Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">
              {industries[activeIndustry].title}
            </h2>
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-4">Challenges</h3>
            <div className="bg-gray-50 border-l-4 border-gray-400 p-6 rounded-r-lg">
              <p className="text-gray-700">
                {industries[activeIndustry].painPoints}
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6">Our Solutions</h3>
            <div className="grid gap-6">
              {industries[activeIndustry].solutions.map((solution, index) => (
                <div key={index} className="bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-[#0070f3] rounded-full mt-2 flex-shrink-0"></div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-[#1a1a1a] mb-3">
                        {solution.title}
                      </h4>
                      <div className="space-y-4">
                        <div>
                          <p className="text-[#666] leading-relaxed">
                            {solution.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1a1a1a] text-center mb-12">Our Implementation Process</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#0070f3] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">1</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Assess</h3>
              <p className="text-[#666] text-sm">
                Evaluate your current workflows and identify automation opportunities
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#0070f3] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">2</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Customize</h3>
              <p className="text-[#666] text-sm">
                Tailor AI solutions to your specific needs and systems
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#0070f3] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">3</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Deploy</h3>
              <p className="text-[#666] text-sm">
                Seamlessly integrate with your existing technology stack
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#0070f3] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">4</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Support</h3>
              <p className="text-[#666] text-sm">
                Ongoing training and optimization for maximum value
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-[#0070f3] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <a 
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-[#0070f3] rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
          >
            Book a Free Consultation
          </a>
        </div>
      </section>
    </main>
  );
}

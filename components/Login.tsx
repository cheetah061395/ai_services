'use client';

import { useState } from 'react';

export default function Login() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password });
    setIsOpen(false);
    setEmail('');
    setPassword('');
  };

  return (
    <>
      <button 
        className="text-sm text-[#666] hover:text-[#0070f3] font-medium transition-colors duration-200"
        onClick={() => setIsOpen(true)}
      >
        My Account
      </button>

      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setIsOpen(false)}
        >
          <div 
            className="bg-white p-8 rounded-lg w-full max-w-md relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl font-light w-8 h-8 flex items-center justify-center"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
            
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Login</h2>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label 
                  htmlFor="email" 
                  className="block mb-2 text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email"
                  className="w-full px-2 py-2 border border-[#ddd] rounded-md text-base focus:outline-none focus:border-[#0070f3] focus:shadow-[0_0_0_2px_rgba(0,112,243,0.1)]"
                />
              </div>
              
              <div className="mb-6">
                <label 
                  htmlFor="password" 
                  className="block mb-2 text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  className="w-full px-2 py-2 border border-[#ddd] rounded-md text-base focus:outline-none focus:border-[#0070f3] focus:shadow-[0_0_0_2px_rgba(0,112,243,0.1)]"
                />
              </div>
              
              <button 
                type="submit" 
                className="w-full py-3 bg-[#0070f3] text-white rounded-md font-medium hover:bg-[#0051cc] transition-colors duration-200"
              >
                Sign In
              </button>
              
              <p className="text-center mt-4 text-sm text-gray-600">
                Don't have an account?{' '}
                <a href="#" className="text-[#0070f3] hover:underline">
                  Sign up
                </a>
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
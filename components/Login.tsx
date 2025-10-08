'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

// Create a single supabase client for interacting with your database
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
);

export default function Login() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState<any>(null);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  // Check if user is logged in
  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session); //set user state with session data 
    };
    checkUser();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isSignUp) {
        // Sign up new user
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/my-ai-solutions`
          }
        });

        if (error) throw error;

        // Redirect to My AI Solutions page after successful signup
        router.push('/my-ai-solutions');
      } else {
        // Sign in existing user
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (error) throw error;

        // Redirect to My AI Solutions page after successful signin
        router.push('/my-ai-solutions');
      }

      setIsOpen(false);
      setEmail('');
      setPassword('');
    } catch (error: any) {
      setError(error.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await supabase.auth.signOut();
      router.push('/');
      setIsOpen(false);
    } catch (error: any) {
      setError(error.message || 'An error occurred during logout');
    } finally {
      setLoading(false);
    }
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

            {user ? (
              // Show user account info and logout option
              <> //grouping only. takes place of div. use div when you need styling
                <h2 className="text-2xl font-bold mb-6 text-gray-900">My Account</h2>

                <div className="mb-6">
                  <p className="text-gray-600 mb-2">Logged in as:</p>
                  <p className="font-medium text-gray-900">{user.email}</p>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => {
                      router.push('/my-ai-solutions');
                      setIsOpen(false);
                    }}
                    className="w-full py-3 bg-[#0070f3] text-white rounded-md font-medium hover:bg-[#0051cc] transition-colors duration-200"
                  >
                    Go to My AI Solutions
                  </button>

                  <button
                    onClick={handleLogout}
                    disabled={loading}
                    className="w-full py-3 bg-gray-200 text-gray-700 rounded-md font-medium hover:bg-gray-300 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Logging out...' : 'Log Out'}
                  </button>
                </div>
              </>
            ) : ( // : It's shorthand for if/else. ? means "then" (if true). : means "else" (if false).Full syntax: condition ? valueIfTrue : valueIfFalse
              // Show login/signup form
              <>
                <h2 className="text-2xl font-bold mb-6 text-gray-900">
                  {isSignUp ? 'Sign Up' : 'Login'}
                </h2>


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
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="Enter your password"
                        className="w-full px-2 py-2 pr-12 border border-[#ddd] rounded-md text-base focus:outline-none focus:border-[#0070f3] focus:shadow-[0_0_0_2px_rgba(0,112,243,0.1)]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-600 hover:text-[#0070f3]"
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#0070f3] text-white rounded-md font-medium hover:bg-[#0051cc] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Sign In')}
                  </button>

                  <p className="text-center mt-4 text-sm text-gray-600">
                    {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setIsSignUp(!isSignUp);   //set to true. ! flips the value. F -> T here
                        setError('');
                      }}
                      className="text-[#0070f3] hover:underline"
                    >
                      {isSignUp ? 'Sign in' : 'Sign up'}
                    </button>
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';

export default function AdminLogin() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // In a real application, you would send the login request to your backend
      // For now, we'll simulate the login process
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock authentication - in real app, verify with backend
      if (formData.email === 'admin@example.com' && formData.password === 'password') {
        // Store token in localStorage (in real app, handle this properly)
        localStorage.setItem('adminToken', 'mock-admin-token');
        router.push('/admin/dashboard');
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('An error occurred during login');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased transition-colors duration-200">
      <Head>
        <title>Admin Login - Creator Dashboard</title>
        <meta name="description" content="Admin login for creator dashboard" />
      </Head>

      <div className="relative min-h-screen w-full flex flex-col overflow-hidden">
        {/* Header / Nav */}
        <div className="flex items-center justify-between p-4 pb-2 z-10">
          <button 
            className="flex size-12 shrink-0 items-center justify-center text-slate-900 dark:text-white rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            onClick={() => router.push('/')}
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex-1"></div> {/* Spacer to push back button left */}
        </div>

        {/* Main Content Area */}
        <div className="flex flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-md mx-auto w-full -mt-20">
          {/* Branding */}
          <div className="flex flex-col items-center pb-8">
            <div className="size-20 rounded-2xl bg-gradient-to-br from-primary to-[#0aa8c9] flex items-center justify-center shadow-lg shadow-primary/20 mb-6">
              <span className="material-symbols-outlined text-background-dark text-[40px]">dashboard</span>
            </div>
            {/* HeadlineText Component Adapted */}
            <h1 className="text-slate-900 dark:text-white tracking-tight text-[32px] font-bold leading-tight text-center pb-2">
              Welcome Back
            </h1>
            {/* BodyText Component Adapted */}
            <p className="text-slate-500 dark:text-text-secondary text-base font-normal leading-normal text-center">
              Sign in to manage your products and videos.
            </p>
          </div>

          {/* Login Form */}
          <form className="flex flex-col gap-5 w-full" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 p-3 rounded-lg text-sm">
                {error}
              </div>
            )}
            
            {/* Email Field (TextField Component Adapted) */}
            <div className="flex flex-col gap-2">
              <label className="text-slate-900 dark:text-white text-base font-medium leading-normal">
                Email or Username
              </label>
              <div className="group flex w-full items-stretch rounded-lg bg-surface-light dark:bg-surface-dark border border-slate-300 dark:border-border-dark focus-within:border-primary dark:focus-within:border-primary transition-colors">
                <input 
                  className="flex w-full min-w-0 flex-1 bg-transparent text-slate-900 dark:text-white focus:outline-0 focus:ring-0 border-none h-14 placeholder:text-slate-400 dark:placeholder:text-text-secondary px-4 text-base font-normal leading-normal rounded-l-lg" 
                  placeholder="admin@example.com" 
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <div className="flex items-center justify-center pr-4 pl-2 text-slate-400 dark:text-text-secondary">
                  <span className="material-symbols-outlined">person</span>
                </div>
              </div>
            </div>

            {/* Password Field (TextField Component Adapted) */}
            <div className="flex flex-col gap-2">
              <label className="text-slate-900 dark:text-white text-base font-medium leading-normal">
                Password
              </label>
              <div className="group flex w-full items-stretch rounded-lg bg-surface-light dark:bg-surface-dark border border-slate-300 dark:border-border-dark focus-within:border-primary dark:focus-within:border-primary transition-colors">
                <input 
                  className="flex w-full min-w-0 flex-1 bg-transparent text-slate-900 dark:text-white focus:outline-0 focus:ring-0 border-none h-14 placeholder:text-slate-400 dark:placeholder:text-text-secondary px-4 text-base font-normal leading-normal rounded-l-lg" 
                  placeholder="••••••••" 
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button 
                  className="flex items-center justify-center pr-4 pl-2 text-slate-400 dark:text-text-secondary hover:text-primary transition-colors focus:outline-none" 
                  type="button"
                >
                  <span className="material-symbols-outlined">visibility_off</span>
                </button>
              </div>
            </div>

            {/* Secondary Actions */}
            <div className="flex justify-end">
              <a className="text-primary hover:text-[#0aa8c9] text-sm font-medium transition-colors" href="#">
                Forgot Password?
              </a>
            </div>

            {/* Primary Action */}
            <button 
              className="mt-2 w-full h-14 rounded-lg bg-primary hover:bg-[#0aa8c9] text-background-dark font-bold text-lg shadow-lg shadow-primary/25 transition-all active:scale-[0.98]"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>

            {/* Biometric Alternative */}
            <div className="flex flex-col items-center gap-4 mt-4">
              <div className="flex items-center w-full gap-4">
                <div className="h-px bg-slate-300 dark:bg-border-dark flex-1"></div>
                <span className="text-xs font-medium text-slate-400 dark:text-text-secondary uppercase tracking-wider">Or sign in with</span>
                <div className="h-px bg-slate-300 dark:bg-border-dark flex-1"></div>
              </div>
              <button 
                className="flex items-center justify-center size-14 rounded-full border border-slate-300 dark:border-border-dark bg-transparent text-primary hover:bg-primary/10 transition-colors" 
                type="button"
              >
                <span className="material-symbols-outlined text-[32px]">face</span>
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="p-6 text-center z-10">
          <a 
            className="text-slate-500 dark:text-text-secondary hover:text-slate-900 dark:hover:text-white text-sm font-medium transition-colors" 
            href="#"
            onClick={(e) => {
              e.preventDefault();
              router.push('/');
            }}
          >
            Back to website
          </a>
        </div>

        {/* Background Elements for Modern Feel */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[30%] bg-primary/5 dark:bg-primary/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[30%] bg-primary/5 dark:bg-primary/10 rounded-full blur-[100px]"></div>
        </div>
      </div>
    </div>
  );
}
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalVideos: 0,
    totalClicks: 0,
    totalRevenue: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);

  // Check if user is authenticated
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
    }
  }, [router]);

  // Mock data for stats and recent activity
  useEffect(() => {
    // In a real app, fetch from API
    setStats({
      totalProducts: 124,
      totalVideos: 24,
      totalClicks: 1250,
      totalRevenue: 2450.75
    });

    setRecentActivity([
      { id: 1, action: 'New product added', item: 'Sony ZV-1 Vlogging Camera', time: '2 hours ago', user: 'John Doe' },
      { id: 2, action: 'Video updated', item: 'My 2024 Minimalist Desk Tour', time: '5 hours ago', user: 'Jane Smith' },
      { id: 3, action: 'Product removed', item: 'Ring Light 18" Pro', time: '1 day ago', user: 'Admin' },
      { id: 4, action: 'New video added', item: 'Top 5 Camera Features You Missed', time: '2 days ago', user: 'John Doe' },
      { id: 5, action: 'Category created', item: 'Tech & Gear', time: '3 days ago', user: 'Admin' }
    ]);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    router.push('/admin/login');
  };

  const menuItems = [
    { 
      title: 'Products', 
      icon: 'inventory_2', 
      description: 'Manage all products',
      link: '/admin/products',
      count: stats.totalProducts
    },
    { 
      title: 'Videos', 
      icon: 'videocam', 
      description: 'Manage video content',
      link: '/admin/videos',
      count: stats.totalVideos
    },
    { 
      title: 'Categories', 
      icon: 'category', 
      description: 'Manage product categories',
      link: '/admin/categories',
      count: 8
    },
    { 
      title: 'Product Sets', 
      icon: 'collections', 
      description: 'Manage product collections',
      link: '/admin/sets',
      count: 5
    },
    { 
      title: 'Analytics', 
      icon: 'analytics', 
      description: 'View performance metrics',
      link: '/admin/analytics',
      count: 'Live'
    },
    { 
      title: 'Settings', 
      icon: 'settings', 
      description: 'Manage platform settings',
      link: '/admin/settings',
      count: 'Config'
    }
  ];

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased">
      <Head>
        <title>Admin Dashboard - Creator Bio Platform</title>
        <meta name="description" content="Admin dashboard for managing creator bio platform" />
      </Head>

      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center">
            <button className="flex size-10 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined text-slate-900 dark:text-white">menu</span>
            </button>
            <h1 className="ml-4 text-xl font-bold">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex size-10 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined text-slate-900 dark:text-white">notifications</span>
            </button>
            <div className="flex items-center gap-2">
              <div className="size-8 rounded-full bg-gradient-to-br from-primary to-[#0aa8c9] flex items-center justify-center text-white text-sm font-bold">
                A
              </div>
              <span className="text-sm font-medium">Admin</span>
            </div>
            <button 
              className="flex size-10 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              onClick={handleLogout}
            >
              <span className="material-symbols-outlined text-slate-900 dark:text-white">logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4 pb-24">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Total Products</p>
                <p className="text-2xl font-bold mt-1">{stats.totalProducts}</p>
              </div>
              <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">inventory_2</span>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Total Videos</p>
                <p className="text-2xl font-bold mt-1">{stats.totalVideos}</p>
              </div>
              <div className="size-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                <span className="material-symbols-outlined">videocam</span>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Total Clicks</p>
                <p className="text-2xl font-bold mt-1">{stats.totalClicks}</p>
              </div>
              <div className="size-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Revenue</p>
                <p className="text-2xl font-bold mt-1">${stats.totalRevenue}</p>
              </div>
              <div className="size-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500">
                <span className="material-symbols-outlined">paid</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            <button className="flex flex-col items-center justify-center p-4 bg-white dark:bg-surface-dark rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                <span className="material-symbols-outlined">add</span>
              </div>
              <span className="text-sm font-medium">Add Product</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-white dark:bg-surface-dark rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="size-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 mb-2">
                <span className="material-symbols-outlined">add</span>
              </div>
              <span className="text-sm font-medium">Add Video</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-white dark:bg-surface-dark rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="size-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 mb-2">
                <span className="material-symbols-outlined">category</span>
              </div>
              <span className="text-sm font-medium">Add Category</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-white dark:bg-surface-dark rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="size-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500 mb-2">
                <span className="material-symbols-outlined">collections</span>
              </div>
              <span className="text-sm font-medium">Create Set</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-white dark:bg-surface-dark rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="size-12 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500 mb-2">
                <span className="material-symbols-outlined">settings</span>
              </div>
              <span className="text-sm font-medium">Settings</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-white dark:bg-surface-dark rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="size-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 mb-2">
                <span className="material-symbols-outlined">analytics</span>
              </div>
              <span className="text-sm font-medium">Analytics</span>
            </button>
          </div>
        </div>

        {/* Main Menu */}
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-4">Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {menuItems.map((item, index) => (
              <Link key={index} href={item.link} className="group">
                <div className="flex items-center p-4 bg-white dark:bg-surface-dark rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                  <div className="size-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-primary group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">{item.icon}</span>
                  </div>
                  <div className="ml-4 flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{item.description}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-bold text-primary">{item.count}</span>
                    <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">chevron_right</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-lg font-bold mb-4">Recent Activity</h2>
          <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-900 dark:text-white">{activity.action}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{activity.item}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-400">{activity.time}</span>
                        <span className="text-xs text-slate-400">•</span>
                        <span className="text-xs text-slate-400">{activity.user}</span>
                      </div>
                    </div>
                    <button className="text-slate-400 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-sm">more_horiz</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 px-6 z-50 lg:hidden">
        <div className="flex items-center justify-between pb-4">
          <Link href="/admin/dashboard" className="flex flex-col items-center gap-1 text-primary">
            <span className="material-symbols-outlined filled" style={{fontVariationSettings: "'FILL' 1"}}>dashboard</span>
            <span className="text-[10px] font-medium">Dashboard</span>
          </Link>
          <Link href="/admin/products" className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300">
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="text-[10px] font-medium">Products</span>
          </Link>
          <Link href="/admin/videos" className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300">
            <span className="material-symbols-outlined">videocam</span>
            <span className="text-[10px] font-medium">Videos</span>
          </Link>
          <Link href="/admin/analytics" className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300">
            <span className="material-symbols-outlined">analytics</span>
            <span className="text-[10px] font-medium">Analytics</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
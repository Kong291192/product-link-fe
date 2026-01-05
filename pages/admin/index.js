import Head from 'next/head';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiShoppingBag, FiHeart, FiShoppingCart, FiUser, FiSearch, FiArrowLeft, FiShare2, FiFilter, FiEdit, FiTrash2, FiPlus, FiMenu, FiX, FiHome, FiPackage, FiVideo, FiGrid, FiSettings, FiLogOut } from 'react-icons/fi';
import { FaTiktok, FaYoutube, FaInstagram } from 'react-icons/fa';
import { IoIosArrowBack, IoIosShare, IoIosNotifications, IoMdClose } from 'react-icons/io';

export default function AdminDashboard() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalVideos: 0,
    totalClicks: 0,
    totalRevenue: 0
  });

  // Mock data for stats
  useEffect(() => {
    setStats({
      totalProducts: 124,
      totalVideos: 24,
      totalClicks: 12450,
      totalRevenue: 1245.67
    });
  }, []);

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <FiHome className="text-xl" /> },
    { id: 'products', label: 'Products', icon: <FiPackage className="text-xl" /> },
    { id: 'videos', label: 'Videos', icon: <FiVideo className="text-xl" /> },
    { id: 'categories', label: 'Categories', icon: <FiGrid className="text-xl" /> },
    { id: 'sets', label: 'Product Sets', icon: <FiShoppingBag className="text-xl" /> },
    { id: 'settings', label: 'Settings', icon: <FiSettings className="text-xl" /> },
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-background-dark text-white' : 'bg-background-light text-slate-900'} font-display text-slate-900 dark:text-white antialiased`}>
      <Head>
        <title>Admin Dashboard - Creator Commerce</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </Head>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-surface-dark transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h1 className="text-xl font-bold text-white">Creator Commerce</h1>
          <button 
            className="lg:hidden text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <FiX className="text-xl" />
          </button>
        </div>
        
        <nav className="p-4">
          <ul className="space-y-2">
            {sidebarItems.map((item) => (
              <li key={item.id}>
                <button
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === item.id 
                      ? 'bg-primary text-black' 
                      : 'text-gray-300 hover:bg-gray-700'
                  }`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
          
          <div className="mt-8 pt-8 border-t border-gray-700">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors">
              <FiLogOut className="text-xl" />
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Main content */}
      <div className="lg:ml-64">
        {/* Top bar */}
        <div className="sticky top-0 z-40 bg-background-dark border-b border-gray-700 p-4 flex items-center justify-between">
          <button 
            className="lg:hidden text-white"
            onClick={() => setSidebarOpen(true)}
          >
            <FiMenu className="text-xl" />
          </button>
          
          <div className="flex items-center gap-4">
            <button className="text-white">
              <IoIosNotifications className="text-xl" />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-black font-bold">
              A
            </div>
          </div>
        </div>

        {/* Dashboard content */}
        <main className="p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-gray-400">Manage your products, videos, and performance</p>
          </div>

          {/* Stats cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-surface-dark rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400">Total Products</p>
                  <p className="text-2xl font-bold text-white">{stats.totalProducts}</p>
                </div>
                <div className="bg-primary/10 p-3 rounded-lg">
                  <FiPackage className="text-2xl text-primary" />
                </div>
              </div>
            </div>
            
            <div className="bg-surface-dark rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400">Total Videos</p>
                  <p className="text-2xl font-bold text-white">{stats.totalVideos}</p>
                </div>
                <div className="bg-primary/10 p-3 rounded-lg">
                  <FiVideo className="text-2xl text-primary" />
                </div>
              </div>
            </div>
            
            <div className="bg-surface-dark rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400">Total Clicks</p>
                  <p className="text-2xl font-bold text-white">{stats.totalClicks.toLocaleString()}</p>
                </div>
                <div className="bg-primary/10 p-3 rounded-lg">
                  <FiHeart className="text-2xl text-primary" />
                </div>
              </div>
            </div>
            
            <div className="bg-surface-dark rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400">Revenue</p>
                  <p className="text-2xl font-bold text-white">${stats.totalRevenue.toFixed(2)}</p>
                </div>
                <div className="bg-primary/10 p-3 rounded-lg">
                  <FiShoppingBag className="text-2xl text-primary" />
                </div>
              </div>
            </div>
          </div>

          {/* Recent products and videos */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent products */}
            <div className="bg-surface-dark rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-white">Recent Products</h2>
                <Link href="/admin/products">
                  <button className="text-primary text-sm">View All</button>
                </Link>
              </div>
              
              <div className="space-y-4">
                {[1, 2, 3].map((id) => (
                  <div key={id} className="flex items-center gap-4 p-3 bg-background-dark rounded-lg">
                    <div className="w-12 h-12 rounded-lg bg-gray-700"></div>
                    <div className="flex-1">
                      <h3 className="font-medium text-white">Product Name {id}</h3>
                      <p className="text-sm text-gray-400">Platform: Amazon</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 text-gray-400 hover:text-primary">
                        <FiEdit className="text-lg" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-500">
                        <FiTrash2 className="text-lg" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Recent videos */}
            <div className="bg-surface-dark rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-white">Recent Videos</h2>
                <Link href="/admin/videos">
                  <button className="text-primary text-sm">View All</button>
                </Link>
              </div>
              
              <div className="space-y-4">
                {[1, 2, 3].map((id) => (
                  <div key={id} className="flex items-center gap-4 p-3 bg-background-dark rounded-lg">
                    <div className="w-12 h-12 rounded-lg bg-gray-700 flex items-center justify-center">
                      {id === 1 && <FaTiktok className="text-xl text-pink-500" />}
                      {id === 2 && <FaYoutube className="text-xl text-red-500" />}
                      {id === 3 && <FaInstagram className="text-xl text-purple-500" />}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-white">Video Title {id}</h3>
                      <p className="text-sm text-gray-400">Platform: {id === 1 ? 'TikTok' : id === 2 ? 'YouTube' : 'Instagram'}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 text-gray-400 hover:text-primary">
                        <FiEdit className="text-lg" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-500">
                        <FiTrash2 className="text-lg" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
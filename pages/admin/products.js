import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';

export default function AdminProducts() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Check if user is authenticated
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
    }
  }, [router]);

  // Mock data for products
  useEffect(() => {
    // In a real app, fetch from API
    const mockProducts = [
      {
        _id: '1',
        name: 'Sony 35mm Lens',
        price: 899.00,
        platform: 'amazon',
        category: 'Tech & Gear',
        clicks: 1200,
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCz70nUWfkNCpUy_zuXVj8r70lReRmLptpgVf2V8STrttoZW1jSa7IMjYLn-5QBV8-qdwt-yLH-XWymIMj_0CHwZBLqi_qWrRw-O8eQWIFhnpRielLZuZ2_8dmJlZEBFoH_zqoQB4mUfnohltFYbWjDq_hl-Z_vsuRGxAVKQZQBs_3pevgj4fRktOURO--9zp7FFKG2hw34Vkzl_znM8XClUoSpLhP0ihQ4jFE0BGs4DyR5teNIZvGPDlLVDuD_XxyY3InHXZfexvA',
        status: 'active'
      },
      {
        _id: '2',
        name: 'Ring Light 18" Pro',
        price: 120.00,
        platform: 'shopify',
        category: 'Studio',
        clicks: 854,
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6RP1rNovCUT_i7CDagnHyusbHxipI9We9lUyEtTWFmsZxtr4pqapMnBvoJDRymJFT8u1o75DLkaolqiv3xJr0T7CnGbK003rtpsn_5HRCYDBmJmkV8cyFEiCEdRr1rvcBaQFDe7LmLC_oL9rFE9UlJrHHKmL9y_ONu7TgypBYzaGyKFBqAN_R0a76oH528EMNskLCMDZjm-zv2iu32Pg1uoH05NccrgcsHD8d8YNNYkec9tvPk21a7KN0Z5fJ-z-TGF1F85m2kRY',
        status: 'active'
      },
      {
        _id: '3',
        name: 'NuPhy Air75 Keyboard',
        price: 129.99,
        platform: 'amazon',
        category: 'Desk Setup',
        clicks: 3400,
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDD23IEP2FDC7pSQqGjlgSBYK02RVCFOnYfQXFlYOybUJIE2WUPozKo7esFFzoK9P_dgUkLPGavbmQ50OQq5wNXZawlf55EtNiYeg1eUlY9fpdMctd-lD3jb0NBKi7yzJXHNgPdoAd-UaDJ8rtkyMOL52-21jby1L2UnQDbYit-hn1HEiVAi6lFyu7AR3afXNWaNzl_HztRY-QgXO5oz-JJh3CxgO8dRqSxxkYKas8G8LxfhHb6EHkXKQabGUWxUxY51UuAIb5LnPs',
        status: 'active'
      },
      {
        _id: '4',
        name: 'Nike Air Max Red',
        price: 180.00,
        platform: 'nike',
        category: 'Fashion',
        clicks: 920,
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkcgRRV1GlAKq_1PBrp9no_0JW4oSiClMDvEKNSNEoE8ksLjd3GeQPQBYGvlASu1HDWL31ZoDpA_YgmV5d5BRhS-iMwd6Dvukx1NDlULXiUITvES1YoZSJt8cKs0I5ghno6f7W1F8HIwJYFiqKyzt49KCt-82xnBOSkmNQZhVDa_LG_aYMGMdPo8ua7fasTQu0gjy2veoQqTQUOBLvUmr0bYjsdaCGzDAERt28GJjQ2xBr1Zw-I6i3dewDuK1DM96SoUPMCo7rp10',
        status: 'active'
      },
      {
        _id: '5',
        name: 'Bose QC45',
        price: 299.00,
        platform: 'amazon',
        category: 'Audio',
        clicks: 0,
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyr_U1t7rC8zk_JeaD9K3tkBHEAu_DwB-VZOph8WVVHrGVrzWBEZKwQ6g9IX59_7TVtS-P25K63oMbDRB-7yXZxrpW04MjaYv0A3VWheEA63tp3vH793kSNiyOd2Ij0F1um0Xi7XfoVeIUN3ZhFlIt3IXkZVig7-IwIlot2FsE69p2m4YBrlg6JYiWFdfyTx1S7yZKNWmlVMEqTaKy1dsdAJ4IeTbdJOdjxlEeP9JT-qccUESC_fVZa6h1wRT6Qo01ONh2CY6I9pA',
        status: 'archived'
      }
    ];
    
    setProducts(mockProducts);
    setLoading(false);
  }, []);

  // Filter products based on search term and platform
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlatform = filterPlatform === 'all' || product.platform === filterPlatform;
    return matchesSearch && matchesPlatform;
  });

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handleDelete = (productId) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(product => product._id !== productId));
    }
  };

  const handleEdit = (productId) => {
    router.push(`/admin/products/edit/${productId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialias">
      <Head>
        <title>Manage Products - Admin Dashboard</title>
        <meta name="description" content="Manage products in the admin dashboard" />
      </Head>

      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between px-4 py-3">
          <button 
            className="flex size-10 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            onClick={() => router.push('/admin/dashboard')}
          >
            <span className="material-symbols-outlined text-slate-900 dark:text-white">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold tracking-tight text-center flex-1">Products</h1>
          <button 
            className="flex size-10 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            onClick={() => router.push('/admin/settings')}
          >
            <span className="material-symbols-outlined text-slate-900 dark:text-white">settings</span>
          </button>
        </div>

        {/* Search Area */}
        <div className="px-4 pb-3">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <span className="material-symbols-outlined text-slate-400">search</span>
            </div>
            <input 
              className="block w-full p-3 pl-10 text-sm rounded-lg bg-slate-100 dark:bg-surface-dark border-transparent focus:border-primary focus:ring-1 focus:ring-primary placeholder-slate-500 text-slate-900 dark:text-white transition-all shadow-sm" 
              placeholder="Search name, category, or tag..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              type="text"
            />
          </div>
        </div>

        {/* Filter Chips (Horizontal Scroll) */}
        <div className="w-full bg-background-light dark:bg-background-dark pt-2 pb-2">
          <div className="flex gap-2 px-4 overflow-x-auto no-scrollbar pb-2">
            <button 
              className={`flex h-9 shrink-0 items-center justify-center px-4 rounded-full text-sm font-medium shadow-md transition-all ${
                filterPlatform === 'all' 
                  ? 'bg-primary text-white shadow-primary/20' 
                  : 'bg-slate-200 dark:bg-surface-dark text-slate-700 dark:text-slate-300 border border-transparent hover:border-slate-300 dark:hover:border-slate-600'
              }`}
              onClick={() => setFilterPlatform('all')}
            >
              All
            </button>
            <button 
              className={`flex h-9 shrink-0 items-center justify-center px-4 rounded-full text-sm font-medium border border-transparent hover:border-slate-300 dark:hover:border-slate-600 transition-all ${
                filterPlatform === 'amazon' 
                  ? 'bg-primary text-white' 
                  : 'bg-slate-200 dark:bg-surface-dark text-slate-700 dark:text-slate-300'
              }`}
              onClick={() => setFilterPlatform('amazon')}
            >
              Amazon
            </button>
            <button 
              className={`flex h-9 shrink-0 items-center justify-center px-4 rounded-full text-sm font-medium border border-transparent hover:border-slate-300 dark:hover:border-slate-600 transition-all ${
                filterPlatform === 'shopify' 
                  ? 'bg-primary text-white' 
                  : 'bg-slate-200 dark:bg-surface-dark text-slate-700 dark:text-slate-300'
              }`}
              onClick={() => setFilterPlatform('shopify')}
            >
              Shopify
            </button>
            <button 
              className={`flex h-9 shrink-0 items-center justify-center px-4 rounded-full text-sm font-medium border border-transparent hover:border-slate-300 dark:hover:border-slate-600 transition-all ${
                filterPlatform === 'etsy' 
                  ? 'bg-primary text-white' 
                  : 'bg-slate-200 dark:bg-surface-dark text-slate-700 dark:text-slate-300'
              }`}
              onClick={() => setFilterPlatform('etsy')}
            >
              Etsy
            </button>
            <button 
              className={`flex h-9 shrink-0 items-center justify-center px-4 rounded-full text-sm font-medium border border-transparent hover:border-slate-300 dark:hover:border-slate-600 transition-all ${
                filterPlatform === 'digital' 
                  ? 'bg-primary text-white' 
                  : 'bg-slate-200 dark:bg-surface-dark text-slate-700 dark:text-slate-300'
              }`}
              onClick={() => setFilterPlatform('digital')}
            >
              Digital
            </button>
          </div>
        </div>
      </header>

      {/* Main Content List */}
      <div className="flex-1 overflow-y-auto pb-24 px-4 space-y-3 pt-2">
        {paginatedProducts.map((product) => (
          <div key={product._id} className="relative group overflow-hidden bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 p-3 flex gap-3 transition-transform active:scale-[0.99]">
            {/* Image */}
            <div className="shrink-0 relative w-20 h-20 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img 
                src={product.thumbnail} 
                alt={product.name}
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-black/5 dark:bg-white/5"></div>
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 min-w-0 justify-center gap-1">
              <div className="flex justify-between items-start">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white truncate pr-2">{product.name}</h3>
                <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${
                  product.platform === 'amazon' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 ring-1 ring-inset ring-yellow-600/20' :
                  product.platform === 'shopify' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 ring-1 ring-inset ring-green-600/20' :
                  product.platform === 'etsy' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400 ring-1 ring-inset ring-purple-600/20' :
                  'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 ring-1 ring-inset ring-slate-500/20'
                }`}>
                  {product.platform}
                </span>
              </div>
              <p className="text-sm font-medium text-primary">${product.price}</p>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="truncate">{product.category}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                <span className="truncate">{product.clicks} clicks</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col justify-between items-end pl-2 border-l border-slate-100 dark:border-slate-700/50 ml-1">
              <button 
                className="p-1.5 text-slate-400 hover:text-primary transition-colors"
                onClick={() => handleEdit(product._id)}
              >
                <span className="material-symbols-outlined text-[20px]">edit</span>
              </button>
              <button 
                className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
                onClick={() => handleDelete(product._id)}
              >
                <span className="material-symbols-outlined text-[20px]">delete</span>
              </button>
            </div>
          </div>
        ))}

        {paginatedProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="size-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-slate-400 text-2xl">inventory_2</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400">No products found</p>
            <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">Try adjusting your search or filter</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 py-4 px-4">
          <button
            className={`px-3 py-1 rounded-lg ${currentPage === 1 ? 'text-slate-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          
          <div className="flex gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                className={`w-8 h-8 rounded-full ${
                  currentPage === page 
                    ? 'bg-primary text-white' 
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
          </div>
          
          <button
            className={`px-3 py-1 rounded-lg ${currentPage === totalPages ? 'text-slate-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}

      {/* Floating Action Button / Sticky Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark dark:to-transparent pointer-events-none pb-6">
        <button 
          className="pointer-events-auto w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold h-14 rounded-lg shadow-lg shadow-primary/30 transition-transform active:scale-95 text-base"
          onClick={() => router.push('/admin/products/add')}
        >
          <span className="material-symbols-outlined">add_circle</span>
          Add New Product
        </button>
      </div>
    </div>
  );
}
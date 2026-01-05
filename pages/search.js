import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';

export default function Search({ results, query }) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState(query || '');
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'products', 'videos', 'sets'

  useEffect(() => {
    if (router.query.q) {
      setSearchQuery(router.query.q);
    }
  }, [router.query.q]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}&type=${activeTab}`);
    }
  };

  const filteredResults = {
    products: results.products || [],
    videos: results.videos || [],
    sets: results.sets || []
  };

  // Filter based on active tab
  let displayResults = [];
  if (activeTab === 'products') {
    displayResults = filteredResults.products;
  } else if (activeTab === 'videos') {
    displayResults = filteredResults.videos;
  } else if (activeTab === 'sets') {
    displayResults = filteredResults.sets;
  } else {
    // For 'all' tab, combine all results
    displayResults = [
      ...filteredResults.products.map(p => ({ ...p, type: 'product' })),
      ...filteredResults.videos.map(v => ({ ...v, type: 'video' })),
      ...filteredResults.sets.map(s => ({ ...s, type: 'set' }))
    ];
  }

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white">
      <Head>
        <title>Search Results - {searchQuery}</title>
        <meta name="description" content={`Search results for ${searchQuery}`} />
      </Head>

      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
        <div className="flex items-center p-4 pb-2 justify-between">
          <button 
            className="flex size-10 shrink-0 items-center justify-center rounded-full active:bg-gray-200 dark:active:bg-white/10 cursor-pointer transition-colors"
            onClick={() => router.back()}
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center">Search</h2>
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gray-200 dark:bg-white/5 cursor-pointer relative">
            <span className="material-symbols-outlined text-xl">shopping_bag</span>
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="px-4 py-2">
          <form onSubmit={handleSearch} className="flex w-full items-center rounded-xl bg-white dark:bg-input-dark shadow-sm dark:shadow-none border border-gray-200 dark:border-white/5 h-12 transition-all focus-within:ring-2 focus-within:ring-primary/50">
            <div className="flex items-center justify-center pl-4 pr-2 text-gray-400 dark:text-gray-500">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input 
              className="flex-1 bg-transparent border-none text-base font-medium text-slate-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-0 p-0 h-full" 
              placeholder="Search keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </div>
        
        {/* Tabs */}
        <div className="flex gap-2 px-4 py-3 overflow-x-auto no-scrollbar">
          <button 
            className={`flex h-9 shrink-0 items-center justify-center px-4 rounded-full text-sm font-medium whitespace-nowrap transition-transform active:scale-95 ${
              activeTab === 'all' 
                ? 'bg-primary text-white' 
                : 'bg-white dark:bg-input-dark border border-gray-200 dark:border-white/5 text-slate-600 dark:text-gray-300'
            }`}
            onClick={() => setActiveTab('all')}
          >
            All
          </button>
          <button 
            className={`flex h-9 shrink-0 items-center justify-center px-4 rounded-full text-sm font-medium whitespace-nowrap transition-transform active:scale-95 ${
              activeTab === 'products' 
                ? 'bg-primary text-white' 
                : 'bg-white dark:bg-input-dark border border-gray-200 dark:border-white/5 text-slate-600 dark:text-gray-300'
            }`}
            onClick={() => setActiveTab('products')}
          >
            Products
          </button>
          <button 
            className={`flex h-9 shrink-0 items-center justify-center px-4 rounded-full text-sm font-medium whitespace-nowrap transition-transform active:scale-95 ${
              activeTab === 'videos' 
                ? 'bg-primary text-white' 
                : 'bg-white dark:bg-input-dark border border-gray-200 dark:border-white/5 text-slate-600 dark:text-gray-300'
            }`}
            onClick={() => setActiveTab('videos')}
          >
            Videos
          </button>
          <button 
            className={`flex h-9 shrink-0 items-center justify-center px-4 rounded-full text-sm font-medium whitespace-nowrap transition-transform active:scale-95 ${
              activeTab === 'sets' 
                ? 'bg-primary text-white' 
                : 'bg-white dark:bg-input-dark border border-gray-200 dark:border-white/5 text-slate-600 dark:text-gray-300'
            }`}
            onClick={() => setActiveTab('sets')}
          >
            Sets
          </button>
        </div>
      </div>

      <main className="flex-1 px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
            {displayResults.length} {activeTab === 'all' ? 'Results' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Found for "{searchQuery}"
          </p>
        </div>

        {displayResults.length > 0 ? (
          <div className="space-y-4">
            {displayResults.map((item) => {
              if (item.type === 'product' || activeTab === 'products') {
                return (
                  <div key={item._id} className="group flex items-center gap-4 p-3 rounded-xl bg-white dark:bg-card-dark border border-gray-100 dark:border-white/5 shadow-sm">
                    <div className="relative shrink-0 w-20 h-20 rounded-lg bg-gray-100 dark:bg-white/5 overflow-hidden">
                      <img 
                        src={item.thumbnail} 
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute top-1 right-1 flex items-center gap-1 bg-black/60 px-1 py-0.5 rounded-full backdrop-blur-sm">
                        <span 
                          className="size-2 rounded-full" 
                          style={{ 
                            backgroundColor: 
                              item.platform === 'amazon' ? '#ff9900' : 
                              item.platform === 'shopee' ? '#ee4d2d' : 
                              item.platform === 'lazada' ? '#00a651' : 
                              '#0dccf2' 
                          }}
                        ></span>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-center gap-1">
                      <div className="flex justify-between items-start">
                        <h3 className="text-base font-semibold text-slate-900 dark:text-white truncate pr-2">{item.name}</h3>
                        <span className="inline-flex items-center rounded-md bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300 ring-1 ring-inset ring-slate-500/20">
                          {item.platform}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-primary">${item.price}</p>
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="truncate">{item.category || 'Uncategorized'}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                        <span className="truncate">1.2k clicks</span>
                      </div>
                    </div>
                    <div className="flex flex-col justify-between items-end pl-2 border-l border-slate-100 dark:border-slate-700/50 ml-1">
                      <a 
                        href={item.affiliateUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-1.5 text-slate-400 hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-[20px]">open_in_new</span>
                      </a>
                    </div>
                  </div>
                );
              } else if (item.type === 'video' || activeTab === 'videos') {
                return (
                  <div key={item._id} className="group relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-gray-200 dark:bg-gray-800">
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" 
                      style={{ backgroundImage: `url('${item.thumbnail}')` }}
                    ></div>
                    <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm p-1.5 rounded-full text-white">
                      <span className="material-symbols-outlined text-[16px]">
                        {item.platform === 'tiktok' ? 'music_note' : 
                         item.platform === 'youtube' ? 'smart_display' : 
                         item.platform === 'instagram' ? 'photo_camera' : 'videocam'}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-3 flex flex-col gap-2">
                      <h3 className="text-white text-sm font-bold leading-tight line-clamp-2">{item.title}</h3>
                      <button 
                        className="w-full bg-primary hover:bg-primary/90 text-background-dark text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                        onClick={() => router.push(`/video/${item._id}`)}
                      >
                        <span className="material-symbols-outlined text-[16px]">shopping_bag</span>
                        View Products
                      </button>
                    </div>
                  </div>
                );
              } else if (item.type === 'set' || activeTab === 'sets') {
                return (
                  <div key={item._id} className="flex flex-col gap-3 group cursor-pointer">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface-dark">
                      <div 
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                        style={{ backgroundImage: `url('${item.thumbnail}')` }}
                      ></div>
                      <div className="absolute top-2 right-2 flex items-center justify-center h-8 w-8 rounded-full bg-black/30 backdrop-blur-sm text-white">
                        <span className="material-symbols-outlined text-[18px]">play_arrow</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">{item.name}</h3>
                        <span className="text-xs font-bold text-slate-500 dark:text-gray-400 bg-slate-100 dark:bg-white/10 px-1.5 py-0.5 rounded">
                          ${item.price || '0'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex -space-x-2 overflow-hidden">
                          {item.productIds && item.productIds.slice(0, 3).map((productId, idx) => (
                            <div 
                              key={idx} 
                              className="inline-block h-6 w-6 rounded-full ring-2 ring-background-light dark:ring-background-dark object-cover bg-gray-200"
                              style={{ zIndex: 10 - idx }}
                            >
                              <div 
                                className="w-full h-full bg-cover bg-center" 
                                style={{ backgroundImage: `url('${productId.thumbnail || 'https://via.placeholder.com/24x24'}')` }}
                              ></div>
                            </div>
                          ))}
                          {item.productIds && item.productIds.length > 3 && (
                            <div className="inline-block h-6 w-6 rounded-full ring-2 ring-background-light dark:ring-background-dark bg-slate-200 text-[8px] flex items-center justify-center text-black font-bold">
                              +{item.productIds.length - 3}
                            </div>
                          )}
                        </div>
                        <button className="text-primary text-xs font-bold hover:underline">Shop</button>
                      </div>
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <span className="material-symbols-outlined text-4xl text-gray-400 mb-4">search_off</span>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No results found</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              We couldn't find any {activeTab === 'all' ? 'results' : activeTab} matching "{searchQuery}"
            </p>
            <button 
              className="px-4 py-2 bg-primary text-white rounded-lg"
              onClick={() => {
                setSearchQuery('');
                router.push('/');
              }}
            >
              Browse All Items
            </button>
          </div>
        )}
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark dark:to-transparent pointer-events-none pb-6">
        <button className="pointer-events-auto w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold h-14 rounded-lg shadow-lg shadow-primary/30 transition-transform active:scale-95 text-base">
          <span className="material-symbols-outlined">add_circle</span>
          Add New Product
        </button>
      </div>
    </div>
  );
}

// Fetch data on the server side
export async function getServerSideProps({ query }) {
  try {
    const { q, type = 'all' } = query;

    // Build query parameters for search API
    const params = new URLSearchParams();
    if (q) params.append('search', q);

    // Fetch search results from API
    const searchRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/products?${params}`);
    const searchData = await searchRes.json();
    const products = searchData.data?.products || [];

    // Fetch videos if needed
    const videosParams = new URLSearchParams();
    if (q) videosParams.append('search', q);
    const videosRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/videos?${videosParams}`);
    const videosData = await videosRes.json();
    const videos = videosData.data || [];

    // Fetch sets if needed
    const setsParams = new URLSearchParams();
    if (q) setsParams.append('search', q);
    const setsRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/sets?${setsParams}`);
    const setsData = await setsRes.json();
    const sets = setsData.data?.sets || [];

    const results = {
      products,
      videos,
      sets
    };

    return {
      props: {
        results,
        query: q
      }
    };
  } catch (error) {
    console.error('Error fetching search results:', error);
    return {
      props: {
        results: { products: [], videos: [], sets: [] },
        query: ''
      }
    };
  }
}

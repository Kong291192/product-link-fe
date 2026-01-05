import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';

export default function Products({ products, categories, platforms, pagination, query }) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState(query.q || '');
  const [selectedCategory, setSelectedCategory] = useState(query.category || '');
  const [selectedPlatform, setSelectedPlatform] = useState(query.platform || '');
  const [minPrice, setMinPrice] = useState(query.minPrice || '');
  const [maxPrice, setMaxPrice] = useState(query.maxPrice || '');
  const [sortBy, setSortBy] = useState(query.sortBy || 'newest');
  const [currentPage, setCurrentPage] = useState(Number(query.page) || 1);
  const [isLoading, setIsLoading] = useState(false);
  const [allProducts, setAllProducts] = useState(products);
  const [allPagination, setAllPagination] = useState(pagination);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    const query = {};
    if (searchQuery) query.q = searchQuery;
    if (selectedCategory) query.category = selectedCategory;
    if (selectedPlatform) query.platform = selectedPlatform;
    if (minPrice) query.minPrice = minPrice;
    if (maxPrice) query.maxPrice = maxPrice;
    if (sortBy) query.sortBy = sortBy;

    router.push({
      pathname: '/products',
      query
    });
  };

  // Handle filter changes
  const handleFilterChange = (filterType, value) => {
    const query = { ...router.query };
    
    if (value) {
      query[filterType] = value;
    } else {
      delete query[filterType];
    }
    
    router.push({
      pathname: '/products',
      query
    });
  };

  // Reset all filters
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedPlatform('');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('newest');
    
    router.push('/products');
  };

  // Update state when router query changes
  useEffect(() => {
    setSearchQuery(router.query.q || '');
    setSelectedCategory(router.query.category || '');
    setSelectedPlatform(router.query.platform || '');
    setMinPrice(router.query.minPrice || '');
    setMaxPrice(router.query.maxPrice || '');
    setSortBy(router.query.sortBy || 'newest');
    setCurrentPage(Number(router.query.page) || 1);
  }, [router.query]);

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white">
      <Head>
        <title>Shop My Finds</title>
        <meta name="description" content="Browse products featured by the creator" />
      </Head>

      <div className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5 pb-2">
        <div className="flex items-center p-4 pb-2 justify-between">
          <button 
            className="flex size-10 shrink-0 items-center justify-center rounded-full active:bg-gray-200 dark:active:bg-white/10 cursor-pointer transition-colors"
            onClick={() => router.back()}
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center">Shop My Finds</h2>
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gray-200 dark:bg-white/5 cursor-pointer relative">
            <span className="material-symbols-outlined text-xl">shopping_bag</span>
          </div>
        </div>
        
        <div className="px-4 py-2">
          <div className="flex w-full items-center rounded-xl bg-white dark:bg-input-dark shadow-sm dark:shadow-none border border-gray-200 dark:border-white/5 h-12 transition-all focus-within:ring-2 focus-within:ring-primary/50">
            <div className="flex items-center justify-center pl-4 pr-2 text-gray-400 dark:text-gray-500">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input 
              className="flex-1 bg-transparent border-none text-base font-medium text-slate-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-0 p-0 h-full" 
              placeholder="Search keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleSearch(e);
                }
              }}
            />
          </div>
        </div>
        
        <div className="flex items-center gap-3 px-4 py-2 overflow-x-auto no-scrollbar mask-gradient-right">
          <button className="shrink-0 flex items-center justify-center size-10 rounded-lg bg-white dark:bg-input-dark border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white hover:border-primary/50 active:bg-gray-100 dark:active:bg-white/5 transition-all">
            <span className="material-symbols-outlined">tune</span>
          </button>
          <div className="w-[1px] h-6 bg-gray-300 dark:bg-white/10 shrink-0"></div>
          <button 
            className={`shrink-0 flex h-9 items-center px-4 rounded-full font-bold text-sm shadow-lg ${
              !selectedCategory ? 'bg-primary text-background-dark' : 'bg-white dark:bg-input-dark border border-gray-200 dark:border-white/5 text-slate-600 dark:text-gray-300'
            }`}
            onClick={() => handleFilterChange('category', '')}
          >
            All
          </button>
          {categories && categories.map((category) => (
            <button
              key={category._id}
              className={`shrink-0 flex h-9 items-center gap-2 px-4 rounded-full font-medium text-sm whitespace-nowrap active:scale-95 transition-transform ${
                selectedCategory === category.name 
                  ? 'bg-primary text-background-dark' 
                  : 'bg-white dark:bg-input-dark border border-gray-200 dark:border-white/5 text-slate-600 dark:text-gray-300'
              }`}
              onClick={() => handleFilterChange('category', category.name)}
            >
              <span className="size-4 rounded-full" style={{ backgroundColor: category.color || '#0dccf2' }}></span>
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-4 mt-2 mb-1 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-start gap-2">
        <span className="material-symbols-outlined text-blue-400 text-lg mt-0.5">info</span>
        <p className="text-xs text-blue-200/80 leading-relaxed">
          All "Buy Now" links redirect to partner stores. I earn a small commission on purchases.
        </p>
      </div>

      <main className="flex-1 px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
            {allProducts?.length || 0} Products Found
          </p>
          <div className="flex items-center gap-1 text-primary text-sm font-bold cursor-pointer bg-white/5 py-1 px-3 rounded-full hover:bg-white/10 transition-colors">
            <span>
              {sortBy === 'newest' ? 'Newest' : 
               sortBy === 'price-asc' ? 'Price: Low to High' : 
               sortBy === 'price-desc' ? 'Price: High to Low' : 'Newest'}
            </span>
            <span className="material-symbols-outlined text-base">sort</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {allProducts && allProducts.length > 0 ? (
            allProducts.map((product) => (
              <div key={product._id} className="group flex flex-col gap-2 rounded-2xl bg-white dark:bg-card-dark p-2 border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-md transition-shadow">
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-gray-100 dark:bg-white/5">
                  <img 
                    src={product.thumbnail} 
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/60 px-2 py-0.5 rounded-full backdrop-blur-sm">
                    <span 
                      className="size-3 rounded-full" 
                      style={{ 
                        backgroundColor: 
                          product.platform === 'amazon' ? '#ff9900' : 
                          product.platform === 'shopee' ? '#ee4d2d' : 
                          product.platform === 'lazada' ? '#00a651' : 
                          '#0dccf2' 
                      }}
                    ></span>
                    <span className="text-[10px] font-bold text-white uppercase tracking-wide">
                      {product.platform}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-1 px-1 pt-1">
                  <h3 className="text-sm font-medium leading-tight line-clamp-2 text-slate-900 dark:text-white">{product.name}</h3>
                  {product.price && (
                    <p className="text-sm font-bold text-primary">${product.price}</p>
                  )}
                  <div className="mt-2 w-full">
                    <a 
                      href={product.affiliateUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full flex h-9 items-center justify-center gap-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-black transition-colors text-xs font-bold uppercase tracking-wide"
                    >
                      <span>Visit Store</span>
                      <span className="material-symbols-outlined text-sm">open_in_new</span>
                    </a>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">No products found matching your criteria.</p>
              <button 
                className="mt-4 px-4 py-2 bg-primary text-white rounded-lg"
                onClick={resetFilters}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Pagination */}
        {allPagination && allPagination.pages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <button
              className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                currentPage === 1
                  ? 'border-gray-200 dark:border-white/10 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                  : 'border-gray-200 dark:border-white/10 text-slate-900 dark:text-white hover:bg-gray-100 dark:hover:bg-white/5'
              }`}
              onClick={() => handleFilterChange('page', Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            
            {Array.from({ length: allPagination.pages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                  currentPage === page
                    ? 'border-primary bg-primary text-background-dark'
                    : 'border-gray-200 dark:border-white/10 text-slate-900 dark:text-white hover:bg-gray-100 dark:hover:bg-white/5'
                }`}
                onClick={() => handleFilterChange('page', page)}
              >
                {page}
              </button>
            ))}
            
            <button
              className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                currentPage === allPagination.pages
                  ? 'border-gray-200 dark:border-white/10 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                  : 'border-gray-200 dark:border-white/10 text-slate-900 dark:text-white hover:bg-gray-100 dark:hover:bg-white/5'
              }`}
              onClick={() => handleFilterChange('page', Math.min(allPagination.pages, currentPage + 1))}
              disabled={currentPage === allPagination.pages}
            >
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        )}

        <div className="mt-6 border-t border-gray-200 dark:border-white/5 pt-6 pb-12 text-center">
          <p className="text-[10px] leading-relaxed text-gray-400 dark:text-gray-600 max-w-xs mx-auto">
            DISCLOSURE: As an affiliate, I may earn a commission from qualifying purchases made through links on this page at no extra cost to you.
          </p>
        </div>
      </main>

      <button className="fixed bottom-6 right-6 z-40 flex size-12 items-center justify-center rounded-full bg-primary text-black shadow-lg shadow-primary/30 transition-transform hover:scale-110 active:scale-95">
        <span className="material-symbols-outlined">arrow_upward</span>
      </button>
    </div>
  );
}

// Fetch data on the server side
export async function getServerSideProps({ query }) {
  try {
    // Build query parameters
    const params = new URLSearchParams();
    
    if (query.q) params.append('search', query.q);
    if (query.category) params.append('category', query.category);
    if (query.platform) params.append('platform', query.platform);
    if (query.minPrice) params.append('minPrice', query.minPrice);
    if (query.maxPrice) params.append('maxPrice', query.maxPrice);
    
    // Map frontend sortBy to backend sortBy
    let sortByParam = 'createdAt';
    let sortOrderParam = 'desc';
    
    switch (query.sortBy) {
      case 'price-asc':
        sortByParam = 'price';
        sortOrderParam = 'asc';
        break;
      case 'price-desc':
        sortByParam = 'price';
        sortOrderParam = 'desc';
        break;
      case 'name':
        sortByParam = 'name';
        sortOrderParam = 'asc';
        break;
      case 'newest':
      default:
        sortByParam = 'createdAt';
        sortOrderParam = 'desc';
        break;
    }
    
    params.append('sortBy', sortByParam);
    params.append('sortOrder', sortOrderParam);
    params.append('page', query.page || 1);
    params.append('limit', query.limit || 12);

    // Fetch from backend API
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/products?${params}`);
    const data = await res.json();
    
    const products = data.data?.products || [];
    const pagination = data.data?.pagination || {};

    // Fetch categories
    const categoriesRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/categories`);
    const categoriesData = await categoriesRes.json();
    const categories = categoriesData.data || [];

    // Fetch platforms (we'll use a static list for now since there's no API for platforms)
    const platforms = [
      { name: 'amazon', displayName: 'Amazon', color: '#ff9900' },
      { name: 'shopee', displayName: 'Shopee', color: '#ee4d2d' },
      { name: 'lazada', displayName: 'Lazada', color: '#00a651' },
      { name: 'tiki', displayName: 'Tiki', color: '#fe7b00' },
      { name: 'etsy', displayName: 'Etsy', color: '#d42b2d' },
      { name: 'shopify', displayName: 'Shopify', color: '#96bf48' },
      { name: 'other', displayName: 'Other', color: '#6c757d' }
    ];

    return {
      props: {
        products,
        categories,
        platforms,
        pagination,
        query: { ...query }
      }
    };
  } catch (error) {
    console.error('Error fetching products:', error);
    return {
      props: {
        products: [],
        categories: [],
        platforms: [],
        pagination: {},
        query: {}
      }
    };
  }
}
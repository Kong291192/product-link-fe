import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';

export default function AdminCategories() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('categories'); // 'categories' or 'sets'
  const [expandedCategory, setExpandedCategory] = useState(null);

  // Check if user is authenticated
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
    }
  }, [router]);

  // Mock data for categories
  useEffect(() => {
    // In a real app, fetch from API
    const mockCategories = [
      {
        _id: '1',
        name: 'Skincare Essentials',
        icon: 'spa',
        color: '#0dccf2',
        productCount: 5,
        updatedAt: '2 hours ago'
      },
      {
        _id: '2',
        name: 'Tech Accessories',
        icon: 'headphones',
        color: '#a855f7',
        productCount: 12,
        updatedAt: '1 day ago'
      },
      {
        _id: '3',
        name: 'Fall Wardrobe',
        icon: 'checkroom',
        color: '#f97316',
        productCount: 8,
        updatedAt: '3 days ago'
      }
    ];
    
    setCategories(mockCategories);
    setLoading(false);
  }, []);

  // Filter categories based on search term
  const filteredCategories = categories.filter(category => {
    return category.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleDelete = (categoryId) => {
    if (confirm('Are you sure you want to delete this category?')) {
      setCategories(categories.filter(category => category._id !== categoryId));
    }
  };

  const handleEdit = (categoryId) => {
    router.push(`/admin/categories/edit/${categoryId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400">Loading categories...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialias">
      <Head>
        <title>Manage Categories & Sets - Admin Dashboard</title>
        <meta name="description" content="Manage categories and sets in the admin dashboard" />
      </Head>

      <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto shadow-2xl">
        {/* Header */}
        <header className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-50">
          <button 
            className="text-gray-900 dark:text-white flex size-12 shrink-0 items-center justify-start cursor-pointer transition-opacity hover:opacity-70"
            onClick={() => router.push('/admin/dashboard')}
          >
            <span className="material-symbols-outlined" style={{fontSize: '24px'}}>arrow_back</span>
          </button>
          <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Library Organization</h2>
          <div className="flex w-12 items-center justify-end">
            <button 
              className="flex size-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary/20 hover:bg-primary/30 text-primary transition-colors"
              onClick={() => router.push('/admin/categories/add')}
            >
              <span className="material-symbols-outlined" style={{fontSize: '24px'}}>add</span>
            </button>
          </div>
        </header>

        {/* Segmented Control */}
        <div className="px-4 py-3 sticky top-[60px] z-40 bg-background-light dark:bg-background-dark backdrop-blur-md bg-opacity-90 dark:bg-opacity-90">
          <div className="flex h-10 flex-1 items-center justify-center rounded-lg bg-gray-200 dark:bg-[#1a2c30] p-1">
            <label 
              className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 transition-all duration-200 ${
                activeTab === 'categories' 
                  ? 'bg-white dark:bg-[#2C3E42] shadow-sm text-primary' 
                  : 'text-gray-500 dark:text-[#9cb5ba]'
              } text-sm font-medium leading-normal relative group`}
              onClick={() => setActiveTab('categories')}
            >
              <span className="truncate z-10 relative">Categories</span>
              <input 
                checked={activeTab === 'categories'} 
                className="invisible w-0 absolute" 
                type="radio" 
                value="Categories"
              />
            </label>
            <label 
              className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 transition-all duration-200 ${
                activeTab === 'sets' 
                  ? 'bg-white dark:bg-[#2C3E42] shadow-sm text-primary' 
                  : 'text-gray-500 dark:text-[#9cb5ba]'
              } text-sm font-medium leading-normal relative group`}
              onClick={() => setActiveTab('sets')}
            >
              <span className="truncate z-10 relative">Product Sets</span>
              <input 
                checked={activeTab === 'sets'} 
                className="invisible w-0 absolute" 
                type="radio" 
                value="Product Sets"
              />
            </label>
          </div>
        </div>

        {/* Content Area */}
        <main className="flex-1 flex flex-col pb-20">
          {activeTab === 'categories' ? (
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between px-4 pb-2 pt-4">
                <h3 className="text-gray-900 dark:text-white tracking-tight text-lg font-bold leading-tight">Active Categories</h3>
                <button className="text-xs font-medium text-primary hover:text-primary/80">Sort Order</button>
              </div>

              {filteredCategories.map((category) => (
                <div key={category._id} className="group relative overflow-hidden">
                  {/* Swipe Action Background */}
                  <div className="absolute inset-y-0 right-0 flex w-32 bg-red-500 z-0">
                    <div className="w-1/2 h-full flex items-center justify-center bg-gray-500">
                      <span className="material-symbols-outlined text-white text-sm">edit</span>
                    </div>
                    <div className="w-1/2 h-full flex items-center justify-center bg-red-500">
                      <span className="material-symbols-outlined text-white text-sm">delete</span>
                    </div>
                  </div>
                  <div className="relative z-10 flex items-center gap-4 bg-white dark:bg-[#162629] px-4 py-3 justify-between border-b border-gray-100 dark:border-[#233336] transition-transform active:-translate-x-16 touch-pan-y">
                    <div className="flex items-center gap-4 flex-1">
                      <div 
                        className="flex items-center justify-center rounded-lg shrink-0 size-10 text-white"
                        style={{ backgroundColor: category.color }}
                      >
                        <span className="material-symbols-outlined" style={{fontSize: '20px'}}>{category.icon}</span>
                      </div>
                      <div className="flex flex-col">
                        <p className="text-gray-900 dark:text-white text-base font-medium leading-tight truncate">{category.name}</p>
                        <p className="text-gray-500 dark:text-gray-400 text-xs font-normal leading-normal">{category.updatedAt}</p>
                      </div>
                    </div>
                    <div className="shrink-0 flex items-center gap-3">
                      <div className="px-2.5 py-1 rounded-full bg-gray-100 dark:bg-[#233336] text-xs font-medium text-gray-600 dark:text-gray-300">{category.productCount} items</div>
                      <span className="material-symbols-outlined text-gray-400 dark:text-gray-600 cursor-grab active:cursor-grabbing" style={{fontSize: '20px'}}>drag_indicator</span>
                    </div>
                  </div>
                </div>
              ))}

              {filteredCategories.length === 0 && (
                <div className="text-center py-12 px-4">
                  <div className="size-16 rounded-full bg-gray-100 dark:bg-[#162629] flex items-center justify-center mx-auto mb-4">
                    <span className="material-symbols-outlined text-gray-400 text-2xl">category</span>
                  </div>
                  <p className="text-gray-900 dark:text-white font-medium mb-1">No categories created yet</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs mx-auto">Create categories to organize your products.</p>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between px-4 pb-2">
                <h3 className="text-gray-900 dark:text-white tracking-tight text-lg font-bold leading-tight">Featured Product Sets</h3>
                <button className="text-xs font-medium text-primary hover:text-primary/80">Manage</button>
              </div>

              {/* Set Item 1 */}
              <div className="px-4 py-2">
                <div className="bg-white dark:bg-[#162629] rounded-xl p-4 shadow-sm border border-gray-100 dark:border-[#233336] flex flex-col gap-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-gray-900 dark:text-white font-bold text-base mb-1">Summer Lookbook 2024</h4>
                      <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                        <span className="material-symbols-outlined text-sm">movie</span>
                        <span className="text-xs">Linked to 2 Videos</span>
                      </div>
                    </div>
                    <button className="text-gray-400 dark:text-gray-500 hover:text-primary">
                      <span className="material-symbols-outlined">more_horiz</span>
                    </button>
                  </div>
                  {/* Thumbnails */}
                  <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                    {/* Video Thumbnail */}
                    <div className="relative shrink-0 w-24 aspect-[9/16] rounded-lg overflow-hidden bg-gray-800 border border-gray-200 dark:border-gray-700">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <span className="material-symbols-outlined absolute bottom-1.5 left-1.5 text-white text-sm">play_circle</span>
                      <div 
                        className="absolute inset-0 bg-cover bg-center" 
                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC6CNSvM5JybXOPNe2aGrHQO1w7yJkbyV-iAsgE5nn-3Ue4vOMt0D8ee04QCfnyJ4voMD0-oyHitYsJ17MY4bp-zKMyMJTkv0fuZzpWln1jrhk63TaocekPcdkCpv5UdBmmOgCabH96N-3g-n5KFkW3U-BpR4MPJaapGVGG-Y6yZEVt9WNfjBs57QZ7czYvFg81mAtdr1t1u_mFod0-woDPtNLa2dSZN8ShMKi6OxKIhKw9Hk6ge3CFFWROZBvf5YjhAIiVXOULmrs')" }}
                      ></div>
                    </div>
                    {/* Video Thumbnail */}
                    <div className="relative shrink-0 w-24 aspect-[9/16] rounded-lg overflow-hidden bg-gray-800 border border-gray-200 dark:border-gray-700">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <span className="material-symbols-outlined absolute bottom-1.5 left-1.5 text-white text-sm">play_circle</span>
                      <div 
                        className="absolute inset-0 bg-cover bg-center" 
                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA6-AXviBqjZkhGTDqb7RmP99nOgGwrFStrEgMqGwNSwDoBuITqvN17mctxPu7Zmc616ZwkYSXLjiMeYacOXgiMOtJoQ_FzIMAikKckxm6cehgyV21Vv6PHZSRJnlaBahKm-hB7GhSkwfWGrz3cppXwY9aWlyTCYYrM35yk-wzd2L_egcjp-2C9Pxd0yUhbIhXHwxLIsOez4mm9akSFQHuj0Xb6Mqb8WhUzHm6-dzaFWY5FI_hZIc7cMqJAigUOoEOv8RxH--fervU')" }}
                      ></div>
                    </div>
                    {/* Divider */}
                    <div className="w-px h-auto bg-gray-200 dark:bg-gray-700 mx-1"></div>
                    {/* Products Stack */}
                    <div className="flex items-center">
                      <div className="relative flex -space-x-3">
                        <div className="size-10 rounded-full ring-2 ring-white dark:ring-[#162629] overflow-hidden bg-gray-100">
                          <div 
                            className="w-full h-full bg-cover bg-center" 
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBO_31vjNpL-tX5oTlVQdzDN1dOU99y05eTz3FPlxI6r25F7XoNpCvHYj5EIogejrorMT7faacefvLSe7AHeLSn08zqnQ4WfD_i1NlkH5EDuOAbPVArV9HxKNGngr5RIsnqOTLA07LYkVAeJpGqvfHWdsSSQpq772Mi2hVx0gvGerVj3zazxR9olHhSdbLpI10j8YUcAWo5LxWwLwJ7hWUDvF4QfmHa2jFC-h7S24KWTUe-WoAzspdV_BGcIdujRrKOZIiRybhIHJ8')" }}
                          ></div>
                        </div>
                        <div className="size-10 rounded-full ring-2 ring-white dark:ring-[#162629] overflow-hidden bg-gray-100">
                          <div 
                            className="w-full h-full bg-cover bg-center" 
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDLOcJiQEkYXf_B-GI6za75kFnXnnwGe43o3xCRV0Tl37QO2jtphQJmIPLmClKLbFRIuO4KMQv4wBQV-s52bl_bIVdpSQ-blauL5-cL9gnKt2_FQhPggjJxpr-ypaYel0Vfe7_ytkffAo9UlueO1Cd069RMm8o13PWUKVwKaSh7XgJIy0VXOZtCazo-2vSSZh7hCXC6dEErubD9OJas0rxspBW0t5juf_MH8WvVFHOOQlxyNGcWXPYnVwNTqqoZn3REjHO6Iy-Vq8c')" }}
                          ></div>
                        </div>
                        <div className="size-10 rounded-full ring-2 ring-white dark:ring-[#162629] overflow-hidden bg-gray-100">
                          <div 
                            className="w-full h-full bg-cover bg-center" 
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDrbVMrHO_X8Fii3eALRX4gi7QA25589ucxZ8ljyu3DZSeuYPPCmFJAPRcCGFd-Sm6pPKhhOFs880RNeD3Ag3EvHuWiaXZ6Yes7tg1eDo-xW8rtcw9ZXysP8MhyQps0MVd0wI2jBGPVkWvOW0EqUknBcxHxv7plMXaLx30xNScq-3B2Duap6XxVEetUKh6GFwa2-GNLgjYlANcoGGgrA8iPoOaCeISFBSno2ixnmqADlL7HFpa-mRquwFCmcestHg3bc9-8FfdPtH0')" }}
                          ></div>
                        </div>
                        <div className="size-10 rounded-full ring-2 ring-white dark:ring-[#162629] bg-gray-100 dark:bg-[#2C3E42] flex items-center justify-center text-xs font-medium text-gray-500 dark:text-gray-300">
                          +1
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Set Item 2 */}
              <div className="px-4 py-2">
                <div className="bg-white dark:bg-[#162629] rounded-xl p-4 shadow-sm border border-gray-100 dark:border-[#233336] flex flex-col gap-4 opacity-100">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-gray-900 dark:text-white font-bold text-base mb-1">My Desk Setup</h4>
                      <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                        <span className="material-symbols-outlined text-sm">movie</span>
                        <span className="text-xs">Linked to 1 Video</span>
                      </div>
                    </div>
                    <button className="text-gray-400 dark:text-gray-500 hover:text-primary">
                      <span className="material-symbols-outlined">more_horiz</span>
                    </button>
                  </div>
                  {/* Thumbnails */}
                  <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                    {/* Video Thumbnail */}
                    <div className="relative shrink-0 w-24 aspect-[9/16] rounded-lg overflow-hidden bg-gray-800 border border-gray-200 dark:border-gray-700">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <span className="material-symbols-outlined absolute bottom-1.5 left-1.5 text-white text-sm">play_circle</span>
                      <div 
                        className="absolute inset-0 bg-cover bg-center" 
                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAoNql2MkL874hWcWL35qKDCNaY-ldKdXgv36qNleiEpPYLnRxvr9Q1zOZPRJCewszTWw-EC8D9Av-iKU5qk-CwgjkK1PFFgrTcX6pWKncpas2mU_XY07fyp5yqHw2QmRN_Pc1xcisMDfALOYviBnusrM4YkITxH0OQCHEu0sqWde6N1gPZxnOxjRwRhC9hkbzP3EWLfsxLMWRXe_b1knhj0RPw4EmImfI4wdqR1u63jKLItSl24gJG5uLu64OF1C6xp_zhWo0es5k')" }}
                      ></div>
                    </div>
                    {/* Divider */}
                    <div className="w-px h-auto bg-gray-200 dark:bg-gray-700 mx-1"></div>
                    {/* Products Stack */}
                    <div className="flex items-center">
                      <div className="relative flex -space-x-3">
                        <div className="size-10 rounded-full ring-2 ring-white dark:ring-[#162629] overflow-hidden bg-gray-100">
                          <div 
                            className="w-full h-full bg-cover bg-center" 
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAVTniacthRrcC6R9DsJ0fshKr2VoH3JqrSbnHi3zaw5qW8E8TqvI8CDvrghBjK4RQ7lBgGlqMixfWDNSOHIkOxVjDlYW4tYRvjajCUYSH6eQ6E44UussevCUHWaKzf48qNkLsV4ZFxWtyXzGHcoFtrGaPisT-Ds7nCf5ocfG_3TZ-4LDq4kdStMBCJYRWqnsRO6TRFZOm9XcsJigcIl_om7TzfYLrJk-ZvZGzlQFIbNK6bvUnwd5EjHkaxpIK7c5uxXzuSAcDORcM')" }}
                          ></div>
                        </div>
                        <div className="size-10 rounded-full ring-2 ring-white dark:ring-[#162629] overflow-hidden bg-gray-100">
                          <div 
                            className="w-full h-full bg-cover bg-center" 
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA7g1Nvi3x2Yntuu1WS7HvIkueeOWay6f5YQx8tKen8t_kjiX3hzQRE1Ic2Tn6OJI5FSYmOer3DzoU_6lmY6tw8qZIhEIeClJ8cQBTSo0IcSDSK1hBfT70SoSv1P-zRYeu_yMChK6pPa6E2JOy5oZ9ldhprE_pv3zkFwH470t5YpKauAFJeCGMt3RFx0J1mPiz74FOw6WMWkIW90ULXnCPlTNyB-DIJggexVPqyq6crWR4rfuNx7P_-lu05RBsrWfLWLCNtCRA5dQo')" }}
                          ></div>
                        </div>
                        <div className="size-10 rounded-full ring-2 ring-white dark:ring-[#162629] bg-gray-100 dark:bg-[#2C3E42] flex items-center justify-center text-xs font-medium text-gray-500 dark:text-gray-300">
                          +6
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Floating Action Button (Optional Alternative to Header Add) */}
        <div className="fixed bottom-6 right-6 z-50">
          <button 
            className="flex items-center justify-center size-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 hover:scale-105 transition-transform"
            onClick={() => router.push('/admin/categories/add')}
          >
            <span className="material-symbols-outlined" style={{fontSize: '28px'}}>add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
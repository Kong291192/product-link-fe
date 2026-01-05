import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';

export default function Sets({ sets }) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}&type=sets`);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden bg-background-light dark:bg-background-dark">
      <Head>
        <title>Collections - Product Sets</title>
        <meta name="description" content="Browse product collections and sets" />
      </Head>

      {/* Sticky Header */}
      <div className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
        <div className="flex items-center p-4 pb-2 justify-between">
          <button 
            className="flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            onClick={() => router.back()}
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Collections</h2>
          <button className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined">shopping_bag</span>
            <span className="absolute top-3 right-3 h-2 w-2 rounded-full bg-primary ring-2 ring-background-light dark:ring-background-dark"></span>
          </button>
        </div>
        
        {/* Search Bar */}
        <div className="px-4 py-2">
          <form onSubmit={handleSearch} className="flex flex-col h-12 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-xl bg-surface-light dark:bg-surface-dark shadow-sm border border-gray-200 dark:border-transparent group focus-within:ring-2 focus-within:ring-primary/50 transition-all">
              <div className="text-gray-400 dark:text-[#9cb5ba] flex items-center justify-center pl-4">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input 
                className="flex w-full min-w-0 flex-1 bg-transparent border-none text-base text-slate-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-[#9cb5ba] px-3 focus:outline-none focus:ring-0 h-full" 
                placeholder="Search sets (e.g. Summer vibes)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </form>
        </div>
        
        {/* Chips / Filters */}
        <div className="flex gap-2 px-4 py-3 overflow-x-auto no-scrollbar mask-linear-fade">
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-900 dark:bg-white px-4 transition-transform active:scale-95">
            <p className="text-white dark:text-background-dark text-sm font-bold leading-normal">All</p>
          </button>
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-white/5 px-4 transition-transform active:scale-95">
            <p className="text-slate-600 dark:text-gray-300 text-sm font-medium leading-normal">Fitness</p>
          </button>
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-white/5 px-4 transition-transform active:scale-95">
            <p className="text-slate-600 dark:text-gray-300 text-sm font-medium leading-normal">OOTD</p>
          </button>
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-white/5 px-4 transition-transform active:scale-95">
            <p className="text-slate-600 dark:text-gray-300 text-sm font-medium leading-normal">Tech</p>
          </button>
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-white/5 px-4 transition-transform active:scale-95">
            <p className="text-slate-600 dark:text-gray-300 text-sm font-medium leading-normal">Beauty</p>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        {/* Creator's Pick Section */}
        <div className="pt-6 px-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight">Creator's Pick</h2>
            <span className="text-primary text-sm font-bold cursor-pointer">View</span>
          </div>
          
          {/* Featured Card */}
          <div className="group relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-lg">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDUGRK3XXvWcfAUFBkVZw6TdrigVQHhawKQcmeSUROiv-sUVjXJdWiiTQOT-0er6S1nATpxQLQ65g7NqYSNt_ZgC_zNmIAYqmqyhJ8EtE8xHkglpS7m81JCiwx8IxydL18uF8QhZ4qPqUMoqEJYZQmILH4NeuROB7WVRMh5oTUVJ0n_I7DeXaLS_7ehcbmBF5yi_F8IDt9uIj_g0I_zyRbBjvJlN1uFp4RtETvg9KmO8__mYIpjvvXCSmrXkaai9nyPovNFtRhFYmw')" }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md rounded-full p-2 text-white">
              <span className="material-symbols-outlined text-[20px] block">videocam</span>
            </div>
            <div className="absolute bottom-0 left-0 w-full p-4 flex flex-col gap-1">
              <span className="bg-primary text-background-dark text-[10px] font-bold px-2 py-0.5 rounded w-fit uppercase tracking-wider">Trending</span>
              <h3 className="text-white text-xl font-bold leading-tight">Vanilla Girl Gym Fit</h3>
              <div className="flex items-center justify-between mt-1">
                <p className="text-gray-300 text-sm font-medium">3 items • Seen in 2 videos</p>
                <button className="flex items-center justify-center rounded-lg h-9 px-4 bg-white text-black text-sm font-bold hover:bg-gray-100 transition-colors">
                  Shop Set
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Latest Collections Grid */}
        <div className="mt-8 px-4">
          <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight mb-4">Latest Drops</h2>
          <div className="grid grid-cols-2 gap-4">
            {sets && sets.length > 0 ? (
              sets.map((set) => (
                <div key={set._id} className="flex flex-col gap-3 group cursor-pointer">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface-dark">
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                      style={{ backgroundImage: `url('${set.thumbnail}')` }}
                    ></div>
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                    <div className="absolute top-2 right-2 flex items-center justify-center h-8 w-8 rounded-full bg-black/30 backdrop-blur-sm text-white">
                      <span className="material-symbols-outlined text-[18px]">play_arrow</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">{set.name}</h3>
                      <span className="text-xs font-bold text-slate-500 dark:text-gray-400 bg-slate-100 dark:bg-white/10 px-1.5 py-0.5 rounded">
                        ${set.price || '0'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex -space-x-2 overflow-hidden">
                        {set.productIds && set.productIds.slice(0, 3).map((productId, idx) => (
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
                        {set.productIds && set.productIds.length > 3 && (
                          <div className="inline-block h-6 w-6 rounded-full ring-2 ring-background-light dark:ring-background-dark bg-slate-200 text-[8px] flex items-center justify-center text-black font-bold">
                            +{set.productIds.length - 3}
                          </div>
                        )}
                      </div>
                      <button className="text-primary text-xs font-bold hover:underline">Shop</button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-2 text-center py-12">
                <p className="text-gray-500 dark:text-gray-400">No product sets found.</p>
              </div>
            )}
          </div>
        </div>

        {/* More Content Loading State Placeholder */}
        <div className="mt-8 px-4 pb-8 flex justify-center">
          <div className="h-1 w-12 bg-gray-200 dark:bg-gray-800 rounded-full"></div>
        </div>
      </div>

      {/* Floating Bottom Navigation */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[360px] bg-black/90 dark:bg-surface-highlight/95 backdrop-blur-xl border border-white/5 shadow-2xl rounded-full px-6 py-3 flex items-center justify-between z-50">
        <button className="flex flex-col items-center gap-1 group">
          <span 
            className="material-symbols-outlined text-gray-400 group-hover:text-white transition-colors" 
            style={{fontVariationSettings: "'FILL' 0"}}
          >
            home
          </span>
        </button>
        <button className="flex flex-col items-center gap-1 group">
          <span 
            className="material-symbols-outlined text-primary shadow-[0_0_10px_rgba(13,204,242,0.5)]" 
            style={{fontVariationSettings: "'FILL' 1"}}
          >
            grid_view
          </span>
        </button>
        <button className="flex flex-col items-center gap-1 group">
          <span 
            className="material-symbols-outlined text-gray-400 group-hover:text-white transition-colors" 
            style={{fontVariationSettings: "'FILL' 0"}}
          >
            favorite
          </span>
        </button>
        <button className="flex flex-col items-center gap-1 group">
          <div className="size-6 rounded-full bg-gradient-to-tr from-primary to-purple-500 p-[1px]">
            <img 
              className="rounded-full w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCc0n9tqBvFQ0YWK0ym2_wH28n1bGYv_oX48OxgxatT2LqpMYDV6OLVNq9ql74Nc2KJCwkW0xEAX4svH7OfC5JFatqj98Wb7Aah92CUInFcwHnwWeNI5lF5VdV8bgaRoNv5jeZuNqJaVa1y5cQGseHePD74eFRB7D_4bci9LBOSXZwyvBe6ohPIsySvMRBwRWh2RXhPBhvNoUYnj9FQ81ml2pjUBFeHgzdNe4WPjmUOaJXI0HjnZ1W4YT8EZbtYg_PJQobpN2IoaXQ"
              alt="User profile avatar"
            />
          </div>
        </button>
      </div>
    </div>
  );
}

// Fetch data on the server side
export async function getServerSideProps() {
  try {
    // In a real application, you would fetch from your backend API
    // For now, we'll use mock data that matches the HTML structure
    const sets = [
      {
        _id: 's1',
        name: 'City Runner',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXzKxGIEA48moVgbMGH9H4LDdw5RzNP-AyQVn0xpmrGAVTTxafeSJTwcBSpWg3oKd1ULOEuvHXyhu3PmsNUbqGfsbjekO524a2ZkRC48b8s37v_594Pn2tb9yjUFP3mHHxG17584FLVk-1pQcT2u7YQr6vdM9RhDLp_z4MY29gwMw7WseqHAxofwG4sBv2j9Sd3rCuB8zJZ-mfGwKz4oAKsMIXKb88WGdZraRaOf3waRwTgsNZX7abNAWc0fuoPK46nLCG4eANyfk',
        price: 145,
        productIds: [
          { thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGC2NtDxxdT4jPEjGav84lWMHSuLYJbqaYlAYaW8-110BZvZwOxSbcgLwbcmvrV6bwQNgVp_Dh6SlSqH8r48vNdIJfu7f-ei5GWWwC56dRhv83cxYPz5SWeaEkSyTGATfmEkBAEM1xIz2Gq0kLx6detWhmHOjs909oYL8aFImBDauYZthO__RdcZShyDTxm0gLSYFPO5oVg7WyP4GLJXQ_NZYiTgKaQlzzvBom4yL7KRw4GJS4u-HUDRzJMQz8-X-7MoJ7vqo5uCI' },
          { thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEfOy6cluRoG8NXSxTMCMgTXgasSr6GjUmnX4kEjiIlHge8spmZ2_hTCwWiFhv8wyXLMAH9qkSujKtXaZBehIjx2_UpkVUw2plEWyS3qkxNfsmSjiW7yvnQBdxwV0MGDoElo9dsCTsRrUDbUzXzikilW6MMCkaRxYT5J1cYq9BAkBcfQz5E7c5hjP31S2_yfKuC2DkuVlkkuP55ynTAQCDsuM1KY76vP36EsDSXU6r_SJm65h-ltKi_GTCGEjyGPRe-4iUvgMUM_U' },
          { thumbnail: 'https://via.placeholder.com/24x24' }
        ]
      },
      {
        _id: 's2',
        name: 'WFH Cozy',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWdgWfQhoFGtwK_a3Fzr6uMBVplsxXX0LgWDP8D7mH4yIVVRWisN8IeG5rwZUMMPt8EZMjcqj1KmXbbpvpuh3MC79g4pHSeuwtvnfqV1j40GzfNqeFZohmnWLsGrI_aEYIIn3F5eaL28bNnk_z-vMkIOusI60_Dv3mnzoL26kHYsjZupiH6RluoxbeEJzXelLr_elusMa51cSXWENBDrv0S_qjo56cdHphYGIS1CtNAUnbG8y0WrpIhdsPdVF6_oKOkaa9aUIwvy4',
        price: 89,
        productIds: [
          { thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQiQNXgNMbmbv_CFcYLHuyVWvpRLSN82KtAwhfCyYrRDcN8JHnz_sAWTJkDUiJ9cmJSZJXy7GGTwLJ7bEuefDdZxKFHA8ja1JlzzLNjnsvpQLL14eiv-haVdkJ9fsWLgo_tZdR18oU30IWvSVPIfEE4zhJ7zpyZYTiDJlS-D1O0-UXzx48bSoyKWa5BGpofuf81HzWVIgk4f8CqwbVfQzMg3kUhu-5n3LVbws3LBF-miuoxmlnL7FS_srzy2kki4t0Da5-ySh2EHI' },
          { thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBk5Gf1s9SBy5d6oAFKQRw1LTuzZ9aG_O1SvvWaL_GgmmiRF0Q-j0v0YnGd-Tb_Ujj4yzJPz0JNkufpGy1n5o7fDWawmyEe49UvGIErIpQIz1BMDds6jR169b3O4ucrk6C4ITDFu_oQ19E9_yKDSxvRw1mW-MUeljzJ4WydU0ucb0QWDxOexxUNGmCQtSFMMJVK0No8cVdefuShlM34MRq1LRazsVo8i028NZbifD-n-duAl0QDvTtMtp4SfdZ7QwDkc8fJS2fxGOE' },
          { thumbnail: 'https://via.placeholder.com/24x24' }
        ]
      },
      {
        _id: 's3',
        name: 'Morning Glow',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGc8vvUPj7fMruatTV78vzve1K713tRYvF1VH04h1dwq2prbjlsTJfpi8YoWzPrCKTvDCgi1xeuy5tX5-0hYvDMR3vInZns8_28PHAI1lA7HSz5SK06L5m0i-kgbT6nKwEnsFSFjiI_5nk80OjDgu3YTJP1xpkxhwY8jgxQ6vC3O9e1BjlR5FIWJHwjnvNr_KJlCl5ucvBZXdfQVTgBPmou1NJx3ZtAet5BvqeslcXheuW27DRR2x3auEMgMrzXRwW6ZdJfVMHres',
        price: 210,
        productIds: [
          { thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJCyLqxhrYpgl3B1egBCtB0qoKg93J8fqE6wLS28rx1B3ybVbMhaIAO8xfel4AmGKJkXjgC71J8GpdWj0t05LOQod9sWtPxklseOMqlMgvKSpILZ4W5crTX5dpu1YstmqW2nhGjFJrsess785a99O9wFBbOUGBNIqXPSbWCryaBKneBa8aKKL_NQrqOc6ZyLpcljUpuwVfXiG9FWq7nNbvpTD0HYdI-7NbmiKVW2XCqez07WBephQVfRzQcvf46cciR8qn5uRTzt8' },
          { thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCf9gi7QfyFeGdpaA5BfzV9DZEPqfGTQvyoBIWSIj2jCG26iQUZL5HQTCYklXFS29VAixwyIDFQDpm3VSWfE4nPls_37ltjMBhzwgb2deYUNEkpWcfka5BxXvE4tyP1GG-shjUoOY6aky7ArdGw5CK1LJwGCeDZ_HDEYZPcImscgPQbSOW9DCymnY7ek1nrztOR8HmnCZq52_ZKNhgBvRe1xDPFvpzO2MuiF7vzKZZv4ZgvS_ZWcIAfOoz8w010XNMhBuV3VBM22r8' },
          { thumbnail: 'https://via.placeholder.com/24x24' }
        ]
      },
      {
        _id: 's4',
        name: 'Tech Essentials',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBT-e6KDG2eSYvfJKG1oOsOZVdM_K5cwRBDt_bksTSwsjgP97fwCZx2OvMGZ07xrLpE2FKTtIKqsBnL-Cvgdj2g3fKM0SdvSVGW_4I15IR8FUuu4jPRDwoPuMAtIpQBKJuUf-JAQDBlCLBegGrGV1RsVFJnPEE_iBYdhV_xPoSa_Aa4QyQD6UCpbwWZCRF-Ds6syolYypLRXjf4xZObHnIBifIIX0u4ucx6hYb5r9gIqfhymbAnNR4nNiL9M2PDknxfO_MhdiXD__A',
        price: 350,
        productIds: [
          { thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5V30YIBG2BnK_SDQKnk8kbekmohNC1RvJAnsXHgMakyOPN5Ep-ZhoLxfY2diVdIQJHxcwziYA0c9GCzj6kyod_wKNP07sjK7MD5qpSHnR32t2whbywNOvEJvoSVjuq3HKETAa6UPyg2lp_spmAsMH2YsvfS7s647ZA6U1wnRfXHg48lwlr1I6gjvjSTXMyHUAxNhUd7xY4y3kpU4OdtRJJQ8SYbvq6CilBTGFaYhTrTjjLZpNvL0GPpAPdewzKOf8WzPosSQXC9A' },
          { thumbnail: 'https://via.placeholder.com/24x24' }
        ]
      }
    ];

    return {
      props: {
        sets
      }
    };
  } catch (error) {
    console.error('Error fetching sets:', error);
    return {
      props: {
        sets: []
      }
    };
  }
}
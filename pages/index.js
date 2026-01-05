import Head from 'next/head';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';

export default function Home({ videos, featuredProducts }) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleViewProducts = (videoId) => {
    router.push(`/video/${videoId}`);
  };

  const handlePlatformFilter = (platform) => {
    setPlatformFilter(platform);
  };

  // Filter videos based on platform
  const filteredVideos = platformFilter === 'all' 
    ? videos 
    : videos.filter(video => video.platform === platformFilter);

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      <Head>
        <title>Creator Bio & Videos</title>
        <meta name="description" content="Find products featured in creator videos" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="w-10">
            {/* Spacer or Back Button if needed */}
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] opacity-0 animate-fade-in transition-opacity duration-300">@CreatorName</h2>
          <div className="flex items-center gap-3 w-10 justify-end">
            <button className="text-slate-900 dark:text-white hover:text-primary transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="text-slate-900 dark:text-white hover:text-primary transition-colors">
              <span className="material-symbols-outlined">ios_share</span>
            </button>
          </div>
        </div>
      </header>

      {/* Profile Header */}
      <div className="relative flex flex-col items-center pt-6 pb-2 px-4">
        <div className="relative mb-4 group cursor-pointer">
          <div 
            className="h-28 w-28 rounded-full bg-cover bg-center border-4 border-white dark:border-surface-dark shadow-lg" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAwigmEPie_vUfrx8V21s3GgJP7aubd1dLM7gJ7eaaGZBtyRMgfSJ1s0TplzNGwN-9CkPTZEoOtiqR9afmfKXRfVtgrQV1175wJXPWjqTukrlR7XU88UQL748LhZE7sJTkKPNyGcLtkEQimdYfu6qcV5MWYhZhV87FNfXbJP9lRgDmtBXYB4rkNjgybDgafxcGlay1eYiuivMMyXxpcpmpLZoFJV0PMHkJxKJznroNS-uIUv2pMlNrRZsneeOseHuyETdX6GAtsF8A')" }}
          ></div>
          <div className="absolute bottom-0 right-0 bg-primary text-background-dark rounded-full p-1.5 flex items-center justify-center border-2 border-background-dark">
            <span className="material-symbols-outlined text-[16px] font-bold">check</span>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-center mb-1">@CreatorName</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm text-center max-w-[80%] leading-relaxed">
          Tech reviewer & lifestyle vlogger. <br/>Building the ultimate desk setup one gadget at a time. 👇
        </p>
      </div>

      {/* Social Actions */}
      <div className="px-4 py-4">
        <div className="grid grid-cols-3 gap-3">
          <a className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors" href="#">
            <div className="rounded-full bg-pink-500/10 p-2 text-pink-500">
              <span className="material-symbols-outlined">photo_camera</span>
            </div>
            <span className="text-xs font-semibold">Instagram</span>
          </a>
          <a className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors" href="#">
            <div className="rounded-full bg-cyan-400/10 p-2 text-cyan-400">
              <span className="material-symbols-outlined">music_note</span>
            </div>
            <span className="text-xs font-semibold">TikTok</span>
          </a>
          <a className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors" href="#">
            <div className="rounded-full bg-red-500/10 p-2 text-red-500">
              <span className="material-symbols-outlined">smart_display</span>
            </div>
            <span className="text-xs font-semibold">YouTube</span>
          </a>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-2 sticky top-[60px] z-40 bg-background-light dark:bg-background-dark pb-4">
        <form onSubmit={handleSearch} className="flex flex-col w-full h-12 shadow-sm">
          <div className="flex w-full items-center rounded-xl bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all overflow-hidden h-full">
            <div className="pl-4 pr-2 text-slate-400">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input 
              className="w-full bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white placeholder:text-slate-400 h-full text-base" 
              placeholder="Search videos or products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </form>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-2 px-4 pb-6 overflow-x-auto no-scrollbar">
        <button 
          className={`flex h-9 shrink-0 items-center justify-center px-5 rounded-full text-sm font-semibold transition-transform active:scale-95 ${
            platformFilter === 'all' 
              ? 'bg-slate-900 dark:bg-white text-white dark:text-background-dark' 
              : 'bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-slate-600 dark:text-slate-300 hover:border-primary transition-colors'
          }`}
          onClick={() => handlePlatformFilter('all')}
        >
          All
        </button>
        <button 
          className={`flex h-9 shrink-0 items-center justify-center px-5 rounded-full text-sm font-medium transition-transform active:scale-95 ${
            platformFilter === 'tiktok' 
              ? 'bg-slate-900 dark:bg-white text-white dark:text-background-dark' 
              : 'bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-slate-600 dark:text-slate-300 hover:border-primary transition-colors'
          }`}
          onClick={() => handlePlatformFilter('tiktok')}
        >
          <span className="material-symbols-outlined text-[18px] mr-1">music_note</span> TikTok
        </button>
        <button 
          className={`flex h-9 shrink-0 items-center justify-center px-5 rounded-full text-sm font-medium transition-transform active:scale-95 ${
            platformFilter === 'youtube' 
              ? 'bg-slate-900 dark:bg-white text-white dark:text-background-dark' 
              : 'bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-slate-600 dark:text-slate-300 hover:border-primary transition-colors'
          }`}
          onClick={() => handlePlatformFilter('youtube')}
        >
          <span className="material-symbols-outlined text-[18px] mr-1">smart_display</span> YouTube
        </button>
        <button 
          className={`flex h-9 shrink-0 items-center justify-center px-5 rounded-full text-sm font-medium transition-transform active:scale-95 ${
            platformFilter === 'instagram' 
              ? 'bg-slate-900 dark:bg-white text-white dark:text-background-dark' 
              : 'bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-slate-600 dark:text-slate-300 hover:border-primary transition-colors'
          }`}
          onClick={() => handlePlatformFilter('instagram')}
        >
          My Picks
        </button>
      </div>

      {/* Video Grid */}
      <div className="px-4 grid grid-cols-2 gap-4">
        {filteredVideos.map((video) => (
          <div key={video._id} className="group relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-gray-200 dark:bg-gray-800">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" 
              style={{ backgroundImage: `url('${video.thumbnail}')` }}
            ></div>
            <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm p-1.5 rounded-full text-white">
              <span className="material-symbols-outlined text-[16px]">
                {video.platform === 'tiktok' ? 'music_note' : 
                 video.platform === 'youtube' ? 'smart_display' : 
                 video.platform === 'instagram' ? 'photo_camera' : 'videocam'}
              </span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-3 flex flex-col gap-2">
              <h3 className="text-white text-sm font-bold leading-tight line-clamp-2">{video.title}</h3>
              <button 
                className="w-full bg-primary hover:bg-primary/90 text-background-dark text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                onClick={() => handleViewProducts(video._id)}
              >
                <span className="material-symbols-outlined text-[16px]">shopping_bag</span>
                View Products
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Featured Products Section */}
      {featuredProducts && featuredProducts.length > 0 && (
        <div className="px-4 mt-6">
          <h2 className="text-lg font-bold mb-3">Featured Products</h2>
          <div className="grid grid-cols-2 gap-3">
            {featuredProducts.map((product) => (
              <div key={product._id} className="bg-white dark:bg-surface-dark rounded-lg p-2 border border-gray-100 dark:border-gray-800">
                <div 
                  className="w-full aspect-square rounded-lg bg-gray-100 dark:bg-gray-800 mb-2"
                  style={{ backgroundImage: `url('${product.thumbnail}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                ></div>
                <h3 className="font-semibold text-sm line-clamp-1">{product.name}</h3>
                <p className="text-primary font-bold">{product.price ? `$${product.price}` : ''}</p>
                <span className="inline-flex items-center rounded-md bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                  {product.platform}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State / Loading State Hint (Optional visual filler) */}
      <div className="flex flex-col items-center justify-center py-10 opacity-50">
        <span className="material-symbols-outlined text-4xl text-slate-500 mb-2">more_horiz</span>
        <p className="text-xs text-slate-500">Loading more content...</p>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-background-dark border-t border-gray-200 dark:border-gray-800 pb-safe pt-2 px-6 z-50">
        <div className="flex items-center justify-between pb-4">
          <button className="flex flex-col items-center gap-1 text-primary">
            <span className="material-symbols-outlined filled" style={{fontVariationSettings: "'FILL' 1"}}>home</span>
            <span className="text-[10px] font-medium">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300">
            <span className="material-symbols-outlined">search</span>
            <span className="text-[10px] font-medium">Search</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300">
            <span className="material-symbols-outlined">favorite</span>
            <span className="text-[10px] font-medium">Saved</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 relative">
            <div className="absolute -top-1 -right-1 h-3.5 w-3.5 bg-primary rounded-full border-2 border-background-dark"></div>
            <span className="material-symbols-outlined">shopping_cart</span>
            <span className="text-[10px] font-medium">Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// Fetch data on the server side
export async function getServerSideProps() {
  try {
    // In a real application, you would fetch from your backend API
    // For now, we'll use mock data that matches the HTML structure
    const videos = [
      {
        _id: '1',
        title: 'My 2024 Minimalist Desk Tour',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkmjNWraqUJtsXvRxvqU58hazPZd8rRAByJQs8WuaqVI7f1eCbkV_1q4UYl8jvp4hiBWdEAO4ikdFW52Xuj4-uGBSNccKbf6iRp62gWQD5okbyKn9LkDHGLyOeWMTMVoweAU1nI75n5oIGqLaxQQUCmNBA9LpeTeBFgX45EMzKSPBaCFX-B74WWZu3GtrkjlbRQhTsQ8X5m7du9rj7vra2mc_DVBaleE_jVrRJ1vQdJeoNuM98sBn3MYR12vWR5I2-3Lo2miuZL00',
        platform: 'youtube',
        description: 'A tour of my minimalist desk setup with the best productivity tools.'
      },
      {
        _id: '2',
        title: 'Top 5 Camera Features You Missed',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGzd6RUjN9AS9eT-gCyTKpf7OKC58q1cSY7CX3f06BZI003T90-4kVk08_cY9Y_AtFeUECsJH_-qDWS-BSBcQ6nbfiav9rQeeV9Q3p7ERsIbEqM1JZ2kNivfuFa0L014Uq8vh-w9JxEuQaQeCJFXe7dHNx3WRl5dCvRGUiM2fVnzSpn3o9QkGRlyYqU1akNJnh-Ublup-DLl-zeb-MHMeBN-tXgvF3ViGHcBN76Xn0_P4-zGinL53WWv1uZuv8vgGZ9zsnEqsFso0',
        platform: 'tiktok',
        description: 'Discover the hidden camera features that will improve your photography.'
      },
      {
        _id: '3',
        title: 'Best Keyboard under $100?',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXWFUF-TuU52LPJYR2Na6ghn4SDYSLeZOM9HvatRML5CIx-2_9rwkjqtaRQoMGOmiG1MA-w6jg67jvp0UdBJaVfcV5JUpUw0oK9I7YzmpNoy3v4-94RXDWPfaqbokvsOHSOrMsWxpy4l1sOwCB8hN_c6oaY2J1bFbK6Yyv9DOdutr2O5nIC1em5qvw4s0GDN8wo3DLEtMGYzV6p8wEagqeM6g8d-Ix-QU_tVU8ESwaceXx9_kQui1XlwIwbuSOvhsPELvnICPe0rk',
        platform: 'instagram',
        description: 'Reviewing the best mechanical keyboards under $100.'
      },
      {
        _id: '4',
        title: 'Productivity Hacks 101',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgfYH9siCkkZATeNhcG9opQdA6_iOIK-B2MkJqi5htWuMYhIGEhV1tJQ5_PaCtLn7_kPe-hnFDlJfk2PIR5j1ebCkoUa94GWdu70G-S5TgGBoS7YKuk71fcTmakbTDrJcfJ5eMdDrH_TI6Xt2NmNobjp6YPHOJgDNtlWsRT2MRMfau8DuiUolXWKhWi17zqV22qpJYB_insjYyYCAn8bB6PgFHolArWAuT8W1xXy7aLJMHA2-xwQQQC5Sl00yxX1OEnL3Evy9pwcQ',
        platform: 'youtube',
        description: 'Simple productivity tips that will change your workday.'
      }
    ];

    const featuredProducts = [
      {
        _id: 'p1',
        name: 'Sony ZV-1 Vlogging Camera 4K',
        price: 799.99,
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqv1umt7ZCHrw28bIiN34bWr6rljK5VB62Kudg6Hy1xnpzRGI-aUIeqAH0e1a93Rpcqy703Yx_k1bXg-528wg-Zsay6j8PLLFjRtgCdP0zSFNA5Sbc38h6OheIJHlIpnz5pbKH1MU1C9f7GCq8m5kLXgzmKcvov48CyOFaQF8m7SEPFvJ99-ZnG50eu7dIWvGX6pWZ03PdXhBUt71_8RUgY0WX_27wyiHkTWebWCdqd7tmzy2kSiH9aXTz48Q-8sow4opAZuebrxk',
        platform: 'amazon'
      },
      {
        _id: 'p2',
        name: 'Velvet Matte Lipstick - Ruby Red',
        price: 18.99,
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVRYkHsT3sXas2AsD2LDWvNASgFhC1eTr5-L3aqpmYg7ZgF2tz8S0-L3PLK7dSVd8ZhXGWPxgrHIRfn1WiRQ1FSk6uFh5THduY2FJr5zgk8FQBrhikbvYpcP1dtZN7oDHUaMjpGfDozRJrH4WHLJGJhQkTSVN9Ts6viHNgq2XiFZMPhya112fMyrel6L-yB1U7o6YLKXPLvpfYYLBIXWVoK8R8rZ23qPD6i6oP_PXPJJioX_ER0RfIIHGjAk9z3M702GtLmc59U3U',
        platform: 'shopee'
      },
      {
        _id: 'p3',
        name: 'Minimalist LED Desk Lamp',
        price: 49.99,
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpj8WR-qQ_COmQNOZJAikYGn_XGqan9qrqE374Irl-z8heisbk5JXEJhkQ6xhgZq2OnPwfJlPZytWu4ExRLJ6w_RfC_UwsmoTBMdpjlnquBmNtVWwbtHlkI5vEkp-qa3heafDFhqXxhJmgRNM_N9e78ozKcIcRObybbhSBH5KnZVSqajJnFVMFXlD28Um6fz9QbDsfXHsP-OnBhalONZLVx3OTU39-V94voSKlQ7nK3AVgUzbDzyeudyrovxK3PJmlf-3RZ1Kbmv8',
        platform: 'lazada'
      },
      {
        _id: 'p4',
        name: 'Keychron K2 Wireless Mech Keyboard',
        price: 129.99,
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5CZ8dYxZHww-9IJDukcPOTTlcZkJDCZzOhpWSJWen8ij2ptRUs00390E8YJPojFu62KA80toHkSsKaFlK16Gb6j-KdAI9ckONE6ORN5QxfvGnmJujF6LlJ9bsW0X4zd0VcLGO30x7OODeYRpu60DUxw-MO1-NVjDXgHivskPqjkLmlsRQ-_N5JW0dHBuJoRlw-vPXdWNxJZ-4RbaaLu039_N0Vc0vBC17jz1DAme-CMdTOl05Q-8J8i9ZRP1kCxJevJwCb0rLaoE',
        platform: 'amazon'
      }
    ];

    return {
      props: {
        videos,
        featuredProducts
      }
    };
  } catch (error) {
    console.error('Error fetching data:', error);
    return {
      props: {
        videos: [],
        featuredProducts: []
      }
    };
  }
}
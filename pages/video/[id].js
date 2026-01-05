import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import VideoEmbed from '../../components/VideoEmbed';

export default function VideoDetail({ video, products }) {
  const router = useRouter();
  const { id } = router.query;
  const [expanded, setExpanded] = useState(false);

  if (router.isFallback) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white">
      <Head>
        <title>{video.title} - Video Details</title>
        <meta name="description" content={video.description} />
      </Head>

      <div className="sticky top-0 z-50 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md p-4 pb-2 justify-between border-b border-gray-200 dark:border-white/5 transition-colors duration-200">
        <button 
          className="text-slate-900 dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          onClick={() => router.back()}
        >
          <span className="material-symbols-outlined" style={{fontSize: '24px'}}>arrow_back_ios_new</span>
        </button>
        <h2 className="text-slate-900 dark:text-white text-base font-bold leading-tight tracking-tight flex-1 text-center truncate px-4">Video Details</h2>
        <button className="flex size-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-slate-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined" style={{fontSize: '24px'}}>ios_share</span>
        </button>
      </div>

      <main className="flex-1 flex flex-col pb-8">
        {/* Video Embed */}
        <div className="relative w-full">
          <VideoEmbed 
            url={video.videoUrl || video.embedUrl} 
            thumbnail={video.thumbnail} 
            title={video.title}
            aspectRatio="16/9"
          />
        </div>

        <div className="flex flex-col px-5 pt-5 pb-2">
          <h1 className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight mb-2">{video.title}</h1>
          <div className="flex items-center gap-2 text-slate-500 dark:text-[#9cb5ba] text-sm font-medium">
            <span>12.5k views</span>
            <span>•</span>
            <span>2 hours ago</span>
          </div>
        </div>

        <div className="px-5 pb-6">
          <details className="group/accordion" open>
            <summary className="flex cursor-pointer items-center gap-2 py-2 list-none select-none">
              <span className="text-slate-900 dark:text-white text-sm font-semibold hover:text-primary transition-colors">Description</span>
              <span 
                className="material-symbols-outlined text-slate-500 dark:text-[#9cb5ba] group-open/accordion:rotate-180 transition-transform duration-200" 
                style={{fontSize: '20px'}}
              >
                keyboard_arrow_down
              </span>
            </summary>
            <div className="pt-1 pb-2">
              <p className="text-slate-600 dark:text-[#9cb5ba] text-sm font-normal leading-relaxed">
                {video.description || 'In this video, I break down my entire morning routine step-by-step. From gentle cleansers to my favorite vitamin C serum, get ready to glow! ✨ <br/><br/> Don\'t forget to like and subscribe!'}
              </p>
              <div className="flex gap-2 mt-3">
                <span className="inline-flex items-center rounded-md bg-white/5 px-2 py-1 text-xs font-medium text-slate-500 dark:text-slate-400 ring-1 ring-inset ring-slate-500/10">#skincare</span>
                <span className="inline-flex items-center rounded-md bg-white/5 px-2 py-1 text-xs font-medium text-slate-500 dark:text-slate-400 ring-1 ring-inset ring-slate-500/10">#morningroutine</span>
              </div>
            </div>
          </details>
        </div>

        <div className="h-px bg-slate-200 dark:bg-white/10 mx-5 mb-6"></div>

        <div className="flex items-center justify-between px-5 mb-4">
          <h3 className="text-slate-900 dark:text-white text-lg font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-primary" style={{fontSize: '20px', fontVariationSettings: "'FILL' 1"}}>shopping_bag</span>
            Shop this Video
          </h3>
          <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-white/5 px-2 py-1 rounded">Ad • Commission</span>
        </div>

        <div className="flex flex-col gap-4 px-5">
          {products && products.length > 0 ? (
            products.map((item) => {
              // The product data is nested in productId
              const product = item.productId;
              return (
                <div key={product._id} className="group relative flex gap-4 p-3 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/5 hover:border-primary/30 transition-all shadow-sm">
                  <div className="relative shrink-0 w-24 h-24 rounded-lg bg-gray-100 dark:bg-white/5 overflow-hidden">
                    <div 
                      className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500" 
                      style={{ backgroundImage: `url('${product.imageUrl || product.thumbnail}')` }}
                    ></div>
                  </div>
                  <div className="flex flex-col justify-between flex-1 min-w-0 py-0.5">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center rounded-md bg-slate-100 dark:bg-white/10 px-2 py-1 text-[10px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                          {product.platform}
                        </span>
                        <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 text-sm">open_in_new</span>
                      </div>
                      <h4 className="text-slate-900 dark:text-white font-bold text-sm leading-snug line-clamp-2 mb-2">{product.name}</h4>
                      {product.price && (
                        <p className="text-primary font-bold text-sm">${product.price}</p>
                      )}
                    </div>
                    <div className="mt-auto">
                      <a 
                        href={product.affiliateLink || product.affiliateUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full relative bg-primary text-background-dark font-bold text-xs px-4 py-2.5 rounded-lg hover:bg-primary/90 hover:shadow-[0_0_12px_rgba(13,204,242,0.4)] transition-all active:scale-95 text-center block"
                      >
                        Buy Now
                      </a>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-8 text-slate-500 dark:text-slate-400">
              <p>No products found for this video.</p>
            </div>
          )}
          
          <button className="mt-2 w-full py-4 text-center text-sm font-semibold text-slate-500 dark:text-[#9cb5ba] hover:text-primary transition-colors">
            View 4 more products...
          </button>
        </div>
      </main>

      <button className="fixed bottom-6 right-6 size-12 bg-surface-dark dark:bg-white text-white dark:text-background-dark rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40 border border-white/10">
        <span className="material-symbols-outlined font-semibold">favorite</span>
      </button>
    </div>
  );
}

// Fetch data on the server side
export async function getServerSideProps({ params }) {
  try {
    // Fetch video details from backend API
    const videoRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/videos/${params.id}`);
    
    if (!videoRes.ok) {
      return {
        notFound: true
      };
    }
    
    const videoData = await videoRes.json();
    const video = videoData.data;
    
    // Extract products from video
    const products = video.products || [];

    return {
      props: {
        video,
        products
      }
    };
  } catch (error) {
    console.error('Error fetching video details:', error);
    return {
      notFound: true
    };
  }
}
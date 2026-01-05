import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';

export default function AdminVideos() {
  const router = useRouter();
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [expandedVideo, setExpandedVideo] = useState(null);

  // Check if user is authenticated
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
    }
  }, [router]);

  // Mock data for videos
  useEffect(() => {
    // In a real app, fetch from API
    const mockVideos = [
      {
        _id: '1',
        title: 'Summer Lookbook 2024',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfV1_BP9rS4RkKsSNuAjft04eG5TDgwxwWJhelcdRcMK0TDiQdfE8y-1BnwrwrVn4Bw-MbBBLGbqqFwQAtAhV_VCI20_nI8mPVlsz-oYQvY7BvfVBcfToVBxcHEs3MGQJoaiT6zPQByPpxf78q1dy31gUD0KUEXfkSiz4CtCmEXbbJVNIEb_ueB00pxRMV0CIyhzaiwCszC4IJTKSmabw_lUviAsODEClSiKiBqBlLfJF4kJiwkBx4id1IkiNiGTNSIqzQgeQptkE',
        platform: 'tiktok',
        status: 'active',
        productCount: 3,
        clicks: 1250,
        videoUrl: 'https://tiktok.com/@creator/video/123456789'
      },
      {
        _id: '2',
        title: 'Skincare Routine Night',
        thumbnail: 'https://via.placeholder.com/400x711',
        platform: 'youtube',
        status: 'draft',
        productCount: 0,
        clicks: 0,
        videoUrl: 'https://youtube.com/watch?v=def456'
      },
      {
        _id: '3',
        title: 'Tech Setup Tour',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7nZTIxDoqK9ZvYcYVNaWRaeBD3Tug3GeXrEbG96T1vriy8xZBK2m2RAc6cFTNg0tx0ejBfcXV25knG1Z5LCX9e6bNxM_-aIhGgytt3Ho85JvF3vW3JOGJCycQzAaWSzdSAbHz5Sj6LATmJHqRy_Yr0ubJYrc27k8vdzcNX-kGqtg24bfVLrHMMH7w3BFjZIMHuuHBpl6cFmpZXcb3aFOhhgPUMEm3K_dHZiesPa36bmD4Jn9SK6GMX4vSomiYABNNWWKSBRtDIhE',
        platform: 'youtube',
        status: 'active',
        productCount: 5,
        clicks: 2450,
        videoUrl: 'https://youtube.com/watch?v=ghi789'
      },
      {
        _id: '4',
        title: 'Morning Yoga Flow',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUcRmRnm9mD7Ae4RWi06pjw7V0OrYBeQH6Zbns5QavNqYmyLtQwO2Y6UqLnirgD_K0oH0UCiNz2zUkafDIhzRKNLi2fYTSqrOW0fR9G3eqRavP4L_5YdI0nl5XwgA9Kb2f1Eq532pGoplfmbA_YkEoByvXNIfYombtZ_HrK-dJSFKvCCv_E0l-UHfI6vw5eJxgWfHYQpbK6J0VohyaWTPxMYBQvFW2_uSrZ-fsbjJzRS9oe2N5AlrFmz1fJjgsriyrq9ZMwwMRRCY',
        platform: 'instagram',
        status: 'active',
        productCount: 2,
        clicks: 890,
        videoUrl: 'https://instagram.com/p/abc123'
      }
    ];
    
    setVideos(mockVideos);
    setLoading(false);
  }, []);

  // Filter videos based on search term and status
  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || video.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (videoId) => {
    if (confirm('Are you sure you want to delete this video?')) {
      setVideos(videos.filter(video => video._id !== videoId));
    }
  };

  const handleEdit = (videoId) => {
    router.push(`/admin/videos/edit/${videoId}`);
  };

  const handleSave = (videoId) => {
    // In a real app, make API call to save changes
    setExpandedVideo(null);
    alert('Changes saved successfully!');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400">Loading videos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialias">
      <Head>
        <title>Manage Videos - Admin Dashboard</title>
        <meta name="description" content="Manage videos in the admin dashboard" />
      </Head>

      {/* Top App Bar */}
      <header className="shrink-0 flex items-center justify-between px-4 py-3 bg-surface-light dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800 z-10">
        <button 
          className="flex items-center justify-center w-10 h-10 -ml-2 rounded-full active:bg-slate-100 dark:active:bg-slate-800 text-slate-500 dark:text-slate-400"
          onClick={() => router.push('/admin/dashboard')}
        >
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold leading-tight flex-1 text-center">Video Library</h1>
        <button 
          className="flex items-center justify-center w-10 h-10 -mr-2 rounded-full active:bg-slate-100 dark:active:bg-slate-800 text-slate-500 dark:text-slate-400"
          onClick={() => router.push('/admin/videos/add')}
        >
          <span className="material-symbols-outlined text-2xl">add</span>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 px-4 pt-4 space-y-4">
        {/* Stats / Filter Overview (Optional Context) */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-surface-light dark:bg-surface-dark p-3 rounded-lg border border-slate-200 dark:border-slate-700/50">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Total Videos</p>
            <p className="text-2xl font-bold mt-1">{videos.length}</p>
          </div>
          <div className="bg-surface-light dark:bg-surface-dark p-3 rounded-lg border border-slate-200 dark:border-slate-700/50">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Active</p>
            <p className="text-2xl font-bold mt-1 text-primary">{videos.filter(v => v.status === 'active').length}</p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-2 mb-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <span className="material-symbols-outlined text-slate-400">search</span>
            </div>
            <input 
              className="block w-full p-3 pl-10 text-sm rounded-lg bg-slate-100 dark:bg-surface-dark border-transparent focus:border-primary focus:ring-1 focus:ring-primary placeholder-slate-500 text-slate-900 dark:text-white transition-all shadow-sm" 
              placeholder="Search videos..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              type="text"
            />
          </div>
          <select
            className="px-3 py-3 text-sm rounded-lg bg-slate-100 dark:bg-surface-dark border-transparent focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 dark:text-white transition-all shadow-sm"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        {/* Video List */}
        {filteredVideos.map((video) => (
          <div key={video._id} className="group bg-surface-light dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <div 
              className={`flex items-center gap-3 p-3 cursor-pointer select-none active:bg-slate-50 dark:active:bg-slate-800/50 transition-colors ${
                expandedVideo === video._id ? 'border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20' : ''
              }`}
              onClick={() => setExpandedVideo(expandedVideo === video._id ? null : video._id)}
            >
              <div className="relative shrink-0 w-20 aspect-[9/16] rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-800">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                {/* Status Indicator */}
                <div className={`absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full ${
                  video.status === 'active' ? 'bg-green-500' : 
                  video.status === 'draft' ? 'bg-yellow-500' : 
                  'bg-gray-500'
                } border-2 border-white dark:border-slate-800`}></div>
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-center h-full py-1">
                <h3 className="text-base font-semibold leading-snug truncate">{video.title}</h3>
                <div className="flex items-center gap-2 mt-1 text-sm text-slate-500 dark:text-slate-400">
                  <span className={`flex items-center gap-1 ${
                    video.status === 'active' ? 'text-green-500' : 
                    video.status === 'draft' ? 'text-yellow-500' : 
                    'text-gray-500'
                  }`}>
                    <span className="material-symbols-outlined text-[16px]">
                      {video.status === 'active' ? 'check_circle' : 
                       video.status === 'draft' ? 'edit_note' : 
                       'archive'}
                    </span> 
                    {video.status.charAt(0).toUpperCase() + video.status.slice(1)}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                  <span>{video.productCount} Products</span>
                </div>
              </div>
              <button className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-slate-400 active:bg-slate-100 dark:active:bg-slate-700">
                <span className="material-symbols-outlined">expand_more</span>
              </button>
            </div>
            
            {/* Expanded Edit Panel (Hidden by default) */}
            {expandedVideo === video._id && (
              <div className="px-3 pb-4 pt-1 border-t border-slate-100 dark:border-slate-800">
                <div className="space-y-4 mt-3">
                  {/* URL Input */}
                  <div>
                    <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">Video Source</label>
                    <div className="flex rounded-lg shadow-sm bg-slate-50 dark:bg-[#111718] border border-slate-200 dark:border-slate-700 overflow-hidden">
                      <span className="flex items-center pl-3 text-slate-400 dark:text-slate-500">
                        <span className="material-symbols-outlined text-lg">link</span>
                      </span>
                      <input 
                        className="flex-1 block w-full min-w-0 border-none bg-transparent py-2.5 pl-2 text-sm focus:ring-0 text-slate-900 dark:text-white" 
                        placeholder="https://" 
                        type="text" 
                        defaultValue={video.videoUrl}
                      />
                    </div>
                  </div>
                  
                  {/* Linked Products */}
                  <div>
                    <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wide">Linked Products ({video.productCount})</label>
                    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                      {/* Add Button */}
                      <button className="shrink-0 w-16 h-16 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 flex flex-col items-center justify-center text-slate-400 gap-1 active:bg-slate-50 dark:active:bg-slate-800">
                        <span className="material-symbols-outlined text-xl">add</span>
                      </button>
                      
                      {/* Product 1 */}
                      <div className="relative shrink-0 w-16 h-16 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
                        <img 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_MEg6dnyzhgQ-2NwH6CZ0Mtk13glibdjJ50WHRO5npXeiwAWpF9xmGV4eSp1tbpmE3ScT4ZC2yQvZEzN005NkA4ZTp1Z3LEGgAYrC2TvsT3bsa0iW5wIx1wqWRhkas00CLS6YvP2k9hmLhtsIYsrxa6xmynmJaP_j9OWIBLIt31m1Oo4cl8DdWpZdW2t2lqzKM5cbYssUh_RBh6w-oOcNNhrzPKtO4vv1dES5B3tP8qif4wfpGwTGSRXXpHFgJlY0jsZDA0shFCc" 
                          alt="White t-shirt"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Product 2 */}
                      <div className="relative shrink-0 w-16 h-16 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
                        <img 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYymg_o37OQLmGvPXiqTcnM-W4gBH9p3RcqdPS_cBHfTNPDHSgZVdK-frN9JAIKi8taMtdjBt-5Em7aJk9N3uwsslw7K88_ixolncM5ZhfmYT3KoEzg6PTQeFs8D5oDJix8sU_Idyy5Byy3qYY55ZrfdhEffu6XLQ3xRaCflAAWW9jjZjNfbooSypFyJ_9ho2p670gujkonOgROC_fnzb3CpwRuxum1tvsvteyb7lkATM988T9PNvclWkU4SPscLNg7zwobb4dWiY" 
                          alt="Red sneakers"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Product 3 */}
                      <div className="relative shrink-0 w-16 h-16 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
                        <img 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpeB3CZQjoaAuvUuH8QyQ-BjJqbUs9dJRORrEuoykCGCYsnpXIi3aovDELD2H8sIlllXJfzh_oVgt1jBBbfFak9rLHKWuTc3g1B5HWc1fM4L7Qn9rzG0co7Mv7ZWnleoAsQnRZYdU9N37Jt9Xyub3Gku-brbGaqUz4CQZOCfgd2-dDsN0rd0xJqTRzZ31uCVoQLJJD8a2vUu4Wom0vjUzacOfMo6MokFwDzDukASWNlT5ENAgPBuspA7uCuxcjQ6eaECVWTCI6vCw" 
                          alt="Gold necklace"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Actions */}
                  <div className="flex gap-3 pt-2">
                    <button 
                      className="flex-1 py-2.5 bg-primary text-black font-semibold rounded-lg text-sm active:bg-opacity-90"
                      onClick={() => handleSave(video._id)}
                    >
                      Save
                    </button>
                    <button 
                      className="px-4 py-2.5 bg-red-500/10 text-red-500 font-medium rounded-lg text-sm active:bg-red-500/20"
                      onClick={() => handleDelete(video._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {filteredVideos.length === 0 && (
          <div className="text-center py-12">
            <div className="size-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-slate-400 text-2xl">videocam</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400">No videos found</p>
            <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">Try adjusting your search or filter</p>
          </div>
        )}
      </main>

      {/* Sticky Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light dark:via-background-dark to-transparent z-20">
        <button 
          className="w-full h-14 bg-primary text-background-dark font-bold text-lg rounded-xl shadow-xl shadow-primary/25 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          onClick={() => router.push('/admin/videos/add')}
        >
          <span className="material-symbols-outlined">add_circle</span>
          Add New Video
        </button>
      </div>
    </div>
  );
}
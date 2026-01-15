import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const StoryList = () => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();
  const storiesPerPage = 8;

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const response = await fetch('https://mxpertztestapi.onrender.com/api/sciencefiction');
        const data = await response.json();
        setStories(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching stories:', error);
        setLoading(false);
      }
    };
    fetchStories();
  }, []);

  const getFilteredStories = () => {
    if (activeTab === 'all') return stories;
    return stories.filter(story => 
      story.Status && story.Status.toLowerCase() === activeTab.toLowerCase()
    );
  };

  const filteredStories = getFilteredStories();
  const indexOfLastStory = currentPage * storiesPerPage;
  const indexOfFirstStory = indexOfLastStory - storiesPerPage;
  const currentStories = filteredStories.slice(indexOfFirstStory, indexOfLastStory);
  const totalPages = Math.ceil(filteredStories.length / storiesPerPage);

  const getStatusColor = (status) => {
    const s = status?.toLowerCase();
    if (s === 'completed') return 'text-green-500';
    if (s === 'in progress') return 'text-yellow-500';
    return 'text-blue-500'; 
  };

  if (loading) return (
    <div className="min-h-screen bg-[#0a061e] flex items-center justify-center text-white text-2xl animate-pulse">
      Loading Stories...
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a061e] text-white">

      <header className="px-8 py-6 flex justify-between items-center border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg"></div>
          <span className="text-2xl font-bold tracking-tighter">BrainyLingo</span>
        </div>
        <nav className="hidden md:flex gap-8 font-medium text-gray-400">
          <a href="/" className="hover:text-white transition">Home</a>
          <a href="#" className="hover:text-white transition">Leaderboard</a>
          <a href="#" className="hover:text-white transition">Daily Quiz</a>
          <a href="#" className="text-cyan-400">Genre</a>
        </nav>
        <button className="px-8 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full font-bold hover:scale-105 transition">Sign Out</button>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-5xl font-extrabold text-center mb-16">
          Science Fiction <span className="text-cyan-400">Stories</span>
        </h1>

      
        <div className="flex justify-center gap-4 mb-16 flex-wrap">
          {['all', 'new', 'in progress', 'completed'].map((tab) => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setCurrentPage(1); }}
              className={`px-8 py-3 rounded-full font-bold capitalize transition-all ${
                activeTab === tab ? 'bg-purple-500 text-white shadow-lg' : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              {tab === 'all' ? 'All Stories' : tab}
            </button>
          ))}
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {currentStories.map((story) => (
            <div
              key={story._id}
              onClick={() => navigate(`/story/${story._id}`)}
              className="group bg-gradient-to-b from-blue-900/20 to-purple-900/20 border border-white/10 rounded-[2rem] p-4 hover:border-cyan-500/50 transition-all cursor-pointer hover:-translate-y-2"
            >
              <div className="relative h-60 rounded-[1.5rem] overflow-hidden mb-5">
                <img
           
                  src={`https://ik.imagekit.io/dev24/${story.Image?.[0]}`}
                  alt={story.Title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x600?text=SciFi+Story'; }}
                />
              </div>
              <div className="px-2 pb-2 text-center">
                <h3 className="text-lg font-bold mb-4 line-clamp-1">{story.Title}</h3>
                <div className={`bg-white ${getStatusColor(story.Status)} py-2 rounded-xl text-sm font-black shadow-inner`}>
                  {story.Status || 'New'}
                </div>
              </div>
            </div>
          ))}
        </div>

       
        {totalPages > 1 && (
          <div className="mt-20 flex justify-center items-center gap-6">
            <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="text-cyan-400 font-bold disabled:opacity-30">Previous</button>
            <div className="flex gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button key={i} onClick={() => setCurrentPage(i + 1)} className={`w-10 h-10 rounded-lg font-bold ${currentPage === i + 1 ? 'bg-cyan-500' : 'bg-white/5'}`}>
                  {i + 1}
                </button>
              ))}
            </div>
            <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="text-cyan-400 font-bold disabled:opacity-30">Next</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoryList;
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Brain, Compass } from 'lucide-react';

const StoryDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('word-explorer');

  useEffect(() => {
    const fetchStory = async () => {
      try {
        const response = await fetch(`https://mxpertztestapi.onrender.com/api/sciencefiction/${id}`);
        const data = await response.json();
        setStory(data);
        setLoading(false);
      } catch (error) {
        console.error('Error:', error);
        setLoading(false);
      }
    };
    fetchStory();
  }, [id]);

  if (loading || !story) return <div className="min-h-screen bg-[#0a061e] flex items-center justify-center text-white">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#0a061e] text-white">
      <header className="px-8 py-4 flex justify-between border-b border-white/10">
         <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-cyan-400 rounded-lg"></div>
          <span className="text-xl font-bold">BrainyLingo</span>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-cyan-400 mb-8 font-bold"><ArrowLeft size={20} /> Back</button>
        
        <h1 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            {story.Title}
        </h1>

  
        <div className="flex justify-center gap-4 mb-12">
          <button onClick={() => setActiveTab('word-explorer')} className={`px-8 py-4 rounded-full font-bold border-2 transition ${activeTab === 'word-explorer' ? 'bg-cyan-500 border-transparent shadow-lg' : 'bg-white/5 border-white/10'}`}>Word Explorer</button>
          <button onClick={() => setActiveTab('story-adventure')} className={`px-8 py-4 rounded-full font-bold border-2 transition ${activeTab === 'story-adventure' ? 'bg-purple-500 border-transparent shadow-lg' : 'bg-white/5 border-white/10'}`}>Story Adventure</button>
          <button onClick={() => setActiveTab('brain-quest')} className={`px-8 py-4 rounded-full font-bold border-2 transition ${activeTab === 'brain-quest' ? 'bg-pink-500 border-transparent shadow-lg' : 'bg-white/5 border-white/10'}`}>Brain Quest</button>
        </div>

        <div className="bg-white/5 rounded-[2.5rem] p-10 border border-white/10">
          {activeTab === 'word-explorer' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {story.Wordexplore?.map((word, idx) => (
                <div key={idx} className="bg-blue-900/40 p-6 rounded-3xl border border-cyan-500/30">
                  <img src={`https://ik.imagekit.io/dev24/${word.Storyimage?.[0]}`} className="w-full h-40 object-cover rounded-2xl mb-4" />
                  <h3 className="text-xl font-bold text-cyan-400">{word.Storytitle}</h3>
                  <p className="text-sm text-gray-300">({word.Noun})</p>
                  <p className="mt-2 text-gray-200">{word.Storyttext}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'story-adventure' && (
            <div className="space-y-8 max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold text-center">{story.Storyadvenure?.Storytitle}</h2>
                {story.Storyadvenure?.content?.map((c, i) => (
                    <div key={i} className="space-y-4">
                        <img src={`https://ik.imagekit.io/dev24/${c.Storyimage?.[0]}`} className="w-full rounded-3xl" />
                        {c.Paragraph?.map((p, pi) => <p key={pi} className="text-lg leading-relaxed">{p}</p>)}
                    </div>
                ))}
            </div>
          )}

          {activeTab === 'brain-quest' && (
            <div className="space-y-6 max-w-2xl mx-auto">
              {story.Brainquest?.map((q, i) => (
                <div key={i} className="p-6 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-xl font-bold mb-4">{q.Question}</p>
                  <div className="grid grid-cols-1 gap-3">
                    {q.Option?.map((opt, oi) => <div key={oi} className="p-3 bg-white/5 rounded-lg border border-white/20">{opt}</div>)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoryDetail;
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCity } from '@/hooks/useCity';
import { useAnonymousId } from '@/hooks/useAnonymousId';
import { api } from '@/lib/api';
import { Post } from '@/types';
import PostCard from '@/components/PostCard';
import GlowButton from '@/components/GlowButton';
import { toast } from 'sonner';
import AppLayout from '@/components/layout/AppLayout';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const HomeFeed: React.FC = () => {
  const navigate = useNavigate();
  const { city } = useCity();
  const anonymousId = useAnonymousId();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'new' | 'trending' | 'hot'>('new');

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api<Post[]>(`/posts?city=${city}&sort=${activeTab}`, {
        anonymousId: anonymousId || undefined,
      });
      setPosts(data);
    } catch (error) {
      toast.error("Could not fetch posts.");
    } finally {
      setLoading(false);
    }
  }, [city, activeTab, anonymousId]);

  useEffect(() => {
    if (!city || !anonymousId) {
      navigate('/');
      return;
    }
    fetchPosts();
  }, [city, anonymousId, navigate, fetchPosts]);

  const handleVote = async (postId: string, type: 'upvote' | 'downvote') => {
    try {
      const updatedPost = await api<Post>(`/posts/${postId}/vote`, {
        method: 'POST',
        body: { type, anonymousId },
        anonymousId: anonymousId || undefined,
      });
      setPosts(prev => prev.map(p => p._id === postId ? updatedPost : p));
    } catch (error) {
      toast.error("Voting failed.");
    }
  };

  return (
    <AppLayout>
      <div className="flex flex-col px-4 pt-4 space-y-4">
        {/* Sorting Tabs */}
        <div className="flex bg-secondary/50 p-1 rounded-2xl gap-1">
          {['new', 'trending', 'hot'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as 'new' | 'trending' | 'hot')}
              className={cn(
                "flex-1 py-2 text-sm font-bold rounded-xl transition-all capitalize",
                activeTab === tab 
                  ? "bg-background text-primary shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Post List */}
        <div className="space-y-4 pb-10">
          {loading ? (
            [...Array(3)].map((_, i) => (
              <div key={i} className="h-40 bg-secondary/50 rounded-3xl animate-pulse" />
            ))
          ) : posts.length === 0 ? (
            <div className="text-center py-20 opacity-50">
              <span className="text-4xl block mb-2">🏜️</span>
              <p className="font-semibold">It's quiet here...</p>
              <p className="text-sm">Be the first to break the silence!</p>
            </div>
          ) : (
            posts.map((post, idx) => (
              <motion.div
                key={post._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <PostCard 
                  post={post} 
                  onVote={handleVote} 
                  onReport={() => fetchPosts()} 
                />
              </motion.div>
            ))
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default HomeFeed;
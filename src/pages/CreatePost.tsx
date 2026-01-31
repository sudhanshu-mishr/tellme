import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnonymousId } from '@/hooks/useAnonymousId';
import { useCity } from '@/hooks/useCity';
import { api } from '@/lib/api';
import GlowButton from '@/components/GlowButton';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import AppLayout from '@/components/layout/AppLayout';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = ['💔 Relationships', '🎓 College', '💼 Work', '🤫 Secrets', '😂 Funny'];
const MAX_CHARS = 300;

const CreatePost: React.FC = () => {
  const navigate = useNavigate();
  const anonymousId = useAnonymousId();
  const { city } = useCity();
  const [content, setContent] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePost = async () => {
    if (!anonymousId || !city) {
      toast.error("Missing user ID or city. Please go back to onboarding.");
      navigate('/');
      return;
    }
    if (!content.trim()) {
      toast.error("Your confession can't be empty!");
      return;
    }
    if (!selectedCategory) {
      toast.error("Please select a category.");
      return;
    }

    setLoading(true);
    try {
      await api('/posts', {
        method: 'POST',
        body: {
          anonymousId,
          city,
          content,
          category: selectedCategory,
        },
        anonymousId: anonymousId,
      });
      toast.success("Your secret is out!");
      navigate('/home');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to post your secret.";
      toast.error(errorMessage);
      console.error("Error creating post:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="flex flex-col flex-grow w-full bg-card rounded-none sm:rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <GlowButton variant="secondary" onClick={() => navigate('/home')} className="px-3 py-2 text-sm rounded-lg">
            <ArrowLeft size={20} className="text-foreground" />
          </GlowButton>
          <h2 className="text-2xl font-bold text-foreground">Share a Secret</h2>
          <div className="w-10"></div> {/* Spacer */}
        </div>

        <div className="flex-grow mb-6">
          <Textarea
            placeholder="Say what you never said..."
            value={content}
            onChange={(e) => setContent(e.target.value.slice(0, MAX_CHARS))}
            className="w-full h-full p-4 rounded-xl bg-background border border-border text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-lg resize-none shadow-sm"
          />
          <p className="text-right text-sm text-muted-foreground mt-2">
            {content.length}/{MAX_CHARS} characters
          </p>
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-semibold text-foreground mb-3">Category</h3>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <GlowButton
                key={category}
                variant={selectedCategory === category ? 'primary' : 'secondary'}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "px-4 py-2 text-sm rounded-xl",
                  selectedCategory === category ? "shadow-md" : "shadow-sm"
                )}
              >
                {category}
              </GlowButton>
            ))}
          </div>
        </div>

        <GlowButton
          onClick={handlePost}
          disabled={loading}
          className="w-full py-4 text-xl rounded-xl animate-pulse-glow"
        >
          {loading ? 'Posting...' : 'Post Anonymously'}
        </GlowButton>
      </div>
    </AppLayout>
  );
};

export default CreatePost;
import { Router } from 'express';
import mongoose from 'mongoose';
import Post, { IPost } from '../models/Post';
import { moderatePost, handleReport } from '../middleware/moderation';

const router = Router();

// Create a new post
router.post('/', moderatePost, async (req, res) => {
  const { anonymousId, city, content, category } = req.body;
  try {
    const newPost = new Post({ anonymousId, city, content, category });
    await newPost.save();
    res.status(201).json(newPost);
  } catch (error) {
    console.error("Error creating post:", error);
    res.status(500).json({ message: "Error creating post." });
  }
});

// Get posts by city with sorting
router.get('/', async (req, res) => {
  const { city, sort } = req.query;
  if (!city) {
    return res.status(400).json({ message: "City parameter is required." });
  }

  let query: mongoose.FilterQuery<IPost> = { city: city as string, isHidden: false };
  let sortOption: { [key: string]: mongoose.SortOrder } = { createdAt: -1 }; // Default to 'New'

  if (sort === 'trending') {
    // Trending: highest score in the last 24h
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    query = { ...query, createdAt: { $gte: twentyFourHoursAgo } };
    sortOption = { score: -1, createdAt: -1 };
  } else if (sort === 'hot') {
    // Hot: fast-rising engagement (simple approximation: high score, recent)
    sortOption = { score: -1, createdAt: -1 }; // Similar to trending but not time-bound
  } else if (sort === 'new') {
    sortOption = { createdAt: -1 };
  }

  try {
    const posts = await Post.find(query).sort(sortOption);
    res.json(posts);
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({ message: "Error fetching posts." });
  }
});

// Upvote or Downvote a post
router.post('/:id/vote', async (req, res) => {
  const { id } = req.params;
  const { type, anonymousId } = req.body; // type: 'upvote' or 'downvote'

  try {
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: "Post not found." });
    }

    if (post.votedBy.includes(anonymousId)) {
      return res.status(400).json({ message: "You have already voted on this post." });
    }

    if (type === 'upvote') {
      post.upvotes += 1;
    } else if (type === 'downvote') {
      post.downvotes += 1;
    } else {
      return res.status(400).json({ message: "Invalid vote type." });
    }

    post.votedBy.push(anonymousId);
    await post.save(); // Score is updated by pre-save hook
    res.json(post);
  } catch (error) {
    console.error("Error voting on post:", error);
    res.status(500).json({ message: "Error voting on post." });
  }
});

// Report a post
router.post('/:id/report', handleReport, async (req, res) => {
  // handleReport middleware already updated the post, just send success
  res.status(200).json({ message: "Post reported successfully." });
});

export default router;
"use client";

import { useState, useEffect } from "react";

import Navbar from "../../components/common/navbar";

import CommunityHeader from "../../components/community/CommunityHeader";
import CommunityTabs from "../../components/community/CommunityTabs";
import CommunityComposer from "../../components/community/CommunityComposer";
import CommunityPostCard from "../../components/community/CommunityPostCard";
import CommunitySidebar from "../../components/community/CommunitySidebar";
import FeedbackSection from "../../components/community/FeedbackSection";

import { auth, database } from "@/lib/firebase";

import {
  ref,
  get,
  push,
  set,
  onValue,
  runTransaction,
} from "firebase/database";

import "./page.css";

export default function CommunityPage() {
  const [posts, setPosts] = useState([]);
  const [activeTab, setActiveTab] = useState("All Posts");
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const postsRef = ref(database, "communityPosts");
    const reviewsRef = ref(database, "communityReviews");

    const unsubscribePosts = onValue(postsRef, (snapshot) => {
      const loadedPosts = [];

      snapshot.forEach((child) => {
        loadedPosts.push({
          ...child.val(),
          id: child.key,
        });
      });

      loadedPosts.sort(
        (a, b) => (b.createdAt || 0) - (a.createdAt || 0)
      );

      setPosts(loadedPosts);
    });

    const unsubscribeReviews = onValue(reviewsRef, (snapshot) => {
      const loadedReviews = [];

      snapshot.forEach((child) => {
        loadedReviews.push({
          ...child.val(),
          id: child.key,
        });
      });

      loadedReviews.sort(
        (a, b) => (b.createdAt || 0) - (a.createdAt || 0)
      );

      setReviews(loadedReviews);
    });

    return () => {
      unsubscribePosts();
      unsubscribeReviews();
    };
  }, []);

  async function addPost(newPost) {
    try {
      const user = auth.currentUser;

      if (!user) {
        alert("Please login to create a post.");
        return;
      }

      const userRef = ref(database, `users/${user.uid}`);
      const snapshot = await get(userRef);
      const userData = snapshot.val() || {};

      const postsRef = ref(database, "communityPosts");
      const newPostRef = push(postsRef);

      await set(newPostRef, {
        ...newPost,
        author: userData.name || user.displayName || "AcreAura Member",
        uid: user.uid,
        time: "Just now",
        likes: 0,
        createdAt: Date.now(),
      });

    } catch (error) {
      console.error("Post creation error:", error);
      alert(error.message || "Unable to publish post.");
    }
  }

  async function likePost(postId) {
    try {
      const likesRef = ref(
        database,
        `communityPosts/${postId}/likes`
      );

      await runTransaction(likesRef, (currentLikes) => {
        return (currentLikes || 0) + 1;
      });

    } catch (error) {
      console.error("Like error:", error);
      alert("Unable to like this post. Please try again.");
    }
  }

  async function addReview(newReview) {
    try {
      const user = auth.currentUser;

      if (!user) {
        alert("Please login to submit feedback.");
        return;
      }

      const reviewsRef = ref(database, "communityReviews");
      const newReviewRef = push(reviewsRef);

      await set(newReviewRef, {
        ...newReview,
        uid: user.uid,
        createdAt: Date.now(),
      });

    } catch (error) {
      console.error("Feedback submission error:", error);
      alert(error.message || "Unable to submit feedback.");
    }
  }

  const filteredPosts =
    activeTab === "All Posts"
      ? posts
      : posts.filter((post) => post.category === activeTab);

  return (
    <>
      <main className="community-page">

        <CommunityHeader />

        <div className="community-layout">

          <section className="community-main">

            <CommunityComposer onAddPost={addPost} />

            <CommunityTabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />

            <div className="community-feed">

              <div className="feed-heading">
                <h2>Community Feed</h2>
                <span>{filteredPosts.length} Posts</span>
              </div>

              {filteredPosts.length === 0 ? (
                <div className="empty-community">
                  <h3>No Posts Yet</h3>
                  <p>
                    Be the first to share something
                    in this category.
                  </p>
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <CommunityPostCard
                    key={post.id}
                    post={post}
                    onLike={likePost}
                  />
                ))
              )}

            </div>

          </section>

          <CommunitySidebar />

        </div>

        <FeedbackSection
          reviews={reviews}
          onAddReview={addReview}
        />

      </main>

      <Navbar />
    </>
  );
}
"use client";

export default function CommunityPostCard({ post, onLike }) {
  const author = post.author || "AcreAura Member";
  const role = post.role || "Community Member";
  const time = post.time || "Recently";
  const likes = post.likes || 0;

  return (
    <article className="community-post">
      <div className="post-top">
        <div className="post-avatar">
          {author.charAt(0).toUpperCase()}
        </div>

        <div className="post-author">
          <h3>{author}</h3>
          <p>{role} · {time}</p>
        </div>

        <span className="post-category">
          {post.category || "General"}
        </span>
      </div>

      <div className="post-content">
        <h2>{post.title || "Untitled Post"}</h2>
        <p>{post.content || ""}</p>
      </div>

      <div className="post-actions">
        <button
          type="button"
          onClick={() => onLike(post.id)}
        >
          ❤️ Like ({likes})
        </button>

        <span>Community Discussion</span>
      </div>
    </article>
  );
}
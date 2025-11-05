import { useEffect, useState, useMemo, useCallback, memo } from "react";

const PostsList = memo(function PostsList({ posts, onSelect }) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {posts.map((post) => (
        <li
          key={post.id}
          onClick={() => onSelect(post)}
          style={{
            padding: "8px 12px",
            marginBottom: "6px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          <p style={{ fontWeight: 700 }}>{post.title}</p>
        </li>
      ))}
    </ul>
  );
});

export default function Memo() {
  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!res.ok) throw new Error("Failed to fetch posts");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  const filteredPosts = useMemo(() => {
    return posts.filter((p) =>
      p.title.toLowerCase().includes(filter.toLowerCase())
    );
  }, [posts, filter]);

  const handleSelect = useCallback((post) => {
    alert(`Choosen post #${post.id}\n${post.title}`);
  }, []);

  if (loading) return <p>loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Posts</h2>

      <input
        type="text"
        placeholder="Search by name..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{
          marginBottom: 12,
          padding: "8px",
          width: "100%",
          maxWidth: "300px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <PostsList posts={filteredPosts.slice(0, 20)} onSelect={handleSelect} />
    </div>
  );
}

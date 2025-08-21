import { createContext, useContext, useEffect, useState } from "react";

const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [allPosts, setAllPosts] = useState([]);
  const [visiblePosts, setVisiblePosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const perPage = 6;

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!res.ok) throw new Error("Failed to fetch posts");

        const data = await res.json();

        // Assign working images from picsum
        const postsWithImages = data.map((post, i) => ({
          ...post,
          image: `https://picsum.photos/seed/${i}/300/200`,
        }));

        setTimeout(() => {
          setAllPosts(postsWithImages);
          setLoading(false);
        }, 5000); 
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  useEffect(() => {
    const start = (page - 1) * perPage;
    setVisiblePosts(allPosts.slice(start, start + perPage));
  }, [page, allPosts]);

  const removePost = (id) => {
    let updated = visiblePosts.filter((p) => p.id !== id);

    const start = (page - 1) * perPage;
    const nextIndex = start + visiblePosts.length;
    if (allPosts[nextIndex]) {
      updated.push(allPosts[nextIndex]);
    }
    setVisiblePosts(updated);
  };

  const totalPages = Math.ceil(allPosts.length / perPage);

  return (
    <PostContext.Provider
      value={{
        visiblePosts,
        page,
        setPage,
        loading,
        error,
        removePost,
        totalPages,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

export const usePosts = () => useContext(PostContext);

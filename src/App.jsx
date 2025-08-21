import { usePosts } from "./context/PostContext";
import Card from "./components/Card";
import Pagination from "./components/Pagination";

const App = () => {
  const { visiblePosts, loading, error } = usePosts();

  if (loading) return <div className="text-center mt-10 text-lg">Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="flex flex-col items-center">
      <div className="grid grid-cols-3 gap-6 mt-6">
        {visiblePosts.map((post) => (
          <Card key={post.id} post={post} />
        ))}
      </div>
      <Pagination />
    </div>
  );
};

export default App;

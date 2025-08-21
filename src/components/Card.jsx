import { usePosts } from "../context/PostContext";

const Card = ({ post }) => {
  const { removePost } = usePosts();

  return (
    <div className="bg-white shadow rounded-lg p-4 relative w-72">
      <button
        onClick={() => removePost(post.id)}
        className="absolute top-2 right-2 text-red-500 font-bold"
      >
        ❌
      </button>

      <h2 className="font-bold text-md truncate">{post.title}</h2>
      <p className="text-gray-600 text-sm mt-2 line-clamp-2">{post.body}</p>
      <p className="text-xs text-gray-400 mt-2">Mon, 21 Dec 2020 14:57 GMT</p>

      <img
        src={post.image}
        alt="post thumbnail"
        className="w-full h-32 object-cover mt-3 rounded"
      />
    </div>
  );
};

export default Card;

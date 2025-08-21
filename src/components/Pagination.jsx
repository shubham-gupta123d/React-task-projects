import { usePosts } from "../context/PostContext";

const Pagination = () => {
  const { page, setPage, totalPages } = usePosts();

  return (
    <div className="flex gap-2 justify-center mt-6 flex-wrap items-center">
     
      <button
        onClick={() => setPage((p) => Math.max(p - 1, 1))}
        disabled={page === 1}
        className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50"
      >
        « Prev
      </button>

     
      {[1, 2, 3].map((num) =>
        num <= totalPages ? (
          <button
            key={num}
            onClick={() => setPage(num)}
            className={`px-3 py-1 rounded-full ${
              page === num ? "bg-gray-800 text-white" : "bg-gray-200"
            }`}
          >
            {num}
          </button>
        ) : null
      )}


      <button
        onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
        disabled={page === totalPages}
        className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50"
      >
        Next »
      </button>
    </div>
  );
};

export default Pagination;

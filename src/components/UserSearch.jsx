import { useState, useEffect, use } from "react";

const UserSearch = () => {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [id, setId] = useState("");

  useEffect(() => {
    let isIgnore = false;

    const fetchData = async () => {
      if (id === "") {
        setUser(null);
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`,
        );

        if (response.ok) {
          const data = await response.json();
          if (!isIgnore) {
            setUser(data);
          }
        } else if (!isIgnore) {
          setUser(null);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    return () => {
      isIgnore = true;
    };
  }, [id]);

  return (
    <div className="mb-5 max-w-md mx-auto space-y-6">
      <form onSubmit={(e) => e.preventDefault()} className="relative">
        <input
          type="text"
          placeholder="Enter User ID (1-10)..."
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="w-full p-4 pr-12 text-lg font-medium border-2 border-gray-100 rounded-2xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 px-5 outline-none transition-all shadow-sm placeholder:text-gray-300"
        />
      </form>

      <div className="min-h-[160px] flex items-center justify-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 p-6">
        {loading && (
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-indigo-500 font-bold animate-pulse text-sm uppercase tracking-widest">
              Searching...
            </p>
          </div>
        )}

        {!loading && user && (
          <div className="w-full animate-in fade-in slide-in-from-bottom-2 duration-300">
            <h2 className="text-2xl font-black text-gray-800 tracking-tight leading-none mb-1">
              {user.name}
            </h2>
            <p className="text-indigo-500 font-medium mb-3">{user.email}</p>
            <div className="inline-block px-3 py-1 bg-white border border-gray-200 rounded-full shadow-sm text-xs font-bold text-gray-400 uppercase">
              ID: {user.id}
            </div>
          </div>
        )}

        {!loading && !user && id && (
          <div className="text-center">
            <h2 className="text-gray-400 font-bold text-xl uppercase tracking-tighter">
              User not found
            </h2>
            <p className="text-gray-300 text-sm">Try ID between 1 and 10</p>
          </div>
        )}

        {!loading && !id && (
          <p className="text-gray-300 italic font-medium">
            Please enter an ID to start
          </p>
        )}
      </div>
    </div>
  );
};

export default UserSearch;

"use client";
import { useEffect, useState } from "react";
import Container from "@/components/layouts/Container";
import SearchCard from "@/components/search/SearchCard";
import { User } from "@/types/user";
import { Search, UserSearch } from "lucide-react";
import axios from "axios";
import LoadingSpinner from "@/components/loading/LoadingSpinner";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async (searchQuery = "") => {
    try {
      setLoading(true);
      const res = await axios.get("/api/users/search", {
        params: { q: searchQuery },
      });
      setUsers(res.data);
    } catch (error) {
      console.error("SEARCH_ERROR", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchUsers(query);
    }, 400); // debounce
    return () => clearTimeout(delay);
  }, [query]);

  return (
    <Container title="Search">
      {/* Search bar */}
      <div className="flex items-center gap-3 py-3 px-4 border-4 border-black bg-white shadow-[6px_6px_0px_0px_black]">
        <Search size={18} className="text-black" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="text"
          placeholder="Search"
          className="w-full bg-transparent text-sm text-black font-bold placeholder:text-black/60 focus:outline-none"
        />
      </div>

      {/* Section title */}
      <h2 className="font-bold text-black my-4 uppercase tracking-wide">
        {query ? "Search Results" : "Follow Suggestions"}
      </h2>

      {/* Loading state */}
      {loading && (
        <div className="flex justify-center items-center py-10 border-4 border-black bg-white shadow-[6px_6px_0px_0px_black]">
          <LoadingSpinner />
          <p className="ml-3 text-black font-bold">Loading...</p>
        </div>
      )}

      {/* Empty state */}
      {!loading && users.length === 0 && (
        <div className="flex flex-col items-center justify-center py-14 space-y-4 border-4 border-black bg-white shadow-[6px_6px_0px_0px_black]">
          <UserSearch size={36} className="mb-3 text-black" />
          <p className="text-sm font-bold text-black">No users found</p>
        </div>
      )}

      {/* Results */}
      {!loading && users.length > 0 && (
        <div className="space-y-3">
          {users.map((user) => (
            <SearchCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </Container>
  );
}

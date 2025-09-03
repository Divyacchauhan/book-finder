import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import "./App.css"



function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch books
  const fetchBooks = async () => {
    if (!query) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );
      const data = await res.json();
      if (data.docs.length === 0) {
        setError("No results found.");
        setBooks([]);
      } else {
        setBooks(data.docs);
      }
    } catch (err) {
      setError("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main min-h-screen bg-gray-100 flex flex-col justify-center items-center">
      
      <h1 className=" book text-3xl font-bold  mb-6">📚 Serch Your Favrate Book</h1>
       
      <SearchBar query={query} setQuery={setQuery} onSearch={fetchBooks} />
      

      {loading && <p className="text-center mt-4">Loading...</p>}
      {error && <p className="text-center mt-4 text-red-500">{error}</p>}

      <BookList books={books} />
    </div>
  );
}

export default App;

export default function BookCard({ book }) {
  const coverId = book.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/150";

  return (
    <div className="bg-white rounded-xl shadow-md p-4 w-60">
      <img
        src={coverUrl}
        alt={book.title}
        className="w-full h-72 object-cover rounded-lg mb-3"
      />
      <h2 className="text-lg font-semibold">{book.title}</h2>
      <p className="text-gray-600 text-sm">
        {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
      </p>
      <p className="text-xs text-gray-500 mt-1">
        First published: {book.first_publish_year || "N/A"}
      </p>
    </div>
  );
}

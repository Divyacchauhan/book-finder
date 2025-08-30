import BookCard from "./BookCard";

export default function BookList({ books }) {
  if (books.length === 0) return null;

  return (
    <div className="flex flex-wrap justify-center gap-6 mt-6">
      {books.map((book, index) => (
        <BookCard key={index} book={book} />
      ))}
    </div>
  );
}

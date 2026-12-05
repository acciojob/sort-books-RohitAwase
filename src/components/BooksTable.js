import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setBooks,
  setSortBy,
  setSortOrder,
  setLoading,
  setError,
} from "./booksSlice";

const BooksTable = () => {
  const { books, loading, error, sortBy, sortOrder } = useSelector(
    (state) => state.books,
  );

  const dispatch = useDispatch();

  useEffect(() => {
    // Fetch books data from an API or any other source
    const fetchBooks = async () => {
      dispatch(setLoading(true));
      try {
        const response = await fetch(
          "https://api.nytimes.com/svc/books/v3/lists/current/hardcover-fiction.json?api-key=YOUR_API_KEY",
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const booksData = await response.json();
        dispatch(setBooks(booksData.results.books));
        dispatch(setLoading(false));
      } catch (error) {
        console.error("Error fetching books:", error);
        dispatch(setError("Failed to fetch books"));
        dispatch(setLoading(false));
      }
    };

    fetchBooks();
  }, [dispatch]);

  const SortedBooks = (books, sortBy, sortOrder) => {
    return [...books].sort((a, b) => {
      const first = String(a[sortBy] || "");
      const second = String(b[sortBy] || "");

      const comparison = first.localeCompare(second, undefined, {
        sensitivity: "base",
        numeric: true,
      });

      return sortOrder === "asc" ? comparison : -comparison;
    });
  };

  const handleSortByChange = (event) => {
    dispatch(setSortBy(event.target.value));
  };

  const handleSortOrderChange = (event) => {
    dispatch(setSortOrder(event.target.value));
  };

  return (
    <div>
      <h2>Books</h2>
      <div className="sorting-controls">
        <select
          value={sortBy}
          onChange={handleSortByChange}
          aria-label="Sort by"
        >
          <option value="title">Title</option>
          <option value="author">Author</option>
          <option value="publisher">Publisher</option>
        </select>
        <select
          value={sortOrder}
          onChange={handleSortOrderChange}
          aria-label="Sort order"
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Publisher</th>
              <th>ISBN</th>
            </tr>
          </thead>
          <tbody>
            {SortedBooks(books, sortBy, sortOrder).map((book, i) => (
              <tr key={book.primary_isbn13 || i}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.publisher}</td>
                <td>{book.isbn10}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default BooksTable;

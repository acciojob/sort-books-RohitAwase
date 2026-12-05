import {createSlice} from "@reduxjs/toolkit";

const initialState = {
  books: [],
  loading: false,
  error: null,
  sortBy: "title",
  sortOrder: "asc",
};

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    setBooks: (state, action) => {
      state.books = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});


export const { setBooks, setSortBy, setSortOrder, setLoading, setError } =
  booksSlice.actions;
export default booksSlice.reducer;

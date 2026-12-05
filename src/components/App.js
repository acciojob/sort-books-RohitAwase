import React from "react";
import Provider from "react-redux"
import './../styles/App.css';
import BooksTable from "./BooksTable";
import store from "../redux/store";

const App = () => {
  return (
    <Provider store={store}>
        <BooksTable />
    </Provider>
  )
}

export default App

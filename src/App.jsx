import "./App.css";
import Home from "./components/Home";
import Header from "./components/Header";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Watchlist from "./components/Watchlist";
import { WatchListProvider } from "./context/WatchListContext";
import { useContext } from "react";

function App() {
  return (
    <>
      <WatchListProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/watchlist" element={<Watchlist />}></Route>
          </Routes>
        </BrowserRouter>
      </WatchListProvider>
    </>
  );
}

export default App;

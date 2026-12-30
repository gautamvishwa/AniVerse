import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Anime from "./pages/Anime";
import Movies from "./pages/Movies";
import SearchResults from "./pages/SearchResults";
import MovieDetails from "./pages/MovieDetails";
import Watchlist from "./pages/Watchlist";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>

        <Route path="/" element={<Home />} />

        <Route path="/anime" element={<Anime />} />

        <Route path="/movies" element={<Movies />} />

        <Route path="/search" element={<SearchResults />} />

        <Route
          path="/details/:type/:id"
          element={<MovieDetails />}
        />

        <Route path="/watchlist" element={<Watchlist />} />

        <Route path="*" element={<NotFound />} />

      </Route>
    </Routes>
  );
}

export default App;
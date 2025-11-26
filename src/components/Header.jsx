import React, { useRef } from "react";
import { Navbar, NavbarBrand, TextInput } from "flowbite-react";
import { api, api_key } from "../api";
import { useDispatch } from "react-redux";
import { fetchMovies } from "../redux/action/movies";

const Header = () => {
  const movieName = useRef("");
  const dispatch = useDispatch();
  const searchMovie = async () => {
    // console.log(movieName.current.value);
    if (movieName.current.value !== "") {
      const res = await api.get(
        `/search/movie?query=${movieName.current.value}&api_key=${api_key}`
      );
      // console.log(res.data.results);
      dispatch(fetchMovies(res.data.results));
    } else {
      const res = await api.get(`/movie/now_playing?api_key=${api_key}`);
      dispatch(fetchMovies(res.data.results));
    }
  };
  return (
    <Navbar fluid rounded>
      <NavbarBrand href="https://flowbite-react.com">
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
          Movie Channel
        </span>
      </NavbarBrand>
      <div className="flex md:order-2">
        <form className=" flex items-center justify-center">
          <TextInput placeholder="Search..." ref={movieName} />
          <button
            type="button"
            className=" bg-gray-900 text-white p-2 rounded-lg ms-1"
            onClick={() => searchMovie()}
          >
            {" "}
            Search
          </button>
        </form>
      </div>
    </Navbar>
  );
};

export default Header;

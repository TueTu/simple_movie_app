import React, { useEffect } from "react";
import { Card } from "flowbite-react";
import { Link, useParams } from "react-router";
import {api, api_key} from "../api/index"
import { useDispatch, useSelector } from "react-redux";
import {removeSelectedMovie, selectedMovie} from "../redux/action/movies/index"
const Detail = () => {
  const {movieId} = useParams();
  const dispatch = useDispatch();
  const movieDetail = async()=>{
    const res= await api.get(`/movie/${movieId}?api_key=${api_key}`);
    dispatch(selectedMovie(res.data));
  }
  useEffect(()=>{
    if(movieId){
      movieDetail();
    }

    return ()=>dispatch(removeSelectedMovie({}));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[] )
  let movie = useSelector((state)=>state.movies.movie);
  
  
  
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Link to="/" >
      <div className="mb-6">
        <span className="text-lg font-semibold text-indigo-600 ">← Back</span>
      </div>
      </Link>

      {
        JSON.stringify(movie) === '{}' ? ("Loading..."):
        (<Card
                  className="max-w-sm"
                  imgAlt="Meaningful alt text for an image that is not purely decorative"
                  imgSrc={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                >
                  <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {movie.original_title}
                  </h5>
                  <p className="font-normal text-gray-700 dark:text-gray-400">
                    {movie.overview}
                  </p>
                  <div>
                    <span className='text-white  p-2 rounded me-3'>
                        <i className="fa-solid fa-star"></i> {movie.vote_average}
                    </span>
                    <span className='text-white p-2 rounded me-3'>
                          Released Date: {movie.release_date}
                    </span>
                  </div>
                </Card>)
      }
    </div>
  );
};

export default Detail;

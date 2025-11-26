import React from 'react'
import { Card } from "flowbite-react";
import { Link } from "react-router";

const MovieCard = ({movie}) => {
  return (
    <div>
      <Link to={`/movies/detail/${movie.id}`} >
        <Card
          className="max-w-sm"
          imgAlt="Meaningful alt text for an image that is not purely decorative"
          imgSrc={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
        >
          <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {movie.original_title}
          </h5>
          <p className="font-normal text-gray-700 dark:text-gray-400">
            {movie.overview.slice(0, 150)}
          </p>
          <div>
            <span className='text-white  p-2 rounded me-3'>
                <i className="fa-solid fa-star"></i> {movie.vote_average}
            </span>
            <span className='text-white p-2 rounded me-3'>
                  Released Date: {movie.release_date}
            </span>
          </div>
        </Card>
        </Link>
        
    </div>
  )
}

export default MovieCard

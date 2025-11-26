import React, { useEffect } from 'react'
import Movies from './Movies'
import  { api,api_key } from '../api/index'
import { useDispatch } from 'react-redux'
import {fetchMovies} from '../redux/action/movies/index'

const Homee = () => {
  const dispatch = useDispatch();
  const getMovies = async()=>{
      const res = await api.get(`/movie/now_playing?api_key=${api_key}`);
      // console.log(res.data.results);
      dispatch(fetchMovies(res.data.results));
    }
    useEffect(()=>{
      getMovies()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[])
  return (
    
    <div>
      <Movies/>
    </div>
  )
}

export default Homee

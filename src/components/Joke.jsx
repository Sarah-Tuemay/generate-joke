import React, { useState } from 'react'
import axios from 'axios';
import Button from './Button';
import './joke.css'

export const Joke = () => {

    const [joke, setJoke] = useState('');
    const fetchApi =async () => {
        const response = await axios.get ("https://sv443.net/jokeapi/v2/joke/Programming?type=single");
        console.log(response.data.joke);
        setJoke(response.data.joke)
    }
  return (
    <div className='joke'>
        <Button callApi = {fetchApi}/>
        <p>{joke}</p>
    </div>
  )
}

import React from 'react'
import { useGlobalContext } from './Context';

const Serach = () => {
    const {query, searchPost} = useGlobalContext();
  return (
    <>
    <h1>News Website</h1>
    <form>
        <div>
            <input type="text" placeholder="search here" value={query}
            onChange={(e)=>searchPost(e.target.value)}/>
        </div>
    </form>
    </>
  )
};

export default Serach
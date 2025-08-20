import React, { useEffect } from 'react'
import { useGlobalContext } from './Context'
import "./App.css";

const Stories = () => {

 const {hits, isLoading, RemovePost} = useGlobalContext();
 if (isLoading) {
  return (
    <>
      <h1>Loading ...</h1>
    </>
  );
};


  return (
    <>
    <div className="stories_div">
    {hits.map((curPost)=>{
      const {title, author, objectID, url, num_comments} = curPost;
      
        return(
               
        <div className="card" key={objectID}>
        <h2>{title}</h2>
        <p>
          by <span>{author}</span> |  <span>{num_comments}</span> {"  "}comments

        </p>
        <div className = "card-button">
          <a href={url} target="_blank"> Read More</a>
          <a href="#" onClick={()=>RemovePost(objectID)}>Remove</a>
          
        </div>
      </div>
        
        );

    })}
    </div>
    </>
  );
};

export default Stories;
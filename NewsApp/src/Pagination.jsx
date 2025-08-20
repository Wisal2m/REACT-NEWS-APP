import React from 'react'
import { useGlobalContext } from './Context'

const Pagination = () => {
    const {page,nbPages,getPrevpage,getNextpage}=useGlobalContext();
  return (
  <>
  <div className="pagination-btn">
    <button onClick={()=> getPrevpage()}>PREV</button>
    <p>{page + 1} of {nbPages}</p>
        <button onClick={()=> getNextpage()}>NEXT</button>

  </div>

  
  </>
  );
  
};

export default Pagination;
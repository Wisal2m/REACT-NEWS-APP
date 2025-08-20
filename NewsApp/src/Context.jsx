import React, { useEffect } from 'react'
import { createContext, useContext, useReducer } from "react";
import Reducer from "./Reducer";

   let API = "https://hn.algolia.com/api/v1/search?";

const initialState = {
    isLoading : true ,
    query : "CSS",
    nbPages :0,
    page : 0 ,
    hits : []
};

const AppContext = createContext();

const AppProvider = ({children}) => {
    const [state, dispatch] = useReducer(Reducer, initialState);


    const fetchApi = async(url)=>{
        dispatch({type : "SET_LOADING" });

        try {
            const res = await fetch(url);
            const data = await res.json();
            console.log(data);

            dispatch({
                type : "GET_STORIES",
                payload: {
                    hits : data.hits,
                    nbPages: data.nbPages
                },
            });


        } catch (error) {
            console.log(error);
        }
        
    }

    //delete
const RemovePost = (post_ID)=>{
          dispatch({type : "REMOVE_POST", payload : post_ID });

}

//search

const searchPost =(seacrhQuery)=>{

    dispatch({type : "SEARCH_QUERY",
              payload : seacrhQuery,
    });

};

//pagination

const getPrevpage = ()=>{
    dispatch({
        type : "PREV_PAGE",
    });
};

const getNextpage = ()=>{
    dispatch({
        type : "NEXT_PAGE",
    });
};

//to call the api func
    useEffect(()=>{
        fetchApi(`${API}query=${state.query}&page=${state.page}`) 
    },[state.query,state.page]);


        return (
            <AppContext.Provider value={{...state, RemovePost, searchPost,getPrevpage,getNextpage}}>
                {children}
            </AppContext.Provider>
        );
}
const useGlobalContext = ()=>{
    return useContext(AppContext);
};

export {AppContext, AppProvider,useGlobalContext};
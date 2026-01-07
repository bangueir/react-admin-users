import { useState, useEffect } from "react";
import { fetchData } from "../helpers/fetchData";

export const useFetch = (url, searchText= '') => {
  const initialResult = {
    data:null,
    isLoading:true,
    errors:null
  }

  const [state, setState] = useState( {
    data:null,
    isLoading:true,
    errors:null
  });

  const getData = async () =>{
    const {data, isLoading, errors} = await fetchData(url)
    console.log(data)
    const result = searchText.length > 0 ? data.filter(item => item.username.includes(searchText)): data
    console.log(result)
    setState(
            {
                data: result,
                isLoading,
                errors
            }
          )
  } 


  useEffect(() => {
    getData()
  }, [url, searchText]);

    return {
       state
    }
}



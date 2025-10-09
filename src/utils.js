import axios from 'axios'


const base_url = "https://api.themoviedb.org/3/discover/"//movie?api_key="+import.meta.env.VITE_TMDB_API_KEY;
const urlGenres = `https://api.themoviedb.org/3/genres/`
const urlSearch = `https://api.themoviedb.org/3/search/` /*
${type}?api_key=${import.meta.env.VITE_API_KEY}&query=${searchText}&page=${page}*/



export const getData = async ({queryKey}) => {
    const url = base_url+queryKey[1]+"?api_key="+import.meta.env.VITE_TMDB_API_KEY

    const resp = await axios.get(url)
    return resp.data


}


export const getSearchedData = async({queryKey})=>{
    const url = urlSearch+`${queryKey[1]+"?api_key="+import.meta.env.VITE_TMDB_API_KEY+"&query="+queryKey[2]+"&page="+queryKey[3]}`
    const resp = await axios.get(url)
    return resp.data
}

export const img_300='https://image.tmdb.org/t/p/w300';
export const img_500='https://image.tmdb.org/t/p/w500';  

import {useState,useEffect} from 'react'
import './assets/moviesearch.css'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import Alert from '@mui/material/Alert';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
const label = { inputProps: { 'aria-label': 'Switch demo' } };
function Moviesearch(){
    const [movies, setMovies] = useState([]);
  const [err, setErr] = useState('');
  const [searchmovie, setSearchmovie] = useState('');
  const [loading, setLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = isDarkMode ? 'dark-mode' : 'light-mode';
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };
  let searchHandler = (e) => {
    setSearchmovie(e.target.value); // assining the input value
  }
  let submitHandler= async (e)=>{
    e.preventDefault();   // do not refresh page during submit
      setLoading(true);   // loading on
      setErr('');        // before api call , error should be none 
      try {
        const res = await fetch(`https://www.omdbapi.com/?apikey=e01bded1&s=${searchmovie}`);
        if(!res.ok) throw new Error('unable to fetch the data'); // (ok, staus is 200-299)
        const response = await res.json();
        console.log(response.Search);
        if(response.Response==="True"){
           setMovies(response.Search);  // store the movies 
        }
        else{
          setErr(response.Error || <Alert variant="outlined" severity="warning">
            Movie is not found
      </Alert>); // if not true 
          setMovies([]);
        } 
      }
      catch (err) {
        setErr(err.message); // if call does not work 
        setMovies([]);
      }
      finally{
        setLoading(false)  // wether try work or catch work this will work  
      }
    }
    
  return (
    <>
      <h1>search your vibe------</h1>
      <div className="container">
      <h3>{isDarkMode ? 'Dark Mode' : 'Light Mode'}</h3>
      <button className='btn' onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>

      <form onSubmit={submitHandler}>  
        <TextField className='texfield' id="outlined-basic" label="Enter the movie " variant="outlined" value={searchmovie} onChange={searchHandler} required />
        <br /><br />  
          <Button variant="contained" type='submit'>Search</Button>
      </form>
      {
         loading && <Alert variant="outlined" severity="info">
              Movie is loading...
      </Alert>
      } 
      {
         err && <Alert variant="outlined" severity="error">
         error occured!!!
      </Alert>
      } 
      <br /> <br /> 
      <div className='movie-card'>
     {
        movies.map((movie)=>(
        <Card className='each-card' key={movie.imdbID} sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="500"
          image={movie.Poster}
          alt="https://plus.unsplash.com/premium_photo-1750939042614-a5b09bf0a6d2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
           {movie.Title}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {movie.Year}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
          
        ))
      }
      </div>

    </>
  )
}
export default Moviesearch;

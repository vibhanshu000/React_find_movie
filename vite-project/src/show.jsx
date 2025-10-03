// import { useState } from "react";
// import WeatherApp from "./weather";

function Showdata(response){
    let result={
            temp:response.main.temp,
            
         }
    return (
        <>
         {result.temp}
        </>
    )
}

export default Showdata;
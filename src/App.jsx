import React,{useEffect,useState} from 'react';
import axios from 'axios'

 const App = () => {
  const [coinsData,setCoinsData] = useState([])

  useEffect(async()=>{
    const response = await axios.get("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false")
    setCoinsData(response.data)
  },[])
  
  return (
    <div>
      <h1>Crypoto Gallery</h1>
      {/* <Crypto coinsData={coinsData}/>  */}
    </div>
  )
}

export default App
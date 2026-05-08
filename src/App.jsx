import React from 'react'
import Whatareyouordering from './Componets/Whatareyouordering'
import Header from './Header'
import Whatmakesyouspecial from './Componets/Whatmakesyouspecial'
import Yourcravingsarecalling from './Componets/Yourcravingsarecalling'
import Bestsellers from './Componets/Bestsellers'
const App = () => {
  return (
   <>
  <Header/>
   <Whatareyouordering/>
   <Whatmakesyouspecial/> 
   <Yourcravingsarecalling/>
   <Bestsellers/>
   </>
  )
}

export default App
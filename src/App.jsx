import React from 'react'
import Whatareyouordering from './Componets/Whatareyouordering'

import Header from './Header'
import Whatmakesyouspecial from './Componets/Whatmakesyouspecial'
import YourCravingsAreCalling from './Componets/Yourcravingsarecalling'
import Bestsellers from './Componets/Bestsellers'
import Scrollatyourownrisk from './Componets/Scrollatyourownrisk'
import FromOurKitchentoYourCraving from './Componets/FromOurKitchentoYourCraving'
import Footer from './Footer'

const App = () => {
  return (
   <div className='max-w-7xl mx-auto'>
   <Header />
      <Whatareyouordering />
      <Whatmakesyouspecial />
      <YourCravingsAreCalling />
      <Bestsellers />
      <Scrollatyourownrisk />
      <FromOurKitchentoYourCraving />
      <Footer />
   </div>
  )
}

export default App
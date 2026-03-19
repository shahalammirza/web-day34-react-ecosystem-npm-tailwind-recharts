
import { Cone } from 'lucide-react'
import './App.css'
import DaisyNav from './components/DaisyNav/DaisyNav'
import NavBar from './components/NavBar/NavBar'
import PricingOptions from './components/PricingOptions/PricingOptions'
import { Suspense } from 'react'
import ResultChart from './components/ResultChart/ResultChart'
import axios from 'axios'
import MarksData from './components/MarksData/MarksData'


const pricingPromise = fetch('pricingData.json').then((res) => res.json())

const marksPromise = axios.get('MarksData.json')
// console.log(pricingPromise)



function App() {

  return (
    <>
     {/* <header>
        <DaisyNav></DaisyNav>
     </header> */}

     <header>
        <NavBar></NavBar>
     </header>

     <main>
        <Suspense fallback={<span className="loading loading-ring loading-lg"></span>}>
          <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
        </Suspense>
        <ResultChart></ResultChart>

        <Suspense fallback={<span className="loading loading-ring loading-lg"></span>}>
          <MarksData marksPromise={marksPromise}></MarksData>
        </Suspense>
     </main>
      
    </>
  )
}

export default App

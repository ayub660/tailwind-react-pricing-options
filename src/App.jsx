import { Suspense } from 'react'
import './App.css'
import DaisyNav from './component/DaisyNav/DaisyNav'
import NavBar from './component/navbar/NavBar'
import PricingOption from './component/Pricingoptions/PricingOption'
import ResultsChart from './component/ResultChart/ResultsChart'
import axios from 'axios'
import MarksChart from './component/MarksChart/MarksChart'

const pricingPromise = fetch('pricingData.json').then(res => res.json());
const marksPromise = axios.get('marksData.json')


function App() {


  return (
    <>




      <header>
        <NavBar></NavBar>
        {/* <DaisyNav></DaisyNav> */}
      </header>

      <main>
        <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>
        }>
          <PricingOption pricingPromise={pricingPromise}></PricingOption>
        </Suspense>
        {/* <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
          <MarksChart marksPromise={marksPromise}></MarksChart>
        </Suspense> */}

        <ResultsChart></ResultsChart>

      </main>





    </>
  )
}

export default App

import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { About, Contact, Footer, Github, Header, InputBox, User } from './components/index.js'
import useCurrencyInfo from './hooks/useCurrencyInfo.js'

function CurrencyConverter() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)


  const currencyInfo = useCurrencyInfo(from);//default value usd

  // api returns data as objects so currency is keys
  const options = Object.keys(currencyInfo); // useCurrencyInfo returns data

  // swapping the To and From input data
  const swap = ()=>{
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  // calculating the amout
  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]) // 20 * currencyInfo[inr]=82.9
  }

  const BackgroundImage = 'https://t3.ftcdn.net/jpg/07/60/15/06/360_F_760150631_YbT94qOV9ZyUUTrQPc6ibFBYVtGdH4SS.jpg'
  return (
      <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
          backgroundImage: `url('${BackgroundImage}')`,
        }}
        >
          <div className="w-full">
              <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/20">
                  <form
                      onSubmit={(e) => {
                          e.preventDefault();
                          convert();
                      }}
                  >
                      <div className="w-full mb-1">
                          <InputBox
                              label="From"
                              amount={amount}
                              currencyOptions={options}
                              onCurrencyChange={(currency)=>setFrom(currency)}
                              selectCurrency={from }
                              onAmountChange={(amount)=>setAmount(amount)}
                          />
                      </div>
                      <div className="relative w-full h-0.5">
                          <button
                              type="button"
                              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                              onClick={swap}
                          >
                              swap
                          </button>
                      </div>
                      <div className="w-full mt-1 mb-4">
                          <InputBox
                              label="To"
                              amount={convertedAmount}
                              currencyOptions={options}
                              onCurrencyChange={(currency)=>setTo(currency)}
                              selectCurrency={to }
                              amountDisable
                          />
                      </div>
                      <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                          Convert {from.toUpperCase()} to {to.toUpperCase()}
                      </button>
                  </form>
              </div>
          </div>
      </div>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<CurrencyConverter />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/github" element={<Github />} />
          <Route path='/user/:userid' element={<User />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App

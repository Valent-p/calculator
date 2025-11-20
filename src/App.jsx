import { useState, createContext, useContext } from 'react'
import './App.css'
import Parser from './parser';

const GlobalContext = createContext()

function AppContextProvider({ children }) {
  const [exprData, setExprData] = useState({
    expr:"",
    history:[],
    tokens:[]
  });

  return (
    <GlobalContext.Provider value={{ exprData, setExprData }}>
      {children}
    </GlobalContext.Provider>
  )
}

function isNumber(value){
  return !isNaN(value) && !isNaN(parseFloat(value))
}

function Button({ value, extraClass = "" }) {
  const {exprData, setExprData} = useContext(GlobalContext);

  function handleClick() {
    const tokens = exprData.tokens
    let type = "None"
    
    if(isNumber(value)) type = "num"
    else type = "op"

    tokens.push({type, value})
    const newExprData = {tokens: exprData.tokens, expr: exprData.expr + value, history: exprData.history}
    setExprData(newExprData)
  }

  return (
    <button onClick={handleClick} className={`bg-key text-key-fg p-2 rounded-md ${extraClass}`}>{value}</button>
  )
}

function EqButton() {
  const {exprData, setExprData} = useContext(GlobalContext);

  function handleClick() {
    let result = (new Parser(exprData.tokens)).eval()
    const newExprData = {tokens: [{type:"num", value:result}], expr: result, history: exprData.history}
    setExprData(newExprData)
  }

  return (
    <button onClick={handleClick} className={"bg-key text-key-fg p-2 rounded-md col-span-2"}>=</button>
  )
}


function Screen({ value }) {
  const {exprData, _setExprData} = useContext(GlobalContext)

  return (
    <div className='text-right text-screen-fg bg-screen h-48'>
      <div className='h-10/12 p-1 border-b-2 border-b-primary'>{exprData.expr}</div>
      <div className='p-1'>{value}</div>
    </div>
  )
}

function App() {

  return (
    <AppContextProvider>
      <div className='bg-amber-500 flex h-screen items-center justify-center'>
        <div className='text-primary bg-app max-w-2xl p-4'>

          <Screen />

          <div className='bg-surface grid grid-cols-4 gap-4 p-4'>
            <Button value='a'  />
            <Button value='b'  />
            <Button value='c'  />
            <Button value='/'  />

            <Button value='7'  />
            <Button value='8'  />
            <Button value='9'  />
            <Button value='*'  />

            <Button value='4'  />
            <Button value='5'  />
            <Button value='6'  />
            <Button value='-'  />

            <Button value='1'  />
            <Button value='2'  />
            <Button value='3'  />
            <Button value='+'  />

            <Button value='0'  />
            <Button value='.'  />
            <EqButton />
          </div>
        </div>
      </div>
    </AppContextProvider>
  )
}

export default App

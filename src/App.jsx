import { useState } from 'react'
import './App.css'

function App() {
  return (
    <Frame />
  )
}

function Frame(){
  return (
    <div className='container-fluid col-md-4 border border-secondary rounded'>
      <div className='bg-dark text-white p-1 border border-secondary mt-2' style={{fontSize: '16px', height: '100px'}}>
        <div className='h-100 p-1'>
          2<br/>
          2+5-3<br/>
          =23
        </div>
      </div>
      <div className='container'>
        <div className='row'>
          <button className='col btn btn-primary m-1'>9</button>
          <button className='col btn btn-primary m-1'>8</button>
          <button className='col btn btn-primary m-1'>7</button>
          <button className='col btn btn-primary m-1'>/</button>
        </div>
        <div className='row'>
          <button className='col btn btn-primary m-1'>6</button>
          <button className='col btn btn-primary m-1'>5</button>
          <button className='col btn btn-primary m-1'>4</button>
          <button className='col btn btn-primary m-1'>*</button>
        </div>
        <div className='row'>
          <button className='col btn btn-primary m-1'>3</button>
          <button className='col btn btn-primary m-1'>2</button>
          <button className='col btn btn-primary m-1'>1</button>
          <button className='col btn btn-primary m-1'>-</button>
        </div>
        <div className='row'>
          <button className='col btn btn-primary m-1'>0</button>
          <button className='col btn btn-primary m-1'>.</button>
          <button className='col btn btn-primary m-1'>=</button>
          <button className='col btn btn-primary m-1'>+</button>
        </div>
      </div>
    </div>
  )
}

export default App

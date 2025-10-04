import {Component, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'




// класовий компонент
class App extends Component {
  state = {
    count: 0,
  }

  render() {
    return (
      <>
        <h1>Counter</h1>
        <p>current value is {this.state.count}</p>
        <button style={{border: '2px solid #000'}} onClick={() => this.setState({count: this.state.count + 1})}>
          increase value
        </button>
      </>
      )
    }
}


// функціональний компонент
function Appi() {
  const [countic, setCountValue] = useState(0)

  return (
    <>
      <div className="card">
        <button style={{border: '2px solid #a70fd1'}} onClick={() => setCountValue((countic) => countic + 1)}>
          increase is {countic}
        </button>
        <button style={{border: '2px solid #a70fd1'}} onClick={() => setCountValue((countic) => countic - 1)}>
          decrease this value
        </button>
      </div>
    </>
  )
}

export default Appi

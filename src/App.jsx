
import Counter from './counter'
import BatsMan from './Bats-man'
import './App.css'

function App() {
  
  function handleClick () {
    alert('I am Clicked')
  }

  const handleClick3 = () => {
    alert('Clicked 3')
  }

  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum)
  }





  return (
    <>
      
      <h3>Vite + React</h3>

    <BatsMan></BatsMan>



      <Counter></Counter>

      <button onClick={handleClick}>Click Me</button>
      <button onClick={function handleClick(){
        alert('Clicked 2')
      }}>Click Me 2</button>

      <button onClick={handleClick3}>Click Me</button>
      <button onClick={() => alert('click 4')}>Click Me</button>

      <button onClick={() => handleAdd5(12)}>Click Add 5</button>
     
    </>
  )
}

export default App
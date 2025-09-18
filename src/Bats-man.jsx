import { useState } from "react"

export default function BatsMan () {
    const [runs, setRuns] = useState(0)
    const [sixes, setSixes] = useState(0)
    const [four, setFour] = useState(0)



    const handleSingle = () => {
        const updatedRuns = runs + 1
        setRuns(updatedRuns)
    }
    const handleSix = () => {
        const updatedSix = runs + 6
        const updatedSixes = sixes + 1
        setSixes(updatedSixes)
        setRuns(updatedSix)
    }
    const handleFour = () => {
        const updatedFour = runs + 4
        const updatedFours = four + 1
        setFour(updatedFours)
        setRuns(updatedFour)
    }

    const redStyle = {
        color: 'red'
    }



    return (
        <div>
            <h3>Player: Bangla Batsman </h3>
            <p><small>Six: {sixes} </small></p>
            <p><small>Four: {four}</small></p>
            {
                runs >= 50 && <p style={redStyle}>congratulations your score is half century(You get 50)</p>
            }
            <h1>Score: {runs} </h1>
            <button onClick={handleSingle}>Singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>

            {/* <button onClick={handleClear}>Clear</button> */}
        </div>
    )
}
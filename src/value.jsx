import { useState } from "react"

export default function Value(){

    const [value, setValue] = useState(0);

    const set_single = () => {
        const ans = value + 1;
        setValue(ans)
    }
    const set_four = () => {
        const ans = value + 4;
        setValue(ans)
    }
    const set_six = () => {
        const ans = value + 6;
        setValue(ans)
    }

    return(
        <>
            
            <p>Total Run : {value}</p>
            
            <button onClick={set_single}>Single</button>
            <button onClick={set_four}>Four</button>
            <button onClick={set_six}>Six</button>
        </>
    )
}
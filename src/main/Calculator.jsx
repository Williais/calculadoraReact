import { useState } from "react";
import "./calculator.css"
import Button from "../components/Button"
import Display from "../components/Display"


function Calculator() {
    const [displayValue, setDisplayValue] = useState('0')
    const [clearDisplay, setClearDisplay] = useState(false)
    const [operation, setOperation] = useState(null)
    const [values, setValues] = useState([0, 0])
    const [indiceValue, setIndiceValue] = useState(0)
    


    const handleClearMemory = () => {
        setDisplayValue('0')
        setClearDisplay(false)
        setOperation(null)
        setValues([0, 0])
        setIndiceValue(0)
    }

    const handleSetOperation = (op) => {
        if(indiceValue === 0) {
            setOperation(op)
            setIndiceValue(1)
            setClearDisplay(true)
        }else{
            const equals = operation === '='
            const currentOperation = operation
            const valoresOP = [...values]

            try{
                valoresOP[0] = eval(`${valoresOP[0]} ${currentOperation} ${values[1]} `)

            }catch{
                valoresOP[0] = values[0]
            }
            valoresOP[1] = 0
            
            setDisplayValue(valoresOP[0])
            setOperation( equals ? null : operation)
            setIndiceValue(equals ? 0 : 1)
            setClearDisplay(!equals)
            setValues([0, 0])
        }
    }

    const handleAddDigit = (num) => {
        if (num === "." && displayValue.includes('.')) {
            return
        }

        const limparTela = displayValue === "0" || clearDisplay

        const currentValue = limparTela ? '' : displayValue
        const valorTela = currentValue + num

        setDisplayValue(valorTela)
        setClearDisplay(false)

        if (num != "."){
            const i = indiceValue
            const novoValor = parseFloat(valorTela)
            const valores = [...values]
            valores[i] = novoValor

            setValues(valores)
        }

    }

    return (
        <div className="calculator">
            <Display value={displayValue}/>
            <Button label="AC" click={() => handleClearMemory()} triplo />
            <Button operation="operation" label="/" click={handleSetOperation}/>
            <Button label="7" click={handleAddDigit}/>
            <Button label="8" click={handleAddDigit}/>
            <Button label="9" click={handleAddDigit}/>
            <Button operation="operation" label="*" click={handleSetOperation}/>
            <Button label="4" click={handleAddDigit}/>
            <Button label="5" click={handleAddDigit}/>
            <Button label="6" click={handleAddDigit}/>
            <Button operation="operation" label="-" click={handleSetOperation}/>
            <Button label="1" click={handleAddDigit}/>
            <Button label="2" click={handleAddDigit}/>
            <Button label="3" click={handleAddDigit}/>
            <Button operation="operation" label="+" click={handleSetOperation}/>
            <Button double label="0" click={handleAddDigit}/>
            <Button label="." click={handleAddDigit}/>
            <Button operation="operation" label="=" click={handleSetOperation}/>
        </div>
    )
} 


export default Calculator

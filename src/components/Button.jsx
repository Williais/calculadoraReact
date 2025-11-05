import "./button.css"

function Button(props) {
    return(

            <button 
            onClick={() => props.click && props.click(props.label)}
            className={`
            button
            ${props.double ? 'double' : ''}
            ${props.triplo ? 'triplo' : ''}   
            ${props.operation ? 'operation' : ''}
            `}>
                {props.label}
            </button>

    )

}


export default Button




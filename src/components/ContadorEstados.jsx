export default function ContadorEstados({cantidad, titulo}){
    return(
        <div className="contador-estado">
            <b>{cantidad}</b>
            <span>{titulo}</span>
        </div>
    )
}
import ProductCard from "../components/ProductCard"
import pepsi from "../assets/pepsi.jpg"
import cocacola from "../assets/cocacola.jpg"

export default function Bebidas() {
    return (
        <div style={{ padding: "20px" }}>
            <div className="encabezado">
                <button className="boton-volver">←</button>
                <h1>Bebidas</h1>
            </div>

            <ProductCard imagen={pepsi} nombre="Pepsi en lata" precio={5000} />
            <ProductCard imagen={cocacola} nombre="Coca cola en lata" precio={5000} />
        </div>
    )
}
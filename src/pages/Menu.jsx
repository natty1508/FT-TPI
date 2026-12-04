import ProductCard from "../components/ProductCard"
import smash from "../assets/smash.jpg"
import monster from "../assets/monster.jpg"

export default function Menu() {
    return (
        <div style={{ padding: "20px" }}>
            <div className="encabezado">
                <button className="boton-volver">←</button>
                <h1>Menu</h1>
            </div>

            <ProductCard imagen={smash} nombre="Doble Smash Cheddar & Bacon" detalles="Incluye papas y coca cola" precio={20000} />
            <ProductCard imagen={monster} nombre="Triple Monster BBQ & Egg" detalles="Incluye papas con cheddar, bacon y una coca cola" precio={30000} />
        </div>
    )
}
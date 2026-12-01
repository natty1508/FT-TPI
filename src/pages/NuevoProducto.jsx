export default function NuevoProducto() {
    return (
        <div style={{ padding: "20px" }}>
            <h1>Nuevo producto</h1>

            <form className="formulario">
                <div className="fila-doble">
                    <div className="campo">
                        <label htmlFor="nombre">Nombre</label>
                        <input type="text" id="nombre" placeholder="ejem: Burguer doble..." />
                    </div>
                    <div className="campo">
                        <label htmlFor="detalles">Detalles</label>
                        <input type="text" id="detalles" placeholder="ejem: incluye bebida..." />
                    </div>
                </div>

                <div className="campo">
                    <label htmlFor="quitar">Quitar detalles</label>
                    <input type="text" id="quitar" placeholder="ejem: tomate, cheddar, huevo..." />
                </div>

                <div className="campo">
                    <label htmlFor="descripcion">Descripcion</label>
                    <input type="text" id="descripcion" placeholder="ejem: carne de res a la..." />
                </div>

                <div className="campo">
                    <label htmlFor="precio">Precio</label>
                    <input type="number" id="precio" placeholder="..." />
                </div>

                <div className="campo">
                    <label htmlFor="imagen">Imagen</label>
                    <input type="file" id="imagen" />
                </div>

                <div className="campo">
                    <label htmlFor="categoria">Categoria de pertenencia</label>
                    <select id="categoria">
                        <option value="menu">Menu</option>
                        <option value="bebidas">Bebidas</option>
                    </select>
                </div>

                <button type="submit" className="boton-confirmar">Confirmar</button>
            </form>
        </div>
    )
} 
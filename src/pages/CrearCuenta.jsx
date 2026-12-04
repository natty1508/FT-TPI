export default function CrearCuenta() {
    return (
        <div style={{ padding: "20px" }}>
            <h1>Bienvenido! crea tu cuenta</h1>
            <p>Guardamos tus datos para que tus próximos pedidos sean más rápidos.</p>

            <form className="formulario">
                <div className="fila-doble">
                    <div className="campo">
                        <label htmlFor="nombre">Nombre</label>
                        <input type="text" id="nombre" />
                    </div>
                    <div className="campo">
                        <label htmlFor="apellido">Apellido</label>
                        <input type="text" id="apellido" />
                    </div>
                </div>

                <div className="campo">
                    <label htmlFor="telefono">Telefono</label>
                    <input type="tel" id="telefono" />
                </div>

                <div className="campo">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" />
                </div>

                <div className="campo">
                    <label htmlFor="pass">Contraseña</label>
                    <input type="password" id="pass" />
                </div>

                <button type="submit" className="boton-confirmar">Crear cuenta</button>
            </form>
        </div>
    )
}
import React, { useState, useEffect } from 'react'
import './App.css'
import { obtenerClientes, obtenerUltimaLectura, guardarLectura, actualizarLectura } from './services/lecturaService'

function App() {
    // Estados principales
    const [clientes, setClientes] = useState([])
    const [clienteActualIndex, setClienteActualIndex] = useState(0)
    const [clienteActual, setClienteActual] = useState(null)
    const [lecturaAnterior, setLecturaAnterior] = useState(null)
    const [lecturaActual, setLecturaActual] = useState('')
    const [loading, setLoading] = useState(true)
    const [guardando, setGuardando] = useState(false)
    const [error, setError] = useState(null)

    // Estados de navegación
    const [lecturaGuardada, setLecturaGuardada] = useState(false)
    const [lecturaGuardadaId, setLecturaGuardadaId] = useState(null)
    const [recorridoCompletado, setRecorridoCompletado] = useState(false)
    const [imageError, setImageError] = useState(false)

    // Cargar clientes al iniciar
    useEffect(() => {
        cargarClientes()
    }, [])

    // Cargar datos del cliente actual cuando cambia el índice
    useEffect(() => {
        if (clientes.length > 0) {
            cargarDatosCliente(clienteActualIndex)
        }
    }, [clienteActualIndex, clientes])

    const cargarClientes = async () => {
        try {
            setLoading(true)
            setError(null)
            const data = await obtenerClientes()

            if (data.length === 0) {
                setError('No se encontraron clientes en la base de datos')
                setLoading(false)
                return
            }

            setClientes(data)
            setLoading(false)
        } catch (err) {
            setError('Error al cargar los clientes: ' + err.message)
            setLoading(false)
        }
    }

    const cargarDatosCliente = async (index) => {
        if (index >= clientes.length) {
            setRecorridoCompletado(true)
            return
        }

        try {
            setLoading(true)
            setError(null)

            const cliente = clientes[index]
            setClienteActual(cliente)

            // Obtener última lectura del cliente
            const ultimaLectura = await obtenerUltimaLectura(cliente.nombre)
            setLecturaAnterior(ultimaLectura)

            // Resetear estados
            setLecturaActual('')
            setLecturaGuardada(false)
            setLecturaGuardadaId(null)
            setImageError(false)

            setLoading(false)
        } catch (err) {
            setError('Error al cargar datos del cliente: ' + err.message)
            setLoading(false)
        }
    }

    const handleGuardarLectura = async () => {
        if (!lecturaActual || isNaN(lecturaActual) || parseFloat(lecturaActual) < 0) {
            alert('Por favor ingresa una lectura válida')
            return
        }

        try {
            setGuardando(true)
            setError(null)

            const lecturaGuardadaData = await guardarLectura(
                clienteActual.nombre,
                parseFloat(lecturaActual),
                clienteActual.id
            )

            setLecturaGuardadaId(lecturaGuardadaData.id)
            setLecturaGuardada(true)
            setGuardando(false)

        } catch (err) {
            setError('Error al guardar la lectura: ' + err.message)
            setGuardando(false)
        }
    }

    const handleEditarLectura = async () => {
        if (!lecturaActual || isNaN(lecturaActual) || parseFloat(lecturaActual) < 0) {
            alert('Por favor ingresa una lectura válida')
            return
        }

        try {
            setGuardando(true)
            setError(null)

            await actualizarLectura(
                clienteActual.nombre,
                lecturaGuardadaId,
                parseFloat(lecturaActual)
            )

            setGuardando(false)
            alert('Lectura actualizada correctamente')

        } catch (err) {
            setError('Error al actualizar la lectura: ' + err.message)
            setGuardando(false)
        }
    }

    const handleSiguienteCliente = () => {
        const siguienteIndex = clienteActualIndex + 1

        if (siguienteIndex >= clientes.length) {
            setRecorridoCompletado(true)
        } else {
            setClienteActualIndex(siguienteIndex)
        }
    }

    // Obtener URL de la imagen del cliente
    const obtenerImagenCliente = () => {
        if (!clienteActual) return ''
        return `/img/${clienteActual.nombre}.jpeg`
    }

    // Renderizado condicional: Loading
    if (loading && !clienteActual) {
        return (
            <div className="app">
                <header className="app-header">
                    <h1>📊 Lecturación de Agua</h1>
                </header>
                <div className="main-container">
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <p className="loading-text">Cargando clientes...</p>
                    </div>
                </div>
            </div>
        )
    }

    // Renderizado condicional: Error
    if (error && !clienteActual) {
        return (
            <div className="app">
                <header className="app-header">
                    <h1>📊 Lecturación de Agua</h1>
                </header>
                <div className="main-container">
                    <div className="error-container">
                        <h3>⚠️ Error</h3>
                        <p>{error}</p>
                        <button className="btn btn-primary" onClick={cargarClientes} style={{ marginTop: '1rem' }}>
                            Reintentar
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    // Renderizado condicional: Recorrido completado
    if (recorridoCompletado) {
        return (
            <div className="app">
                <header className="app-header">
                    <h1>📊 Lecturación de Agua</h1>
                </header>
                <div className="main-container">
                    <div className="completion-message">
                        <h2>✅ Recorrido Completado</h2>
                        <p>Has finalizado la lecturación de todos los clientes.</p>
                        <p style={{ marginTop: '1rem', fontSize: '1.1rem', fontWeight: '600' }}>
                            Total de clientes procesados: {clientes.length}
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    // Renderizado principal
    return (
        <div className="app">
            <header className="app-header">
                <h1>📊 Lecturación de Agua</h1>
            </header>

            <div className="main-container">
                {error && (
                    <div className="error-container">
                        <h3>⚠️ Error</h3>
                        <p>{error}</p>
                    </div>
                )}

                <div className="client-card">
                    {/* 1. Encabezado del cliente */}
                    <div className="client-header">
                        <h2>{clienteActual?.nombre || 'Cliente'}</h2>
                        {clienteActual?.direccion && (
                            <p className="client-info">📍 {clienteActual.direccion}</p>
                        )}
                        <p className="client-info">
                            Cliente {clienteActualIndex + 1} de {clientes.length}
                        </p>
                    </div>

                    {/* 2. Imagen del domicilio */}
                    <div className="client-image-container">
                        {!imageError ? (
                            <img
                                src={obtenerImagenCliente()}
                                alt={`Domicilio de ${clienteActual?.nombre}`}
                                className="client-image"
                                onError={() => setImageError(true)}
                            />
                        ) : (
                            <div className="image-loading">📷 Imagen no disponible</div>
                        )}
                    </div>

                    {/* 3. Sección de lecturas */}
                    <div className="readings-section">
                        {/* Lectura anterior */}
                        <div className="reading-item">
                            <label className="reading-label">📖 Lectura Anterior</label>
                            <div className={`reading-value ${!lecturaAnterior ? 'no-data' : ''}`}>
                                {lecturaAnterior
                                    ? `${lecturaAnterior.lectura} m³`
                                    : 'Sin registro previo'}
                            </div>
                            {lecturaAnterior?.fecha_lectura && (
                                <p className="client-info" style={{ marginTop: '0.5rem', textAlign: 'center' }}>
                                    Fecha: {new Date(lecturaAnterior.fecha_lectura).toLocaleDateString('es-ES')}
                                </p>
                            )}
                        </div>

                        {/* 4. Lectura actual (input) */}
                        <div className="reading-item">
                            <label htmlFor="lectura-actual" className="reading-label">
                                ✍️ Lectura Actual
                            </label>
                            <input
                                id="lectura-actual"
                                type="number"
                                inputMode="decimal"
                                className="reading-input"
                                value={lecturaActual}
                                onChange={(e) => setLecturaActual(e.target.value)}
                                placeholder="Ingresa la lectura"
                                disabled={lecturaGuardada && !guardando}
                                min="0"
                                step="0.01"
                            />
                        </div>
                    </div>

                    {/* 5. Botones de acción */}
                    <div className="button-container">
                        {!lecturaGuardada ? (
                            // Botón "Guardar datos"
                            <button
                                className="btn btn-primary"
                                onClick={handleGuardarLectura}
                                disabled={guardando || !lecturaActual}
                            >
                                {guardando ? '⏳ Guardando...' : '💾 Guardar datos'}
                            </button>
                        ) : (
                            // Botones "Editar" y "Siguiente"
                            <div className="button-group">
                                <button
                                    className="btn btn-warning"
                                    onClick={handleEditarLectura}
                                    disabled={guardando}
                                >
                                    {guardando ? '⏳...' : '✏️ Editar'}
                                </button>
                                <button
                                    className="btn btn-success"
                                    onClick={handleSiguienteCliente}
                                    disabled={guardando}
                                >
                                    ➡️ Siguiente
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default App

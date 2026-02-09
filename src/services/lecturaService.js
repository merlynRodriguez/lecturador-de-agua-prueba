import { supabase } from '../supabaseClient'

/**
 * Obtiene todos los clientes desde la tabla 'agua'
 * @returns {Promise<Array>} Lista de clientes
 */
export const obtenerClientes = async () => {
    try {
        const { data, error } = await supabase
            .from('agua')
            .select('*')
            .order('id', { ascending: true })

        if (error) throw error
        return data || []
    } catch (error) {
        console.error('Error al obtener clientes:', error)
        throw error
    }
}

/**
 * Obtiene la última lectura de un cliente específico
 * @param {string} nombreCliente - Nombre del cliente (ej: 'merlyn', 'willy')
 * @returns {Promise<Object|null>} Última lectura o null si no existe
 */
export const obtenerUltimaLectura = async (nombreCliente) => {
    try {
        const { data, error } = await supabase
            .from(nombreCliente)
            .select('*')
            .order('fecha_lectura', { ascending: false })
            .limit(1)
            .single()

        if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
            throw error
        }

        return data || null
    } catch (error) {
        console.error(`Error al obtener última lectura de ${nombreCliente}:`, error)
        return null
    }
}

/**
 * Guarda una nueva lectura para un cliente
 * @param {string} nombreCliente - Nombre del cliente
 * @param {number} lectura - Valor de la lectura actual
 * @param {number} aguaId - ID del cliente en la tabla 'agua'
 * @returns {Promise<Object>} Datos de la lectura guardada
 */
export const guardarLectura = async (nombreCliente, lectura, aguaId) => {
    try {
        const { data, error } = await supabase
            .from(nombreCliente)
            .insert([
                {
                    agua_id: aguaId,
                    lectura: lectura,
                    fecha_lectura: new Date().toISOString(),
                    pagado: false
                }
            ])
            .select()
            .single()

        if (error) throw error
        return data
    } catch (error) {
        console.error(`Error al guardar lectura de ${nombreCliente}:`, error)
        throw error
    }
}

/**
 * Actualiza una lectura existente
 * @param {string} nombreCliente - Nombre del cliente
 * @param {number} id - ID de la lectura a actualizar
 * @param {number} nuevaLectura - Nuevo valor de lectura
 * @returns {Promise<Object>} Datos de la lectura actualizada
 */
export const actualizarLectura = async (nombreCliente, id, nuevaLectura) => {
    try {
        const { data, error } = await supabase
            .from(nombreCliente)
            .update({ lectura: nuevaLectura })
            .eq('id', id)
            .select()
            .single()

        if (error) throw error
        return data
    } catch (error) {
        console.error(`Error al actualizar lectura de ${nombreCliente}:`, error)
        throw error
    }
}

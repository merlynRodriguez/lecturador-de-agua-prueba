# PWA Lecturación de Agua

Aplicación web progresiva (PWA) para lecturación de medidores de agua potable, construida con React + Vite + Supabase.

## 🚀 Características

- ✅ Diseño mobile-first optimizado para teléfonos
- ✅ PWA instalable en dispositivos móviles
- ✅ Interfaz intuitiva para lectura secuencial de clientes
- ✅ Almacenamiento en Supabase
- ✅ Carga dinámica de imágenes de domicilios
- ✅ Edición de lecturas antes de avanzar

## 📋 Requisitos previos

- Node.js (versión 16 o superior)
- Cuenta en Supabase
- Base de datos configurada según estructura especificada

## 🔧 Estructura de base de datos

### Tabla `agua`
Contiene los datos de los clientes:
- `id`: identificador único
- `nombre`: nombre del cliente (ej: "merlyn", "willy")
- `direccion`: dirección del domicilio
- Otros campos según necesidades

### Tablas de lecturas
Cada cliente tiene su propia tabla (nombre del cliente):
- `id`: identificador único
- `lectura`: valor numérico de la lectura
- `fecha_lectura`: fecha y hora del registro
- `pagado`: boolean (false por defecto)

## 📦 Instalación

1. Clona o descarga el proyecto

2. Instala las dependencias:
```bash
npm install
```

3. Configura las variables de entorno:
   - Copia `.env.example` a `.env`
   - Edita `.env` y agrega tus credenciales de Supabase:
```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-anonima
```

4. Coloca las imágenes de los domicilios en la carpeta `/img`:
   - `/img/merlyn.jpeg`
   - `/img/willy.jpeg`
   - (una imagen por cada cliente, nombrada igual que el campo `nombre` en la tabla `agua`)

## 🎯 Uso

### Modo desarrollo
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:5173`

### Construcción para producción
```bash
npm run build
```

### Vista previa de producción
```bash
npm run preview
```

## 📱 Funcionalidad

1. **Inicio**: La app carga el primer cliente desde la tabla `agua`

2. **Visualización del cliente**:
   - Encabezado con datos del cliente
   - Imagen del domicilio
   - Última lectura registrada
   - Campo para ingresar lectura actual

3. **Guardar lectura**:
   - Al presionar "Guardar datos" se registra la nueva lectura
   - Aparecen botones "Editar" y "Siguiente"

4. **Editar**:
   - Permite modificar la lectura recién ingresada

5. **Siguiente**:
   - Avanza al siguiente cliente
   - La estructura visual se mantiene, solo cambian los datos

6. **Finalización**:
   - Al llegar al último cliente, muestra mensaje de recorrido completado

## 🛠️ Tecnologías utilizadas

- **React 18**: Framework frontend
- **Vite**: Build tool y dev server
- **Supabase**: Backend y base de datos
- **Vite PWA Plugin**: Soporte para Progressive Web App
- **CSS moderno**: Variables CSS, gradientes, animaciones

## 📂 Estructura del proyecto

```
lecturacion/
├── public/
│   ├── icon-192x192.png    # Icono PWA 192px
│   └── icon-512x512.png    # Icono PWA 512px
├── img/
│   ├── merlyn.jpeg         # Imagen cliente merlyn
│   └── willy.jpeg          # Imagen cliente willy
├── src/
│   ├── services/
│   │   └── lecturaService.js    # Lógica de acceso a datos
│   ├── App.jsx             # Componente principal
│   ├── App.css             # Estilos del componente
│   ├── index.css           # Estilos globales
│   ├── main.jsx            # Punto de entrada
│   └── supabaseClient.js   # Cliente de Supabase
├── .env.example            # Ejemplo de variables de entorno
├── .gitignore
├── index.html
├── package.json
├── vite.config.js          # Configuración Vite + PWA
└── README.md
```

## 🔒 Seguridad

- Las credenciales de Supabase deben estar en `.env` (no versionado)
- El archivo `.env` está incluido en `.gitignore`
- Usa Row Level Security (RLS) en Supabase para protección adicional

## 📝 Notas importantes

### Nombres de archivos de imagen
Las imágenes deben nombrarse exactamente igual que el valor del campo `nombre` en la tabla `agua`, seguido de `.jpeg`:
- Cliente con nombre "merlyn" → `/img/merlyn.jpeg`
- Cliente con nombre "willy" → `/img/willy.jpeg`

### Asunciones de implementación
- Se asume que cada cliente tiene una tabla propia para sus lecturas
- El nombre de la tabla de lecturas es igual al campo `nombre` del cliente
- La tabla de lecturas tiene las columnas: `id`, `lectura`, `fecha_lectura`, `pagado`
- Las lecturas se ordenan por fecha descendente para obtener la más reciente

## 🚀 Instalación como PWA

En dispositivos móviles:
1. Abre la aplicación en el navegador
2. Busca la opción "Añadir a pantalla de inicio" o "Instalar aplicación"
3. La app se instalará como una aplicación nativa

## 🐛 Solución de problemas

### Error al conectar con Supabase
- Verifica que las credenciales en `.env` sean correctas
- Asegúrate de que las tablas existan en tu proyecto de Supabase
- Revisa las políticas de RLS si están activas

### Imágenes no se cargan
- Verifica que las imágenes existan en la carpeta `/img`
- Confirma que los nombres coincidan con el campo `nombre` de la tabla `agua`
- Verifica la extensión del archivo (debe ser `.jpeg`)

### La PWA no se instala
- Asegúrate de estar usando HTTPS (o localhost en desarrollo)
- Verifica que los iconos PWA existan en `/public`

## 📄 Licencia

Este proyecto es de uso interno para el servicio de lecturación de agua potable.

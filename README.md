# Supabase Sakila - CRUD de Actores

Una aplicación React + TypeScript que implementa operaciones CRUD (Create, Read, Update, Delete) para la tabla `actor` de la base de datos Sakila usando Supabase.

## Características

- ✅ **Crear** nuevos actores
- ✅ **Leer** lista de actores
- ✅ **Actualizar** información de actores existentes
- ✅ **Eliminar** actores
- ✅ Interfaz responsiva y moderna
- ✅ TypeScript para tipado fuerte
- ✅ Hooks personalizados para operaciones de base de datos
- ✅ Manejo de estados de carga y errores

## Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar Supabase

1. Copia el archivo de ejemplo de variables de entorno:
```bash
copy .env.example .env.local
```

2. Edita `.env.local` y configura tus credenciales de Supabase:
```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-anonima-publica
```

### 3. Estructura de la tabla

La aplicación espera una tabla `actor` con la siguiente estructura:

```sql
CREATE TABLE actor (
  actor_id SERIAL PRIMARY KEY,
  first_name VARCHAR(45) NOT NULL,
  last_name VARCHAR(45) NOT NULL,
  last_update TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Ejecutar la aplicación

```bash
npm run dev
```

## Estructura del Proyecto

```
src/
├── components/
│   ├── ActorCrud.tsx      # Componente principal del CRUD
│   └── ActorCrud.css      # Estilos del componente
├── hooks/
│   └── useActors.ts       # Hooks para operaciones CRUD
├── lib/
│   └── supabase.ts        # Configuración del cliente Supabase
├── types/
│   └── database.ts        # Tipos TypeScript para la BD
└── App.tsx                # Componente raíz
```

## Uso

### Operaciones Disponibles

1. **Ver actores**: La lista se carga automáticamente al iniciar
2. **Agregar actor**: Clic en "Nuevo Actor" → completar formulario → "Crear"
3. **Editar actor**: Clic en "Editar" en la fila del actor → modificar → "Actualizar"
4. **Eliminar actor**: Clic en "Eliminar" → confirmar en el diálogo

### Personalización para Otras Tablas

Para adaptar este CRUD a otra tabla:

1. **Actualizar tipos** en `src/types/database.ts`
2. **Modificar hooks** en `src/hooks/useActors.ts`
3. **Ajustar componente** en `src/components/ActorCrud.tsx`

Ejemplo para tabla `customer`:

```typescript
// src/types/database.ts
export interface Customer {
  customer_id: number
  first_name: string
  last_name: string
  email: string
  create_date: string
}
```

## Tecnologías Utilizadas

- **React 19** - Framework de UI
- **TypeScript** - Tipado estático
- **Vite** - Herramienta de build
- **Supabase** - Backend as a Service
- **CSS3** - Estilos y diseño responsivo

## Scripts Disponibles

- `npm run dev` - Ejecutar en modo desarrollo
- `npm run build` - Compilar para producción
- `npm run preview` - Previsualizar build de producción
- `npm run lint` - Ejecutar linter

## Próximos Pasos

- [ ] Agregar paginación para listas grandes
- [ ] Implementar filtros y búsqueda
- [ ] Agregar validaciones más robustas
- [ ] Implementar autenticación de usuarios
- [ ] Agregar tests unitarios

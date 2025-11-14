import { useState } from 'react'
import type { Actor, NewActor } from '../types/database'
import { 
  useActors, 
  useCreateActor, 
  useUpdateActor, 
  useDeleteActor 
} from '../hooks/useActors'
// import './ActorCrud.css'

export const ActorCrud = () => {
  const { data: actors, loading, error, refetch } = useActors()
  const { createActor, loading: createLoading } = useCreateActor()
  const { updateActor, loading: updateLoading } = useUpdateActor()
  const { deleteActor, loading: deleteLoading } = useDeleteActor()

  const [formData, setFormData] = useState<NewActor>({
    first_name: '',
    last_name: ''
  })
  const [editingId, setEditingId] = useState<number | null>(null)
  const [showForm, setShowForm] = useState(false)

  // Debug logs
  console.log('ActorCrud Debug:', { actors, loading, error })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (editingId) {
      const { error } = await updateActor(editingId, formData)
      if (!error) {
        setEditingId(null)
        setFormData({ first_name: '', last_name: '' })
        setShowForm(false)
        refetch()
      }
    } else {
      const { error } = await createActor(formData)
      if (!error) {
        setFormData({ first_name: '', last_name: '' })
        setShowForm(false)
        refetch()
      }
    }
  }

  const handleEdit = (actor: Actor) => {
    setFormData({
      first_name: actor.first_name,
      last_name: actor.last_name
    })
    setEditingId(actor.actor_id)
    setShowForm(true)
  }

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este actor?')) {
      const { error } = await deleteActor(id)
      if (!error) {
        refetch()
      }
    }
  }

  const resetForm = () => {
    setFormData({ first_name: '', last_name: '' })
    setEditingId(null)
    setShowForm(false)
  }

  if (loading) {
    return (
      <div style={{ background: 'white', color: 'black', padding: '20px', border: '1px solid #ccc' }}>
        <h2>🔄 Cargando actores...</h2>
        <p>Conectando con Supabase...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ background: '#ffe6e6', color: 'red', padding: '20px', border: '1px solid red' }}>
        <h2>❌ Error de conexión</h2>
        <p><strong>Error:</strong> {error}</p>
        <button onClick={refetch} style={{ padding: '8px 16px', background: 'red', color: 'white', border: 'none' }}>
          Reintentar conexión
        </button>
      </div>
    )
  }

  return (
    <div style={{ background: 'white', color: 'black', padding: '20px', border: '1px solid #ccc' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ margin: 0 }}>🎭 Gestión de Actores</h1>
        <button 
          onClick={() => setShowForm(true)}
          disabled={showForm}
          style={{ 
            padding: '10px 20px', 
            background: showForm ? '#ccc' : '#007bff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: showForm ? 'not-allowed' : 'pointer'
          }}
        >
          + Nuevo Actor
        </button>
      </div>

      {showForm && (
        <div style={{ background: '#f8f9fa', padding: '20px', marginBottom: '20px', border: '1px solid #ddd' }}>
          <form onSubmit={handleSubmit}>
            <h3 style={{ marginTop: 0 }}>{editingId ? 'Editar Actor' : 'Nuevo Actor'}</h3>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                Nombre:
              </label>
              <input
                type="text"
                value={formData.first_name}
                onChange={(e) => setFormData(prev => ({ ...prev, first_name: e.target.value }))}
                required
                style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                Apellido:
              </label>
              <input
                type="text"
                value={formData.last_name}
                onChange={(e) => setFormData(prev => ({ ...prev, last_name: e.target.value }))}
                required
                style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                type="submit" 
                disabled={createLoading || updateLoading}
                style={{ 
                  padding: '8px 16px', 
                  background: '#28a745', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                {(createLoading || updateLoading) ? 'Guardando...' : (editingId ? 'Actualizar' : 'Crear')}
              </button>
              <button 
                type="button" 
                onClick={resetForm}
                style={{ 
                  padding: '8px 16px', 
                  background: '#6c757d', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div>
        <h2>Lista de Actores ({actors?.length || 0})</h2>
        
        {actors && actors.length === 0 ? (
          <div style={{ padding: '20px', textAlign: 'center', background: '#f8f9fa', border: '1px solid #ddd' }}>
            <p><strong>No hay actores registrados</strong></p>
            <p>Haz clic en "Nuevo Actor" para agregar el primero.</p>
          </div>
        ) : (
          <div style={{ border: '1px solid #ddd', borderRadius: '4px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ background: '#f8f9fa' }}>
                <tr>
                  <th style={{ padding: '10px', borderBottom: '1px solid #ddd', textAlign: 'left' }}>ID</th>
                  <th style={{ padding: '10px', borderBottom: '1px solid #ddd', textAlign: 'left' }}>Nombre</th>
                  <th style={{ padding: '10px', borderBottom: '1px solid #ddd', textAlign: 'left' }}>Apellido</th>
                  <th style={{ padding: '10px', borderBottom: '1px solid #ddd', textAlign: 'left' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {actors?.map((actor) => (
                  <tr key={actor.actor_id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '10px' }}>{actor.actor_id}</td>
                    <td style={{ padding: '10px' }}>{actor.first_name}</td>
                    <td style={{ padding: '10px' }}>{actor.last_name}</td>
                    <td style={{ padding: '10px' }}>
                      <button
                        onClick={() => handleEdit(actor)}
                        disabled={showForm}
                        style={{ 
                          padding: '4px 8px', 
                          background: '#ffc107', 
                          color: 'black', 
                          border: 'none', 
                          borderRadius: '3px',
                          marginRight: '5px',
                          cursor: 'pointer'
                        }}
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(actor.actor_id)}
                        disabled={deleteLoading}
                        style={{ 
                          padding: '4px 8px', 
                          background: '#dc3545', 
                          color: 'white', 
                          border: 'none', 
                          borderRadius: '3px',
                          cursor: 'pointer'
                        }}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
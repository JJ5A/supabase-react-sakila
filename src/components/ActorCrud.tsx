import { useState } from 'react'
import type { Actor, NewActor } from '../types/database'
import { 
  useActors, 
  useCreateActor, 
  useUpdateActor, 
  useDeleteActor 
} from '../hooks/useActors'
import './ActorCrud.css'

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

  if (loading) return <div className="loading">Cargando actores...</div>
  if (error) return <div className="error">Error: {error}</div>

  return (
    <div className="actor-crud">
      <div className="header">
        <h1>Gestión de Actores</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
          disabled={showForm}
        >
          Nuevo Actor
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <form onSubmit={handleSubmit} className="actor-form">
            <h3>{editingId ? 'Editar Actor' : 'Nuevo Actor'}</h3>
            
            <div className="form-group">
              <label htmlFor="first_name">Nombre:</label>
              <input
                id="first_name"
                type="text"
                value={formData.first_name}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  first_name: e.target.value
                }))}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="last_name">Apellido:</label>
              <input
                id="last_name"
                type="text"
                value={formData.last_name}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  last_name: e.target.value
                }))}
                required
              />
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="btn btn-success"
                disabled={createLoading || updateLoading}
              >
                {(createLoading || updateLoading) ? 'Guardando...' : 
                 (editingId ? 'Actualizar' : 'Crear')}
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={resetForm}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="actors-list">
        <h2>Lista de Actores ({actors?.length || 0})</h2>
        
        {actors && actors.length === 0 ? (
          <p className="no-data">No hay actores registrados</p>
        ) : (
          <div className="table-container">
            <table className="actors-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Apellido</th>
                  <th>Última Actualización</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {actors?.map((actor) => (
                  <tr key={actor.actor_id}>
                    <td>{actor.actor_id}</td>
                    <td>{actor.first_name}</td>
                    <td>{actor.last_name}</td>
                    <td>{new Date(actor.last_update).toLocaleDateString()}</td>
                    <td className="actions">
                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => handleEdit(actor)}
                        disabled={showForm}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(actor.actor_id)}
                        disabled={deleteLoading}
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
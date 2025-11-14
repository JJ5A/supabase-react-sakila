import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import type { Actor, NewActor, UpdateActor, ApiResponse } from '../types/database'

// Hook para obtener todos los actores
export const useActors = () => {
  const [state, setState] = useState<ApiResponse<Actor[]>>({
    data: null,
    error: null,
    loading: true
  })

  const fetchActors = async () => {
    setState(prev => ({ ...prev, loading: true }))
    
    const { data, error } = await supabase
      .from('actor')
      .select('*')
      .order('actor_id', { ascending: true })
    
    setState({
      data: data || [],
      error: error?.message || null,
      loading: false
    })
  }

  useEffect(() => {
    fetchActors()
  }, [])

  return { ...state, refetch: fetchActors }
}

// Hook para crear un nuevo actor
export const useCreateActor = () => {
  const [state, setState] = useState<ApiResponse<Actor>>({
    data: null,
    error: null,
    loading: false
  })

  const createActor = async (newActor: NewActor) => {
    setState({ data: null, error: null, loading: true })
    
    const { data, error } = await supabase
      .from('actor')
      .insert(newActor)
      .select()
      .single()
    
    setState({
      data: data || null,
      error: error?.message || null,
      loading: false
    })

    return { data, error }
  }

  return { ...state, createActor }
}

// Hook para actualizar un actor
export const useUpdateActor = () => {
  const [state, setState] = useState<ApiResponse<Actor>>({
    data: null,
    error: null,
    loading: false
  })

  const updateActor = async (id: number, updates: UpdateActor) => {
    setState({ data: null, error: null, loading: true })
    
    const { data, error } = await supabase
      .from('actor')
      .update(updates)
      .eq('actor_id', id)
      .select()
      .single()
    
    setState({
      data: data || null,
      error: error?.message || null,
      loading: false
    })

    return { data, error }
  }

  return { ...state, updateActor }
}

// Hook para eliminar un actor
export const useDeleteActor = () => {
  const [state, setState] = useState<ApiResponse<null>>({
    data: null,
    error: null,
    loading: false
  })

  const deleteActor = async (id: number) => {
    setState({ data: null, error: null, loading: true })
    
    const { error } = await supabase
      .from('actor')
      .delete()
      .eq('actor_id', id)
    
    setState({
      data: null,
      error: error?.message || null,
      loading: false
    })

    return { error }
  }

  return { ...state, deleteActor }
}
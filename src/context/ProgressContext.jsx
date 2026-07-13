import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'
import { modules, availableModules } from '../data/modules'

const STORAGE_KEY = 'digifin-progress'
const ProgressContext = createContext(null)

function loadCompleted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const arr = raw ? JSON.parse(raw) : []
    return Array.isArray(arr)
      ? arr.filter((id) => availableModules.some((m) => m.id === id))
      : []
  } catch {
    return []
  }
}

export function ProgressProvider({ children }) {
  const [completed, setCompleted] = useState(loadCompleted)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed))
    } catch {
      // storage unavailable (private mode) — progress stays in memory
    }
  }, [completed])

  const toggle = useCallback((id) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }, [])

  const value = useMemo(
    () => ({
      completed,
      isCompleted: (id) => completed.includes(id),
      toggle,
      completedCount: completed.length,
      totalCount: modules.length,
      availableCount: availableModules.length,
      percent: availableModules.length
        ? Math.round((completed.length / availableModules.length) * 100)
        : 0,
    }),
    [completed, toggle],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  return useContext(ProgressContext)
}

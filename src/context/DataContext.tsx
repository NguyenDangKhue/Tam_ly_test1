import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import type { AppData } from '../types'
import { defaultData } from '../data/defaultData'
import { loadAppData, loadAppDataAsync, saveAppData } from '../services/storage'

interface DataContextValue {
  data: AppData
  loading: boolean
  updateData: (data: AppData) => void
  refreshData: () => void
}

const DataContext = createContext<DataContextValue | null>(null)

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(defaultData)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    loadAppDataAsync().then((loaded) => {
      if (!cancelled) {
        setData(loaded)
        setLoading(false)
      }
    })
    return () => {
      cancelled = true
    }
  }, [])

  const updateData = useCallback((newData: AppData) => {
    saveAppData(newData)
    setData(newData)
  }, [])

  const refreshData = useCallback(() => {
    setData(loadAppData())
  }, [])

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'tam-ly-hoc-data') refreshData()
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [refreshData])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-calm-50 text-calm-600">
        Đang tải dữ liệu...
      </div>
    )
  }

  return (
    <DataContext.Provider value={{ data, loading, updateData, refreshData }}>
      {children}
    </DataContext.Provider>
  )
}

export function useAppData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useAppData must be used within DataProvider')
  return ctx
}

export interface QueryPerformance {
  id: string
  user: string
  duration: number
  status: 'RUNNING' | 'QUEUED' | 'COMPLETED' | 'FAILED'
  sqlText: string
}

export interface ResourceUsagePoint {
  time: string
  cpu: number
  memory: number
}

export interface AlertItem {
  id: string
  severity: 'LOW' | 'MEDIUM' | 'HIGH'
  message: string
  details: string
  timestamp: string
}

export interface DashboardStats {
  activeQueries: number
  avgQueryDuration: number
  blockedQueries: number
  performanceScore: number
}

export const getDashboardStats = async (): Promise<DashboardStats> => {
  return {
    activeQueries: 24,
    avgQueryDuration: 1245,
    blockedQueries: 3,
    performanceScore: 87,
  }
}

export const getQueryPerformance = async (): Promise<QueryPerformance[]> => {
  return [
    { id: '01a2b3c4-d5e6-4f78', user: 'user1', duration: 1245, status: 'RUNNING', sqlText: 'SELECT * FROM large_table' },
    { id: '02b3c4d5-e6f7-4a89', user: 'user2', duration: 567, status: 'COMPLETED', sqlText: 'SELECT COUNT(*) FROM users' },
    { id: '03c4d5e6-f7a8-4b90', user: 'user3', duration: 8901, status: 'RUNNING', sqlText: 'WITH cte AS (SELECT * FROM transactions) SELECT * FROM cte' },
    { id: '04d5e6f7-a8b9-4c01', user: 'user4', duration: 234, status: 'COMPLETED', sqlText: 'SELECT * FROM products LIMIT 10' },
    { id: '05e6f7a8-b9c0-4d12', user: 'user5', duration: 4567, status: 'QUEUED', sqlText: 'SELECT * FROM orders WHERE date > CURRENT_DATE - 30' },
  ]
}

export const getResourceUsage = async (): Promise<ResourceUsagePoint[]> => {
  const now = new Date()
  return Array.from({ length: 24 }, (_, i) => {
    const t = new Date(now.getTime() - (23 - i) * 60 * 60 * 1000)
    const hh = String(t.getHours()).padStart(2, '0')
    return {
      time: `${hh}:00`,
      cpu: Math.floor(20 + Math.random() * 60),
      memory: Math.floor(30 + Math.random() * 50),
    }
  })
}

export const getAlerts = async (): Promise<AlertItem[]> => {
  const now = Date.now()
  return [
    { id: 'a1', severity: 'HIGH', message: 'Blocking query detected', details: 'Query 03c4... is blocking 4 sessions', timestamp: new Date(now - 5 * 60 * 1000).toISOString() },
    { id: 'a2', severity: 'MEDIUM', message: 'Warehouse spill detected', details: 'Spill to remote storage on WH_XL', timestamp: new Date(now - 35 * 60 * 1000).toISOString() },
    { id: 'a3', severity: 'LOW', message: 'High queue times', details: 'Queue time > 2m on WH_M', timestamp: new Date(now - 2 * 60 * 60 * 1000).toISOString() },
  ]
}

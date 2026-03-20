import { useEffect, useState } from 'react'

export interface BowlerDto {
  firstName: string
  middleInitial?: string | null
  lastName: string
  teamName: string
  address: string
  city: string
  state: string
  zip: string
  phoneNumber: string
}

interface Props {
  apiBase: string
}

export default function BowlersTable({ apiBase }: Props) {
  const [bowlers, setBowlers] = useState<BowlerDto[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        // You can tack on explicit team filters if you want:
        // const res = await fetch(`${apiBase}/api/bowlers?teams=Marlins&teams=Sharks`);
        const res = await fetch(`${apiBase}/api/bowlers`)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data: BowlerDto[] = await res.json()
        if (!cancelled) setBowlers(data)
      } catch (err: any) {
        if (!cancelled) setError(err.message ?? String(err))
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [apiBase])

  const formatPhone = (s: string | null | undefined) => {
    if (!s) return ''
    const digits = s.replace(/\D/g, '').slice(0, 10)
    if (digits.length === 10) return `(${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`
    return s
  }

  if (loading) return <p>Loading…</p>
  if (error)   return <p style={{ color: 'crimson' }}>Error: {error}</p>

  return (
    <table border={1} cellPadding={6} style={{ borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr>
          <th>Bowler Name</th>
          <th>Team</th>
          <th>Address</th>
          <th>City</th>
          <th>State</th>
          <th>Zip</th>
          <th>Phone</th>
        </tr>
      </thead>
      <tbody>
        {bowlers.map((b, idx) => {
          const name = [b.firstName, b.middleInitial ?? '', b.lastName].filter(Boolean).join(' ')
          return (
            <tr key={idx}>
              <td>{name}</td>
              <td>{b.teamName}</td>
              <td>{b.address}</td>
              <td>{b.city}</td>
              <td>{b.state}</td>
              <td>{b.zip}</td>
              <td>{formatPhone(b.phoneNumber)}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
import React, { useState, useEffect } from 'react'
import { Card, CardContent } from './components/Card'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const colors = [
  '#3B82F6','#10B981','#F59E0B','#EF4444','#8B5CF6',
  '#06B6D4','#EC4899','#84CC16','#F97316','#6366F1'
]

export default function App() {
  const [cards, setCards] = useState(() => {
    const saved = localStorage.getItem('cards')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('cards', JSON.stringify(cards))
  }, [cards])

  const addCard = () => {
    const name = prompt('Enter Card Name')
    const limit = prompt('Enter Card Limit')
    if (!name || !limit) return
    const color = colors[cards.length % colors.length]
    setCards([...cards, { name, limit: parseFloat(limit), available: parseFloat(limit), outstanding: 0, billingDate: '', dueDate: '', color }])
  }

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif', backgroundColor: '#f5f7fa', minHeight: '100vh' }}>
      <h1 style={{ color: '#2563eb' }}>Credit Card Dashboard</h1>
      <button onClick={addCard} style={{ margin: '10px 0', padding: '10px 20px', backgroundColor: '#2563eb', color: 'white', borderRadius: 8 }}>+ Add Card</button>

      <div style={{ display: 'grid', gap: 20 }}>
        {cards.map((card, index) => (
          <Card key={index} title={card.name} color={card.color}>
            <CardContent>
              <p>Limit: ₹{card.limit}</p>
              <p>Available: ₹{card.available}</p>
              <p>Outstanding: ₹{card.outstanding}</p>
              <p>Billing Date: {card.billingDate || 'Not set'}</p>
              <p>Due Date: {card.dueDate || 'Not set'}</p>
            </CardContent>

            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={[
                  { name: 'Available', value: card.available },
                  { name: 'Outstanding', value: card.outstanding }
                ]} dataKey="value" cx="50%" cy="50%" outerRadius={80}>
                  <Cell key="available" fill="#10B981" />
                  <Cell key="outstanding" fill="#EF4444" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        ))}
      </div>
    </div>
  )
}

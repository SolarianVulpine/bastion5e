import React from 'react'
import MapCanvas from './components/MapCanvas'

export default function App() {
        return (
                <div style={{ display: 'flex', height: '100vh', fontFamily: 'sans-serif' }}>
                        <aside style={{ width: 300, padding: 16, borderRight: '1px solid #ddd' }}>
                                <h2>Bastion Mapper</h2>
                                <p>Create rooms, add doors, and annotate your bastion.</p>
                                <div>
                                        <button>Create Room</button>
                                </div>
                        </aside>
                        <main style={{ flex: 1 }}>
                                <MapCanvas />
                        </main>
                </div>
        )
}

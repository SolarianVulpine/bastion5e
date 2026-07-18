import React, { useRef, useEffect } from 'react'

export default function MapCanvas() {
        const canvasRef = useRef<HTMLCanvasElement | null>(null)

        useEffect(() => {
                const canvas = canvasRef.current
                if (!canvas) return
                const ctx = canvas.getContext('2d')
                if (!ctx) return

                const resize = () => {
                        canvas.width = canvas.clientWidth * devicePixelRatio
                        canvas.height = canvas.clientHeight * devicePixelRatio
                        ctx.scale(devicePixelRatio, devicePixelRatio)
                        draw()
                }

                const draw = () => {
                        if (!ctx) return
                        ctx.clearRect(0, 0, canvas.width, canvas.height)
                        ctx.fillStyle = '#f6f6f8'
                        ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight)
                        // placeholder: draw a sample room
                        ctx.strokeStyle = '#333'
                        ctx.lineWidth = 2
                        ctx.strokeRect(50, 50, 200, 140)
                        ctx.fillStyle = '#222'
                        ctx.fillText('Room A', 60, 70)
                }

                window.addEventListener('resize', resize)
                resize()
                return () => window.removeEventListener('resize', resize)
        }, [])

        return (
                <div style={{ width: '100%', height: '100%' }}>
                        <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
                </div>
        )
}

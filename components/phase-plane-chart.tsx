"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
  ReferenceLine,
} from "recharts"
import type { SimulationPoint } from "@/hooks/use-lotka-volterra"

interface PhasePlaneChartProps {
  data: SimulationPoint[]
  equilibriumX: number
  equilibriumY: number
}

export function PhasePlaneChart({ data, equilibriumX, equilibriumY }: PhasePlaneChartProps) {
  // Preparar datos para el scatter plot
  const scatterData = data.map((point, index) => ({
    x: point.x,
    y: point.y,
    index,
  }))

  // Calcular el máximo para el dominio
  const maxX = Math.max(...data.map(d => d.x), equilibriumX * 1.5, 1)
  const maxY = Math.max(...data.map(d => d.y), equilibriumY * 1.5, 1)

  // --- CONFIGURACIÓN DE COLORES ---

  // Color blanco para los ejes coordenados (como pediste anteriormente)
  const WHITE_COLOR = "#ffffff"

  // COLORES PARA LOS PUNTOS DE EQUILIBRIO - ¡CÁMBIALOS AQUÍ!
  const COLOR_PUNTO_P2 = "#3b82f6"     // Un azul vibrante (p.ej. Tailwind blue-500)
  const COLOR_PUNTO_ORIGEN = "#ef4444" // Un rojo vibrante (p.ej. Tailwind red-500)
  
  const COLOR_BORDE_PUNTO = "#ffffff"  // Borde blanco para que resalten

  // --------------------------------

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-foreground">
          Plano de Fases
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Trayectoria en el espacio (x, y) - Órbitas cerradas
        </p>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          {data.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.4} />
                
                <XAxis
                  type="number"
                  dataKey="x"
                  stroke={WHITE_COLOR}
                  fontSize={12}
                  domain={[0, Math.ceil(maxX)]}
                  tick={{ fill: WHITE_COLOR }}
                  label={{ 
                    value: "Presas x(t)", 
                    position: "bottom", 
                    offset: -5, 
                    fill: WHITE_COLOR,
                    fontSize: 12 
                  }}
                />
                
                <YAxis
                  type="number"
                  dataKey="y"
                  stroke={WHITE_COLOR}
                  fontSize={12}
                  domain={[0, Math.ceil(maxY)]}
                  tick={{ fill: WHITE_COLOR }}
                  label={{ 
                    value: "Depredadores y(t)", 
                    angle: -90, 
                    position: "insideLeft", 
                    fill: WHITE_COLOR,
                    fontSize: 12 
                  }}
                />
                
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))", // Fondo de la tarjeta (oscuro o claro según tu app)
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                  }}
                  itemStyle={{
                    color: "#ffffff" // <- ESTO FUERZA A QUE EL TEXTO INTERNO ("Presas: X", "Depredadores: Y") SEA BLANCO
                  }}
                  labelStyle={{
                    color: "#ffffff" // <- Por si Recharts añade alguna etiqueta de cabecera automática
                  }}
                  formatter={(value: number, name: string) => [
                    value.toFixed(2),
                    name === "x" ? "Presas" : "Depredadores",
                  ]}
                />
                
                {/* --- LÍNEAS Y PUNTOS DE REFERENCIA --- */}

                {/* Líneas de referencia para el punto de equilibrio P2 */}
                <ReferenceLine
                  x={equilibriumX}
                  stroke={COLOR_PUNTO_P2} // Misma familia de color que el punto
                  strokeDasharray="5 5"
                  strokeOpacity={0.5}
                />
                <ReferenceLine
                  y={equilibriumY}
                  stroke={COLOR_PUNTO_P2} // Misma familia de color que el punto
                  strokeDasharray="5 5"
                  strokeOpacity={0.5}
                />
                
                {/* 1. Punto de equilibrio en el Origen (0,0) - AÑADIDO */}
                <ReferenceDot
                  x={0}
                  y={0}
                  r={6}
                  fill={COLOR_PUNTO_ORIGEN}   // <- CAMBIO DE COLOR AQUÍ
                  stroke={COLOR_BORDE_PUNTO} // <- Color del borde
                  strokeWidth={2}
                />

                {/* 2. Punto de equilibrio P2 */}
                <ReferenceDot
                  x={equilibriumX}
                  y={equilibriumY}
                  r={6}
                  fill={COLOR_PUNTO_P2}       // <- CAMBIO DE COLOR AQUÍ
                  stroke={COLOR_BORDE_PUNTO} // <- Color del borde
                  strokeWidth={2}
                />
                
                {/* ------------------------------------- */}

                {/* Trayectoria */}
                <Scatter
                  data={scatterData}
                  line={{ stroke: "#f59e0b", strokeWidth: 2.5 }}
                  fill="#f59e0b"
                  shape="circle"
                  isAnimationActive={false}
                />
              </ScatterChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              <p>Ejecuta la simulación para ver el plano de fases</p>
            </div>
          )}
        </div>
        
        {/* Leyenda Actualizada */}
        {data.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-4 justify-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#f59e0b" }} />
              <span className="text-muted-foreground">Trayectoria</span>
            </div>
            
            {/* Leyenda para Origen */}
            <div className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full border-2" 
                style={{ backgroundColor: COLOR_PUNTO_ORIGEN, borderColor: COLOR_BORDE_PUNTO }} 
              />
              <span className="text-muted-foreground">
                Equilibrio P1 (Origen) = (0.0, 0.0)
              </span>
            </div>

            {/* Leyenda para P2 */}
            <div className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full border-2" 
                style={{ backgroundColor: COLOR_PUNTO_P2, borderColor: COLOR_BORDE_PUNTO }} 
              />
              <span className="text-muted-foreground">
                Equilibrio P2 = ({equilibriumX.toFixed(1)}, {equilibriumY.toFixed(1)})
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
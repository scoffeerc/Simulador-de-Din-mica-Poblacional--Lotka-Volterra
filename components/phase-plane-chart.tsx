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
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  domain={[0, Math.ceil(maxX)]}
                  label={{ value: "Presas x(t)", position: "bottom", offset: -5, fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  domain={[0, Math.ceil(maxY)]}
                  label={{ value: "Depredadores y(t)", angle: -90, position: "insideLeft", fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                    color: "hsl(var(--foreground))",
                  }}
                  formatter={(value: number, name: string) => [
                    value.toFixed(2),
                    name === "x" ? "Presas" : "Depredadores",
                  ]}
                />
                
                {/* Líneas de referencia para el punto de equilibrio */}
                <ReferenceLine
                  x={equilibriumX}
                  stroke="hsl(var(--chart-4))"
                  strokeDasharray="5 5"
                  strokeOpacity={0.6}
                />
                <ReferenceLine
                  y={equilibriumY}
                  stroke="hsl(var(--chart-4))"
                  strokeDasharray="5 5"
                  strokeOpacity={0.6}
                />
                
                {/* Punto de equilibrio */}
                <ReferenceDot
                  x={equilibriumX}
                  y={equilibriumY}
                  r={6}
                  fill="hsl(var(--chart-4))"
                  stroke="hsl(var(--foreground))"
                  strokeWidth={2}
                />
                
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
        
        {/* Legend */}
        {data.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-4 justify-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#f59e0b" }} />
              <span className="text-muted-foreground">Trayectoria</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-4 border-2 border-foreground" />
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

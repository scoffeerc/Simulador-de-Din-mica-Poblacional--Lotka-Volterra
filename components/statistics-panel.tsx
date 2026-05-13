"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Target, Activity } from "lucide-react"
import type { SimulationPoint } from "@/hooks/use-lotka-volterra"

interface StatisticsPanelProps {
  data: SimulationPoint[]
  equilibriumX: number
  equilibriumY: number
}

export function StatisticsPanel({ data, equilibriumX, equilibriumY }: StatisticsPanelProps) {
  if (data.length === 0) {
    return (
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold text-foreground">
            Estadísticas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">
            Ejecuta la simulación para ver las estadísticas
          </p>
        </CardContent>
      </Card>
    )
  }

  const currentPoint = data[data.length - 1]
  const maxPrey = Math.max(...data.map(d => d.x))
  const minPrey = Math.min(...data.map(d => d.x))
  const maxPredator = Math.max(...data.map(d => d.y))
  const minPredator = Math.min(...data.map(d => d.y))
  
  // Calculate average populations
  const avgPrey = data.reduce((sum, d) => sum + d.x, 0) / data.length
  const avgPredator = data.reduce((sum, d) => sum + d.y, 0) / data.length

  const stats = [
    {
      label: "Presas actuales",
      value: currentPoint.x.toFixed(1),
      icon: TrendingUp,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
    },
    {
      label: "Depredadores actuales",
      value: currentPoint.y.toFixed(1),
      icon: TrendingDown,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      label: "Tiempo actual",
      value: `t = ${currentPoint.t.toFixed(1)}`,
      icon: Activity,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      label: "Punto equilibrio",
      value: `(${equilibriumX.toFixed(1)}, ${equilibriumY.toFixed(1)})`,
      icon: Target,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
    },
  ]

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-foreground">
          Estadísticas en Tiempo Real
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Main stats grid */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`${stat.bgColor} rounded-lg p-3 space-y-1`}
            >
              <div className="flex items-center gap-2">
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
              <p className={`text-lg font-semibold font-mono ${stat.color}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Detailed ranges */}
        <div className="border-t border-border pt-4 space-y-3">
          <h4 className="text-sm font-semibold text-foreground">Rangos de Población:</h4>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Presas (min/max):</span>
              <span className="font-mono text-chart-1">
                {minPrey.toFixed(1)} – {maxPrey.toFixed(1)}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Depredadores (min/max):</span>
              <span className="font-mono text-chart-2">
                {minPredator.toFixed(1)} – {maxPredator.toFixed(1)}
              </span>
            </div>
          </div>
        </div>

        {/* Averages */}
        <div className="border-t border-border pt-4 space-y-3">
          <h4 className="text-sm font-semibold text-foreground">Promedios:</h4>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Promedio presas:</span>
              <span className="font-mono text-chart-1">{avgPrey.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Promedio depredadores:</span>
              <span className="font-mono text-chart-2">{avgPredator.toFixed(2)}</span>
            </div>
          </div>
          
          <p className="text-xs text-muted-foreground mt-2">
            <strong>Nota:</strong> Los promedios deberían aproximarse al punto de equilibrio (γ/δ, α/β)
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

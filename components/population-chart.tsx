"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import type { SimulationPoint } from "@/hooks/use-lotka-volterra"

interface PopulationChartProps {
  data: SimulationPoint[]
}

export function PopulationChart({ data }: PopulationChartProps) {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-foreground">
          Poblaciones vs Tiempo
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Evolución temporal de las poblaciones x(t) e y(t)
        </p>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          {data.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={data}
                margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.4} />
                <XAxis
                  dataKey="t"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(value) => value.toFixed(0)}
                  label={{ value: "Tiempo (años)", position: "bottom", offset: -5, fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  label={{ value: "Población", angle: -90, position: "insideLeft", fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                    color: "hsl(var(--foreground))",
                  }}
                  labelFormatter={(label) => `Año ${Number(label).toFixed(1)}`}
                  formatter={(value: number, name: string) => [
                    value.toFixed(2),
                    name === "x" ? "Presas (x)" : "Depredadores (y)",
                  ]}
                />
                <Legend
                  formatter={(value) =>
                    value === "x" ? "Presas x(t)" : "Depredadores y(t)"
                  }
                />
                <Line
                  type="monotone"
                  dataKey="x"
                  stroke="#22c55e"
                  strokeWidth={3}
                  dot={false}
                  name="x"
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="y"
                  stroke="#ef4444"
                  strokeWidth={3}
                  dot={false}
                  name="y"
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              <p>Ejecuta la simulación para ver los resultados</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

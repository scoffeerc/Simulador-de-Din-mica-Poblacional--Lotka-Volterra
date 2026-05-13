"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Play, Pause, RotateCcw, Zap } from "lucide-react"
import type { SimulationParams } from "@/hooks/use-lotka-volterra"

interface ParameterControlsProps {
  params: SimulationParams
  isRunning: boolean
  onUpdateParam: <K extends keyof SimulationParams>(key: K, value: SimulationParams[K]) => void
  onRunSimulation: () => void
  onStartAnimation: () => void
  onStopAnimation: () => void
  onResetParams: () => void
}

const parameterInfo = {
  alpha: {
    label: "α (Crecimiento presa)",
    description: "Tasa de natalidad de las presas",
    min: 0.1,
    max: 3,
    step: 0.1,
  },
  beta: {
    label: "β (Tasa depredación)",
    description: "Eficacia de caza del depredador",
    min: 0.01,
    max: 0.5,
    step: 0.01,
  },
  gamma: {
    label: "γ (Mortalidad depredador)",
    description: "Tasa de muerte natural del depredador",
    min: 0.1,
    max: 3,
    step: 0.1,
  },
  delta: {
    label: "δ (Conversión alimenticia)",
    description: "Eficiencia reproductiva del depredador",
    min: 0.01,
    max: 0.3,
    step: 0.005,
  },
  x0: {
    label: "x₀ (Población inicial presas)",
    description: "Número inicial de presas",
    min: 1,
    max: 50,
    step: 1,
  },
  y0: {
    label: "y₀ (Población inicial depredadores)",
    description: "Número inicial de depredadores",
    min: 1,
    max: 30,
    step: 1,
  },
  totalTime: {
    label: "Tiempo de simulación",
    description: "Duración total en unidades de tiempo",
    min: 10,
    max: 100,
    step: 5,
  },
}

export function ParameterControls({
  params,
  isRunning,
  onUpdateParam,
  onRunSimulation,
  onStartAnimation,
  onStopAnimation,
  onResetParams,
}: ParameterControlsProps) {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-foreground">
          Parámetros del Modelo
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Parameter Sliders */}
        <div className="space-y-5">
          {(Object.keys(parameterInfo) as Array<keyof typeof parameterInfo>).map((key) => {
            const info = parameterInfo[key]
            const value = params[key as keyof SimulationParams] as number
            
            return (
              <div key={key} className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium text-foreground">
                    {info.label}
                  </Label>
                  <span className="text-sm font-mono text-primary">
                    {value.toFixed(key === "x0" || key === "y0" || key === "totalTime" ? 0 : 2)}
                  </span>
                </div>
                <Slider
                  value={[value]}
                  min={info.min}
                  max={info.max}
                  step={info.step}
                  onValueChange={([v]) => onUpdateParam(key as keyof SimulationParams, v)}
                  className="cursor-pointer"
                  disabled={isRunning}
                />
                <p className="text-xs text-muted-foreground">{info.description}</p>
              </div>
            )
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 pt-4 border-t border-border">
          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={onRunSimulation}
              disabled={isRunning}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Zap className="mr-2 h-4 w-4" />
              Simular
            </Button>
            
            {isRunning ? (
              <Button
                onClick={onStopAnimation}
                variant="secondary"
                className="bg-destructive/20 text-destructive hover:bg-destructive/30"
              >
                <Pause className="mr-2 h-4 w-4" />
                Pausar
              </Button>
            ) : (
              <Button
                onClick={onStartAnimation}
                variant="secondary"
              >
                <Play className="mr-2 h-4 w-4" />
                Animar
              </Button>
            )}
          </div>
          
          <Button
            onClick={onResetParams}
            variant="outline"
            className="w-full"
            disabled={isRunning}
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Restablecer valores
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

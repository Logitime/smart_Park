"use client"

import { Area, AreaChart, CartesianGrid, XAxis, Tooltip, ResponsiveContainer } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { occupancyData } from "@/lib/mock-data"

const chartConfig = {
  occupancy: {
    label: "الإشغال",
    color: "hsl(var(--primary))",
  },
}

export function OccupancyChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>معدل الإشغال اليومي</CardTitle>
        <CardDescription>
          معدل إشغال المواقف على مدار الـ 24 ساعة الماضية.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={occupancyData}
              margin={{
                top: 5,
                right: 10,
                left: 10,
                bottom: 0,
              }}
              dir="ltr" // Charts should be LTR even in RTL layout
            >
              <defs>
                <linearGradient id="colorOccupancy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="time"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <Tooltip
                cursor={true}
                content={<ChartTooltipContent 
                    formatter={(value) => `${value}%`}
                    indicator="dot"
                />}
              />
              <Area
                dataKey="occupancy"
                type="natural"
                fill="url(#colorOccupancy)"
                stroke="hsl(var(--primary))"
                stackId="a"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

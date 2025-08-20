import { TrendingUp } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export const description = "An area chart with a legend";

const chartData = [
  { month: "January", sales: 30000 },
  { month: "February", sales: 20000 },
  { month: "March", sales: 12000 },
  { month: "April", sales: 19000 },
  { month: "May", sales: 13000 },
  { month: "June", sales: 14000 },
  { month: "July", sales: 14500 },
  { month: "September", sales: 16000 },
  { month: "October", sales: 15000 },
  { month: "November", sales: 13000 },
  { month: "December", sales: 40000 },
];

const chartConfig = {
  sales: {
    label: "Sales",
    color: "var(--chart-2)",
  },
};

export function ChartAreaLegend() {
  return (
    <Card className="border-none shadow-none">
      <CardContent className="h-[200px] w-full">
        <ChartContainer config={chartConfig} className="h-full w-full">
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
              top: 30,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Area
              dataKey="sales"
              type="natural"
              fill="var(--graph-1)"
              fillOpacity={0.2}
              stroke="var(--primary)"
              strokeWidth={2}
              stackId="a"
              activeDot={{r: 6}}
            />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

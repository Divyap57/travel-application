import { useMemo } from "react";
import { Trip } from "@/data/mockData";
import { useTripContext } from "@/contexts/TripContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Wallet, 
  Bed, 
  Plane, 
  Utensils, 
  Ticket,
  AlertTriangle,
  TrendingUp,
  TrendingDown
} from "lucide-react";
import { motion } from "framer-motion";
import { differenceInDays } from "date-fns";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from "recharts";

interface BudgetBreakdownProps {
  trip: Trip;
}

const COLORS = {
  accommodation: "hsl(var(--secondary))",
  transport: "hsl(var(--primary))",
  food: "hsl(var(--accent))",
  activities: "hsl(var(--success))",
};

export function BudgetBreakdown({ trip }: BudgetBreakdownProps) {
  const { calculateTripBudget, getCityById } = useTripContext();
  
  const budget = useMemo(() => calculateTripBudget(trip), [trip]);
  const totalDays = differenceInDays(new Date(trip.endDate), new Date(trip.startDate)) + 1;
  
  const isOverBudget = budget.total > trip.totalBudget;
  const budgetDifference = Math.abs(trip.totalBudget - budget.total);
  const budgetPercentage = Math.round((budget.total / trip.totalBudget) * 100);

  const pieData = [
    { name: "Accommodation", value: budget.accommodation, icon: Bed },
    { name: "Transport", value: budget.transport, icon: Plane },
    { name: "Food", value: budget.food, icon: Utensils },
    { name: "Activities", value: budget.activities, icon: Ticket },
  ];

  // Per-stop breakdown for bar chart
  const stopData = trip.stops.map(stop => {
    const city = getCityById(stop.cityId);
    const stopDays = differenceInDays(new Date(stop.endDate), new Date(stop.startDate)) + 1;
    
    return {
      name: city?.name || "Unknown",
      accommodation: stopDays * 120,
      transport: 180,
      food: stopDays * 50,
      activities: stop.activities.reduce((sum, actId) => {
        // This would use getActivityById in real implementation
        return sum + 30; // Placeholder
      }, 0),
    };
  });

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <Card className={isOverBudget ? "border-destructive" : ""}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5 text-primary" />
            Budget Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Budget Status */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Budget Used</span>
              <span className={`font-semibold ${isOverBudget ? "text-destructive" : "text-success"}`}>
                {budgetPercentage}%
              </span>
            </div>
            <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(budgetPercentage, 100)}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={`h-full rounded-full ${
                  isOverBudget 
                    ? "bg-destructive" 
                    : budgetPercentage > 80 
                    ? "bg-accent" 
                    : "bg-success"
                }`}
              />
            </div>
          </div>

          {/* Budget Alert */}
          {isOverBudget && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-4 rounded-xl bg-destructive/10 border border-destructive/20 mb-6"
            >
              <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0" />
              <div>
                <p className="font-semibold text-destructive">Over Budget</p>
                <p className="text-sm text-destructive/80">
                  You're ${budgetDifference.toLocaleString()} over your ${trip.totalBudget.toLocaleString()} budget
                </p>
              </div>
            </motion.div>
          )}

          {/* Summary Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-muted/50">
              <p className="text-sm text-muted-foreground">Estimated Total</p>
              <p className={`text-2xl font-bold ${isOverBudget ? "text-destructive" : "text-foreground"}`}>
                ${budget.total.toLocaleString()}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-muted/50">
              <p className="text-sm text-muted-foreground">Your Budget</p>
              <p className="text-2xl font-bold text-foreground">
                ${trip.totalBudget.toLocaleString()}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-muted/50">
              <p className="text-sm text-muted-foreground">Per Day Average</p>
              <p className="text-2xl font-bold text-primary">
                ${budget.perDay}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-muted/50">
              <p className="text-sm text-muted-foreground">
                {isOverBudget ? "Over by" : "Remaining"}
              </p>
              <div className="flex items-center gap-2">
                {isOverBudget ? (
                  <TrendingUp className="h-5 w-5 text-destructive" />
                ) : (
                  <TrendingDown className="h-5 w-5 text-success" />
                )}
                <p className={`text-2xl font-bold ${isOverBudget ? "text-destructive" : "text-success"}`}>
                  ${budgetDifference.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pie Chart Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Spending by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-full md:w-1/2 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={Object.values(COLORS)[index]} 
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`$${value}`, ""]}
                    contentStyle={{
                      backgroundColor: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="w-full md:w-1/2 space-y-3">
              {pieData.map((item, index) => {
                const Icon = item.icon;
                const color = Object.values(COLORS)[index];
                const percentage = Math.round((item.value / budget.total) * 100);
                
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div
                      className="h-10 w-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${color}20` }}
                    >
                      <Icon className="h-5 w-5" style={{ color }} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">
                          {item.name}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {percentage}%
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden mr-3">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: color }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-foreground whitespace-nowrap">
                          ${item.value}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Per-Stop Bar Chart */}
      {trip.stops.length > 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Cost by Destination</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stopData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  />
                  <YAxis 
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    tickFormatter={(value) => `$${value}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [`$${value}`, ""]}
                  />
                  <Legend />
                  <Bar dataKey="accommodation" stackId="a" fill={COLORS.accommodation} name="Stay" />
                  <Bar dataKey="transport" stackId="a" fill={COLORS.transport} name="Transport" />
                  <Bar dataKey="food" stackId="a" fill={COLORS.food} name="Food" />
                  <Bar dataKey="activities" stackId="a" fill={COLORS.activities} name="Activities" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Daily Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Daily Cost Average</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Accommodation", value: Math.round(budget.accommodation / totalDays), icon: Bed, color: COLORS.accommodation },
              { label: "Transport", value: Math.round(budget.transport / totalDays), icon: Plane, color: COLORS.transport },
              { label: "Food", value: Math.round(budget.food / totalDays), icon: Utensils, color: COLORS.food },
              { label: "Activities", value: Math.round(budget.activities / totalDays), icon: Ticket, color: COLORS.activities },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-xl bg-muted/50 text-center"
                >
                  <div
                    className="h-10 w-10 rounded-full flex items-center justify-center mx-auto mb-2"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <Icon className="h-5 w-5" style={{ color: item.color }} />
                  </div>
                  <p className="text-lg font-bold text-foreground">${item.value}</p>
                  <p className="text-xs text-muted-foreground">{item.label}/day</p>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

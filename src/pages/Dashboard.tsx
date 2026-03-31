import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import { usePageTracking } from "@/hooks/usePageTracking";
import { getAnalytics } from "@/lib/tracking";
import { products } from "@/data/products";
import { Eye, Clock, LogOut, Activity, Loader2 } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const StatCard = ({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
}) => (
  <div className="animate-fade-in rounded-lg border bg-card p-5">
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
    <p className="mt-3 font-display text-2xl">{value}</p>
    {sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}
  </div>
);

const Dashboard = () => {
  usePageTracking();

  const { data: analytics, isLoading } = useQuery({
    queryKey: ["analytics"],
    queryFn: getAnalytics,
  });

  const productName = (id: string) =>
    products.find((p) => p.id === id)?.name || id;

  const chartData = useMemo(() => {
    if (!analytics) return [];
    return Object.entries(analytics.productViews).map(([id, views]) => ({
      name: productName(id),
      views,
    }));
  }, [analytics]);

  const formatDuration = (ms: number) => {
    if (ms < 1000) return `${ms}ms`;
    return `${(ms / 1000).toFixed(1)}s`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="container flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </main>
      </div>
    );
  }

  if (!analytics) return null;

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container py-10">
        <h1 className="text-3xl md:text-4xl">Tracking Dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          User behavior analytics from browsing sessions.
        </p>

        {/* Stat cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={Activity}
            label="Total Page Visits"
            value={String(analytics.totalVisits)}
          />
          <StatCard
            icon={Eye}
            label="Most Viewed Product"
            value={
              analytics.mostViewedProduct
                ? productName(analytics.mostViewedProduct.id)
                : "—"
            }
            sub={
              analytics.mostViewedProduct
                ? `${analytics.mostViewedProduct.views} views`
                : undefined
            }
          />
          <StatCard
            icon={Clock}
            label="Highest Time Spent"
            value={
              analytics.highestTimePage
                ? analytics.highestTimePage.page
                : "—"
            }
            sub={
              analytics.highestTimePage
                ? formatDuration(analytics.highestTimePage.avgTime)
                : undefined
            }
          />
          <StatCard
            icon={LogOut}
            label="Drop-off Page"
            value={analytics.dropOffPage || "—"}
          />
        </div>

        {/* Chart */}
        {chartData.length > 0 && (
          <div className="mt-10 animate-fade-in rounded-lg border bg-card p-6" style={{ animationDelay: "200ms" }}>
            <h2 className="mb-4 font-display text-xl">Product Views</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                      fontSize: 13,
                    }}
                  />
                  <Bar
                    dataKey="views"
                    fill="hsl(var(--primary))"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Tracking Logs Table */}
        <div className="mt-10 animate-fade-in rounded-lg border bg-card" style={{ animationDelay: "300ms" }}>
          <div className="p-6 pb-0">
            <h2 className="font-display text-xl">Tracking Logs</h2>
          </div>
          {analytics.logs.length === 0 ? (
            <p className="p-6 text-sm text-muted-foreground">
              No tracking data yet. Browse some products to generate data.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Page</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Timestamp</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {analytics.logs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-mono text-xs">{log.page}</TableCell>
                      <TableCell>
                        {log.product_id ? productName(log.product_id) : "—"}
                      </TableCell>
                      <TableCell>{formatDuration(log.duration)}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {new Date(log.created_at).toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

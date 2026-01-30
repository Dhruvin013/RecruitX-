import SystemAnalytics from "@/components/admin/SystemAnalytics";

export default function AnalyticsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold mb-2">Platform Analytics</h1>
                <p className="text-gray-600">Detailed insights and performance metrics</p>
            </div>

            <SystemAnalytics />
        </div>
    );
}

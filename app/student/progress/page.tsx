export default function ProgressPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold mb-2">Your Progress</h1>
                <p className="text-gray-600">Track your performance and interview status</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="card">
                    <h3 className="text-lg font-semibold mb-4">Completed Challenges</h3>
                    <div className="text-4xl font-bold text-blue-500 mb-2">8</div>
                    <p className="text-sm text-gray-600">Total assessments completed</p>
                </div>

                <div className="card">
                    <h3 className="text-lg font-semibold mb-4">Average Score</h3>
                    <div className="text-4xl font-bold text-green-500 mb-2">87%</div>
                    <p className="text-sm text-gray-600">Across all challenges</p>
                </div>

                <div className="card">
                    <h3 className="text-lg font-semibold mb-4">Interview Invites</h3>
                    <div className="text-4xl font-bold text-purple-500 mb-2">2</div>
                    <p className="text-sm text-gray-600">Mock interviews scheduled</p>
                </div>
            </div>

            <div className="card">
                <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                        <div>
                            <p className="font-medium">Full-Stack Developer Challenge</p>
                            <p className="text-sm text-gray-600">Completed • Score: 94%</p>
                        </div>
                        <span className="text-xs text-gray-500">2 days ago</span>
                    </div>
                    <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                        <div>
                            <p className="font-medium">Java Developer Assessment</p>
                            <p className="text-sm text-gray-600">Completed • Score: 88%</p>
                        </div>
                        <span className="text-xs text-gray-500">5 days ago</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium">Python Data Engineer</p>
                            <p className="text-sm text-gray-600">Completed • Score: 79%</p>
                        </div>
                        <span className="text-xs text-gray-500">1 week ago</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

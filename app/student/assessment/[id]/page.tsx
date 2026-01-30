import CodeEditor from "@/components/CodeEditor";

export default function AssessmentPage({ params }: { params: { id: string } }) {
    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-xl font-bold">Full-Stack Developer Challenge</h1>
                            <p className="text-sm text-secondary">TechCorp - Difficulty: Medium</p>
                        </div>
                        <a href="/student" className="text-sm text-primary hover:underline">
                            ← Back to Dashboard
                        </a>
                    </div>
                </div>
            </div>

            {/* Problem Statement */}
            <div className="container mx-auto px-6 py-6">
                <div className="card mb-6">
                    <h2 className="text-lg font-semibold mb-4">Problem Statement</h2>
                    <div className="prose prose-sm max-w-none">
                        <p className="text-secondary mb-4">
                            Given an array of integers, write a function that returns the sum of all elements.
                            If the array is empty, return 0.
                        </p>

                        <h3 className="text-base font-semibold mt-4 mb-2">Example:</h3>
                        <div className="bg-gray-50 p-4 rounded border border-gray-100 font-mono text-sm mb-4">
                            <div>Input: [1, 2, 3, 4, 5]</div>
                            <div>Output: 15</div>
                        </div>

                        <h3 className="text-base font-semibold mt-4 mb-2">Constraints:</h3>
                        <ul className="list-disc list-inside text-sm text-secondary space-y-1">
                            <li>Array length: 0 ≤ n ≤ 10^5</li>
                            <li>Element values: -10^9 ≤ element ≤ 10^9</li>
                            <li>Time limit: 1 second</li>
                            <li>Memory limit: 256 MB</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Code Editor */}
            <div className="h-[calc(100vh-280px)]">
                <CodeEditor />
            </div>
        </div>
    );
}

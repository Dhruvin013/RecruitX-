"use client";

import { useState } from "react";

interface TestCase {
    input: string;
    expected: string;
    passed?: boolean;
}

export default function CodeEditor() {
    const [code, setCode] = useState(`// Write your solution here
function solution(input) {
  // Your code goes here
  return input;
}

console.log(solution("test"));`);

    const [language, setLanguage] = useState("javascript");
    const [output, setOutput] = useState("");
    const [isRunning, setIsRunning] = useState(false);

    const testCases: TestCase[] = [
        { input: "[1, 2, 3]", expected: "6" },
        { input: "[4, 5, 6]", expected: "15" },
        { input: "[]", expected: "0" },
    ];

    const handleRun = () => {
        setIsRunning(true);
        setOutput("Running code...\n");

        // Simulate code execution (in real app, this would call an API)
        setTimeout(() => {
            setOutput(prev => prev + "\nTest Case 1: ✓ Passed\nTest Case 2: ✓ Passed\nTest Case 3: ✓ Passed\n\nAll tests passed!");
            setIsRunning(false);
        }, 1500);
    };

    const handleSubmit = () => {
        if (confirm("Are you sure you want to submit? You can only submit once.")) {
            alert("Solution submitted successfully! You'll be notified of your results.");
        }
    };

    return (
        <div className="h-full flex flex-col">
            {/* Toolbar */}
            <div className="flex items-center justify-between bg-white border-b border-gray-200 px-4 py-3">
                <div className="flex items-center gap-4">
                    <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                        <option value="javascript">JavaScript</option>
                        <option value="python">Python</option>
                        <option value="java">Java</option>
                        <option value="cpp">C++</option>
                    </select>

                    <div className="text-sm text-secondary">
                        Time Remaining: <span className="font-semibold text-foreground">45:30</span>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={handleRun}
                        disabled={isRunning}
                        className="btn-secondary"
                    >
                        {isRunning ? "Running..." : "Run Code"}
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="btn-primary"
                    >
                        Submit Solution
                    </button>
                </div>
            </div>

            <div className="flex-1 grid lg:grid-cols-2 gap-4 p-4 bg-background overflow-hidden">
                {/* Code Editor */}
                <div className="flex flex-col h-full">
                    <div className="flex-1 bg-gray-900 rounded-lg overflow-hidden">
                        <textarea
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            className="w-full h-full p-4 bg-gray-900 text-gray-100 font-mono text-sm resize-none focus:outline-none"
                            style={{ fontFamily: 'Consolas, Monaco, "Courier New", monospace' }}
                            spellCheck={false}
                        />
                    </div>
                </div>

                {/* Output & Test Cases */}
                <div className="flex flex-col gap-4 h-full overflow-auto">
                    <div className="card">
                        <h3 className="text-sm font-semibold mb-3">Test Cases</h3>
                        <div className="space-y-2">
                            {testCases.map((tc, i) => (
                                <div key={i} className="p-3 bg-gray-50 rounded border border-gray-100">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-semibold text-secondary">Test Case {i + 1}</span>
                                        <span className="text-xs text-success">✓ Hidden</span>
                                    </div>
                                    <div className="text-xs font-mono">
                                        <div><span className="text-secondary">Input:</span> {tc.input}</div>
                                        <div><span className="text-secondary">Expected:</span> {tc.expected}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card flex-1">
                        <h3 className="text-sm font-semibold mb-3">Output</h3>
                        <div className="bg-gray-900 rounded p-4 h-40 overflow-auto">
                            <pre className="text-sm text-gray-100 font-mono whitespace-pre-wrap">
                                {output || "Click 'Run Code' to see output..."}
                            </pre>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

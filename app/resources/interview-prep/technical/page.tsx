"use client";

import Link from "next/link";
import { useState } from "react";

export default function TechnicalInterviewPage() {
    const [selectedCategory, setSelectedCategory] = useState("all");

    const categories = [
        { id: "all", name: "All Questions", count: 120 },
        { id: "arrays", name: "Arrays & Strings", count: 35 },
        { id: "trees", name: "Trees & Graphs", count: 28 },
        { id: "dp", name: "Dynamic Programming", count: 22 },
        { id: "system", name: "System Design", count: 18 },
        { id: "sql", name: "SQL & Databases", count: 17 },
    ];

    const questions = [
        {
            id: 1,
            title: "Two Sum",
            difficulty: "Easy",
            category: "arrays",
            description: "Find two numbers in an array that add up to a target value",
            topics: ["Hash Map", "Array"],
        },
        {
            id: 2,
            title: "Binary Tree Level Order Traversal",
            difficulty: "Medium",
            category: "trees",
            description: "Return level order traversal of a binary tree",
            topics: ["BFS", "Queue", "Tree"],
        },
        {
            id: 3,
            title: "Longest Palindromic Substring",
            difficulty: "Medium",
            category: "dp",
            description: "Find the longest palindromic substring",
            topics: ["DP", "String"],
        },
        {
            id: 4,
            title: "Design a Rate Limiter",
            difficulty: "Hard",
            category: "system",
            description: "Design a distributed rate limiting system",
            topics: ["Distributed Systems", "Algorithms"],
        },
    ];

    const filteredQuestions =
        selectedCategory === "all"
            ? questions
            : questions.filter((q) => q.category === selectedCategory);

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-12">
                <div className="container mx-auto px-6">
                    <Link href="/resources/interview-prep" className="text-blue-100 hover:text-white mb-4 inline-block">
                        ← Back to Interview Prep
                    </Link>
                    <h1 className="text-4xl font-bold mb-3">Technical Interview Questions</h1>
                    <p className="text-xl text-blue-100">
                        Curated collection of coding and system design questions
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-12">
                <div className="grid lg:grid-cols-4 gap-8">
                    {/* Sidebar - Categories */}
                    <div className="lg:col-span-1">
                        <div className="card sticky top-24">
                            <h3 className="font-bold mb-4">Categories</h3>
                            <div className="space-y-2">
                                {categories.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => setSelectedCategory(category.id)}
                                        className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedCategory === category.id
                                                ? "bg-primary text-white"
                                                : "hover:bg-muted"
                                            }`}
                                    >
                                        <div className="flex justify-between items-center">
                                            <span>{category.name}</span>
                                            <span className="text-sm">{category.count}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Main Content - Questions List */}
                    <div className="lg:col-span-3">
                        <div className="mb-6 flex justify-between items-center">
                            <h2 className="text-2xl font-bold">
                                {selectedCategory === "all"
                                    ? "All Questions"
                                    : categories.find((c) => c.id === selectedCategory)?.name}
                            </h2>
                            <div className="flex gap-2">
                                <button className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
                                    Difficulty ▼
                                </button>
                                <button className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
                                    Sort ▼
                                </button>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {filteredQuestions.map((question) => (
                                <div
                                    key={question.id}
                                    className="card card-hover cursor-pointer"
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="text-lg font-bold text-foreground group-hover:text-primary">
                                            {question.title}
                                        </h3>
                                        <span
                                            className={`text-xs px-3 py-1 rounded-full ${question.difficulty === "Easy"
                                                    ? "bg-accent/10 text-accent"
                                                    : question.difficulty === "Medium"
                                                        ? "bg-warning/10 text-warning"
                                                        : "bg-error/10 text-error"
                                                }`}
                                        >
                                            {question.difficulty}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 mb-3">{question.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {question.topics.map((topic) => (
                                            <span
                                                key={topic}
                                                className="text-xs px-3 py-1 bg-muted rounded-full text-gray-600"
                                            >
                                                {topic}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Sample Solution */}
                        <div className="card mt-8">
                            <h3 className="text-xl font-bold mb-4">Sample Solution: Two Sum</h3>
                            <div className="bg-dark rounded-lg p-4 mb-4">
                                <pre className="text-white text-sm overflow-x-auto">
                                    <code>{`function twoSum(nums, target) {
  const map = new Map();
  
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    
    map.set(nums[i], i);
  }
  
  return [];
}`}</code>
                                </pre>
                            </div>
                            <div className="space-y-3">
                                <div>
                                    <h4 className="font-semibold mb-1">Time Complexity:</h4>
                                    <p className="text-gray-600">O(n) - Single pass through array</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-1">Space Complexity:</h4>
                                    <p className="text-gray-600">O(n) - Hash map storage</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-1">Approach:</h4>
                                    <p className="text-gray-600">
                                        Use a hash map to store numbers and their indices. For each number,
                                        check if its complement exists in the map.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

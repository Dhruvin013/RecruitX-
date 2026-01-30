"use client";

import { useState } from "react";

export default function ProfileMeter() {
    const [completion] = useState(75); // 75% completion as example

    const circumference = 2 * Math.PI * 54; // radius = 54
    const strokeDashoffset = circumference - (completion / 100) * circumference;

    return (
        <div className="card card-hover">
            <h3 className="text-lg font-semibold mb-6">Profile Completion</h3>

            <div className="flex items-center justify-center">
                <div className="relative">
                    <svg className="w-40 h-40 transform -rotate-90">
                        {/* Background circle */}
                        <circle
                            cx="80"
                            cy="80"
                            r="54"
                            stroke="#E5E7EB"
                            strokeWidth="12"
                            fill="none"
                        />
                        {/* Progress circle */}
                        <circle
                            cx="80"
                            cy="80"
                            r="54"
                            stroke="#3B82F6"
                            strokeWidth="12"
                            fill="none"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            className="transition-all duration-1000 ease-out"
                        />
                    </svg>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-primary">{completion}%</div>
                            <div className="text-xs text-secondary">Complete</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-success" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm text-secondary">Personal Information</span>
                </div>
                <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-success" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm text-secondary">Academic Details</span>
                </div>
                <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-success" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm text-secondary">Skills Assessment</span>
                </div>
                <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm text-secondary">Resume Upload</span>
                </div>
            </div>

            <button className="btn-primary w-full mt-6">
                Complete Profile
            </button>
        </div>
    );
}

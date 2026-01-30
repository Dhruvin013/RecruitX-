import ActiveChallenges from "@/components/student/ActiveChallenges";

export default function AssessmentsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold mb-2">Available Assessments</h1>
                <p className="text-gray-600">Browse and start coding challenges from top companies</p>
            </div>

            <ActiveChallenges />
        </div>
    );
}

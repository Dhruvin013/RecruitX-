import ShortlistView from "@/components/interviewer/ShortlistView";

export default function CandidatesPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold mb-2">Candidate Shortlist</h1>
                <p className="text-gray-600">Review and manage shortlisted candidates</p>
            </div>

            <ShortlistView />
        </div>
    );
}

export default function InterviewPage() {
    return (
        <div className="flex flex-col gap-4">
            <h1>Interview Session</h1>
            <p className="text-muted-foreground">Practice your technical interviews with AI.</p>

            <div className="grid grid-cols-2 gap-4">
                <div className="card">
                    <h3>Start New Session</h3>
                    <p>Choose a topic and difficulty level.</p>
                    <button className="btn btn-primary mt-4">Start Session</button>
                </div>
                <div className="card">
                    <h3>Past Sessions</h3>
                    <p>Review your performance history.</p>
                </div>
            </div>
        </div>
    );
}

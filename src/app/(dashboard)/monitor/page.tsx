export default function MonitorPage() {
    return (
        <div className="flex flex-col gap-4">
            <h1>Job Monitor</h1>
            <p className="text-muted-foreground">Track your job applications and statuses.</p>

            <div className="card">
                <h3>Active Applications</h3>
                <p>You have 0 active applications.</p>
                <button className="btn btn-primary mt-4">Add Application</button>
            </div>
        </div>
    );
}

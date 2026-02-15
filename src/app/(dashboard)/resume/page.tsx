export default function ResumePage() {
    return (
        <div className="flex flex-col gap-4">
            <h1>Resume Builder</h1>
            <p className="text-muted-foreground">Build and manage your professional resumes.</p>

            <div className="card">
                <h3>Current Resume</h3>
                <p>No resume selected. Start by creating a new one.</p>
                <button className="btn btn-primary mt-4">Create New Resume</button>
            </div>
        </div>
    );
}

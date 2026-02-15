export default function PayrollPage() {
    return (
        <div className="flex flex-col gap-4">
            <h1>Payroll Calculator</h1>
            <p className="text-muted-foreground">Analyze salary offers and tax breakdowns.</p>

            <div className="card w-full max-w-2xl">
                <h3>Salary Breakdown</h3>
                <p>Enter your annual salary to see the breakdown.</p>
                <div className="flex gap-4 mt-4">
                    <input type="number" placeholder="Annual CTC (e.g. 2000000)" className="border p-2 rounded w-full bg-slate-800 text-white" />
                    <button className="btn btn-primary">Calculate</button>
                </div>
            </div>
        </div>
    );
}

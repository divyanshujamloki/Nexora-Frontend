export default function SignupPage() {
    return (
        <div className="flex h-screen items-center justify-center bg-background">
            <div className="card w-full max-w-md p-8 shadow-lg">
                <h2 className="text-2xl font-bold mb-6 text-center">Create Your Account</h2>

                <form className="flex flex-col gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Full Name</label>
                        <input type="text" required className="w-full border border-border bg-input p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input type="email" required className="w-full border border-border bg-input p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input type="password" required className="w-full border border-border bg-input p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>

                    <button type="submit" className="mt-4 w-full bg-primary text-primary-foreground py-2 rounded font-semibold hover:opacity-90 transition-opacity">
                        Register
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-muted-foreground">
                    Already have an account? <a href="/login" className="text-primary hover:underline">Log in</a>
                </p>
            </div>
        </div>
    );
}

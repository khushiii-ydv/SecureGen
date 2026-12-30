import { ShieldCheck } from 'lucide-react';

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F8FF] p-6 text-[#142B4A]">
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-8 py-10 text-center shadow-sm">
        <ShieldCheck className="h-10 w-10 text-[#3478F6]" aria-hidden="true" />
        <h1 className="text-2xl font-semibold tracking-tight">SecureGen</h1>
        <p className="text-sm text-[#64748B]">
          Phase 1 initialized. Ready for UI foundation.
        </p>
      </div>
    </main>
  );
}

export default App;

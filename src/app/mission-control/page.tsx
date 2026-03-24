import Link from 'next/link';

export default function MissionControl() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="border-b border-gray-800 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Mission Control</h1>
          <Link href="/" className="text-blue-400 hover:text-blue-300">← Back to Home</Link>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto p-6">
        <iframe 
          src="https://revenue-tracker-eosin.vercel.app" 
          className="w-full h-[80vh] border-0 rounded-lg"
          title="Revenue Tracker"
        />
      </main>
    </div>
  );
}
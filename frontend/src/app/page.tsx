type HealthResponse = {
  status: string;
  message: string;
};

export default async function Home() {
  let apiData: HealthResponse | null = null;
  let errorMessage: string | null = null;

  try {
    const resp = await fetch("http://localhost:5000/api/health", {
      cache: "no-store",
    });
    if (!resp.ok) {
      throw new Error("APi call failed!");
    }

    apiData = await resp.json();
  } catch (error) {
    errorMessage = "API not running!";
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-md">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">
          FinTrack Dashboard
        </h1>

        <h2 className="mb-4 text-xl font-semibold text-gray-700">
          Backend Connection Status
        </h2>

        {apiData ? (
          <div className="rounded-lg bg-green-100 p-4 text-green-800">
            <p className="font-semibold">Status: {apiData.status}</p>
            <p>{apiData.message}</p>
          </div>
        ) : (
          <div className="rounded-lg bg-red-100 p-4 text-red-800">
            {errorMessage}
          </div>
        )}
      </div>
    </main>
  );
}

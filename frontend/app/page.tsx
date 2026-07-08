export default async function Home() {
  let status = "⏳ Checking backend connection...";

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/health`, {
      cache: "no-store",
    });
    status = res.ok
      ? "✅ Backend connected"
      : `❌ Backend responded with ${res.status}`;
  } catch {
    status = "❌ Backend unreachable — is `dotnet run` running?";
  }

  return (
    <main style={{ padding: "2rem", fontFamily: "monospace" }}>
      <h1>PortfolioBlog — Dev Check</h1>
      <p style={{ fontSize: "1.2rem", marginTop: "1rem" }}>{status}</p>
      <p style={{ color: "#666", marginTop: "0.5rem", fontSize: "0.85rem" }}>
        API URL: {process.env.NEXT_PUBLIC_API_URL}
      </p>
    </main>
  );
}

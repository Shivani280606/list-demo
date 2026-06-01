import Link from "next/link";

export default function Home() {
  return (
    <main className="home-page">
      <h1>Home Page</h1>

      <a href="/list-page" className="home-link">
        Go to List Page
      </a>
    </main>
  );
}
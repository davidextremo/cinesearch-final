import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">CineSearch</div>

      <div className="navLinks">
        <Link href="/">Home</Link>
        <Link href="/favorites">Favorites</Link>
        <Link href="/watch-later">Watch Later</Link>
      </div>
    </nav>
  );
}
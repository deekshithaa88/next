export default function Navbar() {
  return (
    <div className="navbar">
      <div className="brand">NoteVerse</div>
      <div className="actions">
        <a href="/login" className="login">Log in</a>
        <a href="/signup" className="signup">Sign up</a>
      </div>
    </div>
  );
}

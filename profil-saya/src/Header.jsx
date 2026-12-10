import fotoProfil from './assets/cantik.jpg'
function Header() {
  const nama = "Reva Ardha Rabbi Rahmani";
  const nim = "2500016043";
  const tagline = `Mahasiswa Sistem Informasi | NIM: ${nim}`;
  const isMahasiswaAktif = true; // Untuk syarat conditional rendering

  return (
    <header className="header-section">
      {/* Foto placeholder */}
      <img 
        src={fotoProfil} 
        alt={`Foto profil ${nama}`} 
        className="profile-img"
      />
      
      {/* Syarat JSX expression {} */}
      <h1>{nama}</h1>
      <p className="tagline">{tagline}</p>

      {/* Syarat Conditional Rendering (&&) */}
      {isMahasiswaAktif && (
        <span className="status-badge">🎓 Mahasiswa Aktif - Angkatan 2025</span>
      )}
    </header>
  );
}

export default Header;
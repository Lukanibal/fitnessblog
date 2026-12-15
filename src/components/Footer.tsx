interface FooterProps {
  email: string;
  year?: number;
}

function Footer({ email, year = new Date().getFullYear() }: FooterProps) {
  return (
    <footer style={{
      textAlign: 'center',
      marginTop: '3rem',
      paddingTop: '2rem',
      borderTop: '2px solid var(--purple)',
      color: '#94a3b8',
    }}>
      <p>&trade; {year} Get Shreddy With Me. All rights reserved by Lukan Spellweaver</p>
      <p>Contact: <a href={`mailto:${email}`} style={{ color: 'var(--blue)' }}>{email}</a></p>
    </footer>
  );
}

export default Footer;
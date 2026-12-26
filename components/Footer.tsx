import Link from 'next/link';
import UnkadMark from './UnkadMark';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <nav aria-label="Footer" className="footer-nav">
          <ul>
            <li>
              <Link href="/research">Research</Link>
            </li>
            <li>
              <Link href="/platform">Qor</Link>
            </li>
            <li>
              <Link href="/articles">Articles</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
          <ul>
            <li>
              <a href="https://github.com/Unkadlabs">GitHub</a>
            </li>
            <li>
              <a href="https://huggingface.co/unkadlabs">Hugging Face</a>
            </li>
            <li>
              <a href="https://x.com/unkadlabs">X</a>
            </li>
            <li>
              <a href="https://www.linkedin.com/company/136166625">LinkedIn</a>
            </li>
            <li>
              <a href="mailto:info@unkad.com">info@unkad.com</a>
            </li>
          </ul>
        </nav>
        <div className="footer-brand">
          <UnkadMark size={56} />
          <p>
            <em lang="so">Unkad</em> is Somali for creation from nothing. It shares a root with{' '}
            <em lang="so">unug</em>, the cell.
          </p>
        </div>
        <p className="footer-base">
          © 2026 Unkad Labs, an independent research lab. Data is released under CC BY-SA 4.0.
        </p>
      </div>
    </footer>
  );
}

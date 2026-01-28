import { FaFacebook, FaGithub, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer>
      <div className="socials">
        <a href="#">
          <FaFacebook color="#1877F2" />
        </a>
        <a href="#">
          <FaInstagram color="#E4405F" />
        </a>
        <a href="#">
          <FaGithub color="#000" />
        </a>
      </div>

      <p>© 2026 Phu Portfolio. All rights reserved.</p>
    </footer>
  );
}

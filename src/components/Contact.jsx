import { MdEmail } from "react-icons/md";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Contact</h2>

        <p>
          If you would like to connect, collaborate, or simply have a
          conversation about web development, feel free to reach out.
        </p>

        <p className="contact-email">
          <MdEmail color="#EA4335" /> example@email.com
        </p>
      </div>
    </section>
  );
}

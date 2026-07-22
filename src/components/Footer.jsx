export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-3xl font-bold text-white">
            Accredian
          </h2>

          <p className="mt-5">
            A Brand of FullStack Education Pvt Ltd.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold text-xl mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li>About</li>
            <li>Blog</li>
            <li>Why Accredian</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold text-xl mb-4">
            Contact
          </h3>

          <p>enterprise@accredian.com</p>

          <p className="mt-4">
            4th Floor, 250, Phase IV,
            <br />
            Udyog Vihar,
            <br />
            Gurugram, Haryana
          </p>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-12 pt-8 text-center">
        © 2026 Accredian. All Rights Reserved.
      </div>
    </footer>
  );
}
import { FaInstagram, FaTiktok, FaFacebook, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  const companyLinks = [
    { name: "Tentang Perusahaan", href: "#" },
    { name: "Partnership", href: "#" },
    { name: "Syarat & Ketentuan", href: "#" },
    { name: "Service Level Agreement (SLA)", href: "#" },
    { name: "Terms of Service (TOS)", href: "#" },
    { name: "Privacy Policy", href: "#" },
  ];

  const socialLinks = [
    { name: "Instagram", icon: FaInstagram, href: "#", color: "text-pink-500" },
    { name: "TikTok", icon: FaTiktok, href: "#", color: "text-black" },
    { name: "Facebook", icon: FaFacebook, href: "#", color: "text-blue-600" },
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {/* Left Column - Company Information */}
            <div className="space-y-6">
              {/* Logo */}
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-royal-blue rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">K</span>
                </div>
                <span className="text-xl font-bold text-dark-grey">
                  Kaizen Digital
                </span>
              </div>

              {/* Company Description */}
              <p className="text-light-gray leading-relaxed">
                Kami adalah agensi digital yang mengkhususkan diri dalam
                pengembangan website, aplikasi mobile, dan desain UI/UX. Member
                of PT. Kaizen Digital Indonesia.
              </p>

              {/* Social Media Icons */}
              <div className="flex space-x-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-accent-blue/10 transition-colors duration-300 ${link.color}`}
                  >
                    <link.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Middle Column - Company Links */}
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-dark-grey">
                Informasi Perusahaan
              </h3>
              <ul className="space-y-3">
                {companyLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-light-gray hover:text-royal-blue transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column - Head Office */}
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-dark-grey">Head Office</h3>
              <div className="space-y-3 text-light-gray">
                <p className="leading-relaxed">
                  Jl. Sudirman No. 123, Jakarta Pusat, DKI Jakarta 12345,
                  Indonesia
                </p>
                <div className="space-y-2">
                  <p>Sales 1: +62 812-3456-7890 (John)</p>
                  <p>Sales 2: +62 812-3456-7891 (Sarah)</p>
                  <p>Sales 3: +62 812-3456-7892 (Mike)</p>
                  <p>Sales 4: +62 812-3456-7893 (Lisa)</p>
                </div>
                <p>Mon-Fri 9:00AM - 6:00PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Copyright and CTA */}
        <div className="border-t border-gray-200 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            {/* Copyright */}
            <div className="flex items-center space-x-4">
              <p className="text-light-gray text-sm">
                Copyright © 2025 Kaizen Digital Labs - Jasa Pembuatan Website &
                Aplikasi Mobile
              </p>
            </div>

            {/* CTA Button */}
            <div className="flex flex-col items-center lg:items-end space-y-2">
              <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center space-x-2 shadow-lg">
                <FaWhatsapp className="w-5 h-5" />
                <span>Bikin Website Sekarang</span>
              </button>
              <p className="text-xs text-light-gray text-center lg:text-right">
                Klik Disini Untuk Diskusi Gratis
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

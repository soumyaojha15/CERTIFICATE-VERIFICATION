import Navbar from "../Components/Navbar";
import { FiSearch, FiUpload, FiDownload } from "react-icons/fi";
import { MdVerified, MdSecurity, MdAdminPanelSettings } from "react-icons/md";

const Home = () => {
  return (
    <>
      <Navbar />

      <div className="w-full bg-gray-50 pt-16">

        {/* HERO */}
        <section className="relative bg-linear-to-br from-blue-700 via-indigo-700 to-purple-800 text-white py-28">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
              Internship Certificate
              <span className="block text-yellow-300">
                Verification System
              </span>
            </h1>

            <p className="text-lg md:text-xl opacity-90 mb-10">
              Instantly verify and download your internship certificate
              using a secure Certificate ID.
            </p>

            {/* Search */}
            <div className="bg-white rounded-xl shadow-2xl flex flex-col md:flex-row items-center p-2 max-w-3xl mx-auto">
              <div className="flex items-center w-full px-4 py-3">
                <FiSearch className="text-blue-600 text-xl mr-3" />
                <input
                  type="text"
                  placeholder="Enter Certificate ID"
                  className="w-full outline-none text-gray-700"
                />
              </div>

              <button className="w-full md:w-auto px-8 py-3 bg-linear-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-900 font-bold rounded-lg transition">
                Verify Certificate
              </button>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">
              How It Works
            </h2>
            <p className="text-gray-600">
              Simple, fast, and fully automated verification process
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: <FiSearch />,
                title: "Search Certificate",
                desc: "Enter your unique Certificate ID to retrieve your internship certificate.",
              },
              {
                icon: <MdVerified />,
                title: "Verify Details",
                desc: "Check student name, internship domain, and duration instantly.",
              },
              {
                icon: <FiDownload />,
                title: "Download PDF",
                desc: "Download a secure and printable PDF certificate.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition text-center"
              >
                <div className="text-5xl text-blue-600 mb-4 mx-auto">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section className="bg-white py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-14">
              <h2 className="text-4xl font-bold text-gray-900 mb-3">
                Platform Features
              </h2>
              <p className="text-gray-600">
                Built using MERN stack with security at its core
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Feature
                icon={<MdAdminPanelSettings />}
                title="Admin Management"
                desc="Admins can securely upload bulk student data using Excel files."
              />
              <Feature
                icon={<FiUpload />}
                title="Automatic Certificate Generation"
                desc="Certificates are generated automatically with accurate student details."
              />
              <Feature
                icon={<MdSecurity />}
                title="Secure & Encrypted"
                desc="Encrypted authentication, validation checks, and protected database."
              />
            </div>
          </div>
        </section>

        {/* ADMIN NOTE */}
        <section className="bg-linear-to-r from-indigo-50 to-blue-50 py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h3 className="text-3xl font-bold mb-4">
              Designed for Institutions & Students
            </h3>
            <p className="text-gray-700">
              Institutions can manage certificate issuance efficiently,
              while students enjoy instant, hassle-free verification.
            </p>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="text-center text-gray-400">
            © {new Date().getFullYear()} CertVerify — Secure Certificate Verification
          </div>
        </footer>
      </div>
    </>
  );
};

const Feature = ({ icon, title, desc }) => (
  <div className="bg-gray-50 p-8 rounded-xl shadow hover:shadow-lg transition text-center">
    <div className="text-4xl text-blue-600 mb-4 mx-auto">{icon}</div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-600">{desc}</p>
  </div>
);

export default Home;

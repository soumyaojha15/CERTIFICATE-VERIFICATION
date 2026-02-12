import Navbar from "../Components/Navbar";
import { FaUserShield, FaUsers, FaFileAlt } from "react-icons/fa";
import { MdVerified } from "react-icons/md";

const About = () => {
  return (
    <>
      <Navbar />

      <div className="w-full bg-gray-50">

        {/* HERO SECTION */}
        <section className="bg-linear-to-r from-blue-600 to-indigo-700 text-white py-32 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-20 w-96 h-96 bg-indigo-300 rounded-full blur-3xl"></div>
          </div>

          <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              About <span className="bg-clip-text text-transparent bg-linear-to-r from-yellow-300 to-yellow-100">CertiCheck</span>
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-95">
              CertiCheck is a modern certificate verification platform ensuring trust, authenticity, and transparency in educational and professional credentials.
            </p>
          </div>
        </section>

        {/* ROLES SECTION */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">Roles & Responsibilities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              CertiCheck is designed for both Admins (organizations) and Students (users), each with clear and secure functionalities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Admin */}
            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
              <FaUserShield className="text-6xl text-blue-600 mb-4 mx-auto" />
              <h3 className="text-2xl font-bold mb-4 text-center">ADMIN (College / Organization)</h3>
              <p className="text-gray-700 mb-2 font-semibold">Who they are:</p>
              <p className="text-gray-600 mb-4">The Admin is the person responsible for creating and managing certificates efficiently.</p>

              <p className="text-gray-700 mb-2 font-semibold">What Admin can do:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Login securely with username & password</li>
                <li>Upload student data via Excel file</li>
                <li>Manage all uploaded certificates automatically</li>
                <li>Generate certificates without manual entry</li>
                <li>View and verify uploaded data</li>
                <li>Ensure security: only admins can modify certificate data</li>
              </ul>
            </div>

            {/* Student */}
            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
              <FaUsers className="text-6xl text-green-600 mb-4 mx-auto" />
              <h3 className="text-2xl font-bold mb-4 text-center">STUDENT / USER</h3>
              <p className="text-gray-700 mb-2 font-semibold">Who they are:</p>
              <p className="text-gray-600 mb-4">Students only check and download their certificates.</p>

              <p className="text-gray-700 mb-2 font-semibold">What Students can do:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Search for certificate using Certificate ID</li>
                <li>Verify certificate authenticity</li>
                <li>View certificate details (name, domain, dates)</li>
                <li>Download PDF certificate for printing or sharing</li>
                <li>No access to edit or upload data</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECURITY SECTION */}
        <section className="bg-gray-100 py-20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <MdVerified className="text-6xl text-purple-600 mb-6 mx-auto" />
            <h2 className="text-4xl font-bold text-gray-900 mb-4">SECURITY</h2>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Behind the scenes, CertiCheck ensures full security: only admins can upload or modify certificates, student data is protected, and all certificate verifications are tamper-proof and fully auditable.
            </p>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-20 bg-linear-to-r from-blue-600 to-indigo-700 text-white text-center">
          <h2 className="text-4xl font-bold mb-6">Start Verifying Certificates Today</h2>
          <p className="mb-8 max-w-2xl mx-auto">
            Join thousands of professionals and institutions who trust CertiCheck for secure verification.
          </p>
          <a
            href="/signup"
            className="inline-block bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-xl shadow-lg transition-all duration-300"
          >
            Get Started
          </a>
        </section>

      </div>
    </>
  );
};

export default About;

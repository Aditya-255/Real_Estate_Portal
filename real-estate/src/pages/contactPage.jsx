import ContactCards from "../components/contact_us/ContactCards";
import ContactForm from "../components/contact_us/ContactForm";
import ContactHero from "../components/contact_us/ContactHero";
import ContactInfo from "../components/contact_us/ContactInfo";
import ContactMap from "../components/contact_us/ContactMap";


const ContactPage = () => {
  return (
    <div className="bg-[#f4faf8] min-h-screen" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <ContactHero />
      <ContactCards />

      {/* Form + Info Section */}
      <section className="px-4 bg-[#f4faf8]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
          <div className="lg:col-span-1">
            <ContactInfo />
          </div>
        </div>
      </section>

      <ContactMap />
    </div>
  );
};

export default ContactPage;
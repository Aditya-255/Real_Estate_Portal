const ContactMap = () => {
  return (
    <section id="map" className="py-10 px-4 pb-12 bg-[#f4faf8]">
      <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-md border border-gray-100">

        <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d29546.56638406819!2d70.8981847!3d22.227904!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959b4a660019ee9%3A0x3d6254f36ed0e794!2sRK%20University%20Main%20Campus!5e0!3m2!1sen!2sin!4v1773234280970!5m2!1sen!2sin" 
        width="100%" 
        height="390" 
        style={{ border: 0 }} 
        allowfullscreen="" 
        loading="lazy" 
        referrerpolicy="no-referrer-when-downgrade" />
      
      </div>
    </section>
  );
};

export default ContactMap;
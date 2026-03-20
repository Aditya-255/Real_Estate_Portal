const ContactOwner = ({ owner }) => {

  return (
    <div className="scard sticky-side">

      <div className="scard-title">
        <i className="fas fa-user-circle"></i> Contact Owner
      </div>

      {/* Owner Box */}
      <div className="owner-box">

        <img
          src={owner.avatar}
          alt={owner.name}
          className="owner-avatar"
        />

        <div className="owner-info">

          <div className="owner-name">
            {owner.name}
          </div>

          <div className="owner-contact">
            <i className="fas fa-envelope"></i>
            {owner.email}
          </div>

          <div className="owner-contact">
            <i className="fas fa-phone"></i>
            {owner.phone}
          </div>

        </div>

      </div>

      {/* Message */}
      <div className="form-label">
        <i className="fas fa-comment-dots"></i> Your Message
      </div>

      <textarea
        className="form-control"
        rows="4"
        placeholder="Write your message here..."
      />

      <button className="btn-send">
        <i className="fas fa-paper-plane"></i> Send Message
      </button>

    </div>
  );
};

export default ContactOwner;
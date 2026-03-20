const BasicInfo = ({ register }) => {
  return (
    <div className="scard fu fu2">

      <div className="scard-title">
        <i className="fas fa-home"></i> Basic Information
      </div>

      <div className="mb-3">

        <label className="form-label">
          Property Title
        </label>

        <input
          type="text"
          className="form-control"
          placeholder="e.g. 2 BHK Flat in Navrangpura"
          {...register("title")}
        />

      </div>

      <div className="row g-3 mb-3">

        <div className="col-md-6">

          <label className="form-label">Purpose</label>

          <select
            className="form-select"
            {...register("purpose")}
          >
            <option value="">Select Purpose</option>
            <option value="sale">SALE</option>
            <option value="rent">RENT</option>
          </select>

        </div>

        <div className="col-md-6">

          <label className="form-label">Property Type</label>

          <select
            className="form-select"
            {...register("type")}
          >
            <option value="">Select Type</option>
            <option>Flat</option>
            <option>House</option>
            <option>Villa</option>
            <option>Plot</option>
          </select>

        </div>

      </div>

      <div className="mb-0">

        <label className="form-label">
          Price (₹)
        </label>

        <input
          type="number"
          className="form-control"
          placeholder="Enter amount"
          {...register("price")}
        />

        <div className="form-text">
          <i className="fas fa-info-circle me-1"></i>
          For Rent → Monthly amount | For Sale → Total amount
        </div>

      </div>

    </div>
  );
};

export default BasicInfo;
const BasicInfo = ({ register }) => {
  return (
    <div className="scard">

      <div className="scard-title">
        <i className="fas fa-home"></i> Basic Information
      </div>

      <div className="mb-3">
        <label className="form-label">Property Title</label>
        <input
          className="form-control"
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
            <option value="">Select</option>
            <option>SALE</option>
            <option>RENT</option>
          </select>
        </div>

        <div className="col-md-6">
          <label className="form-label">Property Type</label>

          <select
            className="form-select"
            {...register("type")}
          >
            <option value="">Select</option>
            <option>Flat</option>
            <option>House</option>
            <option>Villa</option>
            <option>Plot</option>
          </select>
        </div>

      </div>

      <label className="form-label">Price</label>

      <input
        type="number"
        className="form-control"
        {...register("price")}
      />

    </div>
  );
};

export default BasicInfo;
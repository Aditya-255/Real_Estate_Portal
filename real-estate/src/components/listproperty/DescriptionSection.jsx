const DescriptionSection = ({ register }) => {
  return (
    <div className="scard">

      <div className="scard-title">
        <i className="fas fa-align-left"></i> Description
      </div>

      <textarea
        rows="4"
        className="form-control"
        {...register("description")}
      ></textarea>

    </div>
  );
};

export default DescriptionSection;
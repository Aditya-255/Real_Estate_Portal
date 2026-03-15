const DescriptionSection = ({ register }) => {
  return (
    <div className="scard fu fu5">

      <div className="scard-title">
        <i className="fas fa-align-left"></i> Description
      </div>

      <textarea
        className="form-control"
        rows="4"
        placeholder="Describe your property — highlights, surroundings, special features..."
        {...register("description")}
      />

    </div>
  );
};

export default DescriptionSection;
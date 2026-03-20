function InputField({
  icon,
  type,
  placeholder,
  register,
  error
}) {
  return (
    <div>
      <div className="form-input-wrapper">
        <i className={`fas ${icon} form-input-icon`}></i>

        <input
          type={type}
          className={`form-input ${error ? "input-error" : ""}`}
          placeholder={placeholder}
          {...register}
        />
      </div>

      {error && (
        <small className="text-danger">
          {error.message}
        </small>
      )}
    </div>
  );
}

export default InputField;
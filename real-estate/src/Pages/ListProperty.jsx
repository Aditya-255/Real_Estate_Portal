import { useForm } from "react-hook-form";
import "../assets/css/ListProperty.css";

import BasicInfo from "../components/listproperty/BasicInfo";
import LocationSection from "../components/listproperty/LocationSection";
import PropertyDetails from "../components/listproperty/PropertyDetails";
import DescriptionSection from "../components/listproperty/DescriptionSection";
import ImageUpload from "../components/listproperty/ImageUpload";
import SubmitButton from "../components/listproperty/SubmitButton";

const ListProperty = () => {

  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div style={{background:"#f8f9fa",minHeight:"100vh"}}>

      <div className="container py-4" style={{ maxWidth: "860px" }}>

        <div className="page-head">
          <button className="back-btn" onClick={() => window.history.back()}>
            <i className="fas fa-arrow-left"></i>
          </button>

          <div>
            <h1>List Your Property</h1>
            <p>Fill in the details below to post your property listing</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>

          <BasicInfo register={register}/>
          <LocationSection register={register}/>
          <PropertyDetails register={register}/>
          <DescriptionSection register={register}/>
          <ImageUpload/>
          <SubmitButton/>

        </form>

      </div>
    </div>
  );
};

export default ListProperty;
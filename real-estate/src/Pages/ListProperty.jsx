import { useForm } from "react-hook-form";
import BasicInfo from "../components/listproperty/BasicInfo";
import LocationSection from "../components/listproperty/LocationSection";
import PropertyDetails from "../components/listproperty/PropertyDetails";
import DescriptionSection from "../components/listproperty/DescriptionSection";
import ImageUpload from "../components/listproperty/ImageUpload";
import SubmitButton from "../components/listproperty/SubmitButton";

const ListProperty = () => {
  const { register, handleSubmit } = useForm();
  const onSubmit = (data) => { console.log(data); };

  return (
    <div style={{ background: "#f8f9fa", minHeight: "100vh" }}>
      <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }`}</style>
      <div className="py-4 px-4 mx-auto" style={{ maxWidth: "860px" }}>

        {/* page-head */}
        <div className="flex items-center gap-[14px] mb-7">
          <button
            onClick={() => window.history.back()}
            className="w-10 h-10 rounded-full border-none bg-white shadow-[0_3px_12px_rgba(0,0,0,0.1)] grid place-items-center cursor-pointer flex-shrink-0 transition-[box-shadow,transform] duration-200 hover:-translate-x-0.5 hover:shadow-[0_5px_16px_rgba(0,0,0,0.14)]"
          >
            <i className="fas fa-arrow-left text-[#10ac84] text-[0.95rem]"></i>
          </button>
          <div>
            <h1 className="font-['Poppins'] text-2xl font-bold text-[#2d3436] m-0">List Your Property</h1>
            <p className="font-['Poppins'] text-[13px] text-[#636e72] m-0">Fill in the details below to post your property listing</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <BasicInfo register={register} />
          <LocationSection register={register} />
          <PropertyDetails register={register} />
          <DescriptionSection register={register} />
          <ImageUpload />
          <SubmitButton />
        </form>

      </div>
    </div>
  );
};

export default ListProperty;
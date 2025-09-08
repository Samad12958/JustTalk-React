import { useState } from "react";
import { CheckCircle, AlertCircle } from "lucide-react"; 
import { useRegion } from  "../../context/RegionContext"

export default function Section2() {
  const {region} = useRegion();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    city: "",
    reason: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Please enter your full name.";
    if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Please enter a valid email address.";
    if (!/^\d{10}$/.test(formData.contact))
      newErrors.contact = "Please enter a 10–digit contact number.";
    if (!formData.city.trim()) newErrors.city = "Please enter your city.";
    if (!formData.reason) newErrors.reason = "Please select a reason.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
    validate();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
        setFormData({
            name:"",
            email :"",
            contact:"",
            city:"",
            reason:""
        })
      alert("Form submitted successfully!");
    }
  };

  const inputClass = (field) => {
    if (!touched[field]) return "border-gray-400";
    if (errors[field]) return "border-red-500 focus:border-red-500";
    return "border-green-500 focus:border-green-500";
  };

  const renderIcon = (field) => {
    if (!touched[field]) return null;
    if (errors[field])
      return <AlertCircle className="absolute right-2 top-3 text-red-500 w-5 h-5" />;
    return <CheckCircle className="absolute right-2 top-3 text-green-500 w-5 h-5" />;
  };

  return (
    <section className="bg-gradient-to-r from-[#F0F9F7] to-[#F9F2E0] w-full min-h-[90vh] flex items-center py-12">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left Side - Image */}
        <div className="flex justify-center lg:justify-end">
          <img
            src={ region === "india" ? "https://justtawk.com/images/img-06.jpeg" : "https://justtawk.com/ae/images/contact-01.png"}
            alt="Office"
            className="rounded-lg shadow-md w-full max-w-lg object-cover"
          />
        </div>

        {/* Right Side - Contact Form */}
        <div className="bg-transparent w-full max-w-xl">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-medium text-[#332C5C] mb-2">
            Contact Form
          </h2>
          <p className="text-[#332C5C] mb-8">
            Fill out the form below, and we’ll get back to you as soon as
            possible.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div className="relative col-span-1">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                onBlur={() => handleBlur("name")}
                className={`w-full border-b bg-transparent py-3 px-3 focus:outline-none ${inputClass(
                  "name"
                )}`}
              />
              {renderIcon("name")}
              {touched.name && errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div className="relative col-span-1">
              <input
                type="email"
                name="email"
                placeholder="Enter Email Address"
                value={formData.email}
                onChange={handleChange}
                onBlur={() => handleBlur("email")}
                className={`w-full border-b bg-transparent py-3 px-3 focus:outline-none ${inputClass(
                  "email"
                )}`}
              />
              {renderIcon("email")}
              {touched.email && errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Contact No */}
            <div className="relative col-span-1">
              <input
                type="text"
                name="contact"
                placeholder="Enter Contact No"
                value={formData.contact}
                onChange={handleChange}
                onBlur={() => handleBlur("contact")}
                className={`w-full border-b bg-transparent py-3 px-3 focus:outline-none ${inputClass(
                  "contact"
                )}`}
              />
              {renderIcon("contact")}
              {touched.contact && errors.contact && (
                <p className="text-red-500 text-sm mt-1">{errors.contact}</p>
              )}
            </div>

            {/* City */}
            <div className="relative col-span-1">
              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                onBlur={() => handleBlur("city")}
                className={`w-full border-b bg-transparent py-3 px-3 focus:outline-none ${inputClass(
                  "city"
                )}`}
              />
              {renderIcon("city")}
              {touched.city && errors.city && (
                <p className="text-red-500 text-sm mt-1">{errors.city}</p>
              )}
            </div>

            {/* Select Reason */}
            <div className="relative col-span-2">
              <select
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                onBlur={() => handleBlur("reason")}
                className={`w-full border-b bg-transparent py-3 px-3 focus:outline-none ${inputClass(
                  "reason"
                )}`}
              >
                <option value="">Select Reason</option>
                <option value="query">Query</option>
                <option value="support">Support</option>
                <option value="feedback">Feedback</option>
              </select>
              {renderIcon("reason")}
              {touched.reason && errors.reason && (
                <p className="text-red-500 text-sm mt-1">{errors.reason}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="col-span-2 mt-4">
              <button
                type="submit"
                className="bg-[#F78A1D] text-white font-semibold px-8 py-2 rounded-full hover:bg-orange-600 transition-colors"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";

type SchoolFormInputs = {
  name: string;
  address: string;
  city: string;
  state: string;
  contact: string;
  email_id: string;
  image: FileList;
};

export default function AddSchool({ onAdded }: { onAdded?: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SchoolFormInputs>();

  const [preview, setPreview] = useState<string | null>(null);

  const onSubmit = async (data: SchoolFormInputs) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("address", data.address);
    formData.append("city", data.city);
    formData.append("state", data.state);
    formData.append("contact", data.contact);
    formData.append("email_id", data.email_id);
    formData.append("image", data.image[0]);

    try {
      const res = await fetch("/api/schools/add", {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        alert("✅ School added successfully!");
        reset();
        setPreview(null);
        onAdded?.();
      } else {
        alert("❌ Error while adding school");
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Something went wrong!");
    }
  };

  return (
    <div className="p-6 flex justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-6 border"
      >
        <h1 className="text-3xl font-bold text-center">🏫 Add New School</h1>

        {/* Name */}
        <div>
          <label>School Name</label>
          <input
            {...register("name", { required: "Name is required" })}
            className="w-full border p-2 rounded"
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </div>

        {/* Address */}
        <div>
          <label>Address</label>
          <input
            {...register("address", { required: "Address is required" })}
            className="w-full border p-2 rounded"
          />
          {errors.address && <p className="text-red-500">{errors.address.message}</p>}
        </div>

        {/* City */}
        <div>
          <label>City</label>
          <input
            {...register("city", { required: "City is required" })}
            className="w-full border p-2 rounded"
          />
          {errors.city && <p className="text-red-500">{errors.city.message}</p>}
        </div>

        {/* State */}
        <div>
          <label>State</label>
          <input
            {...register("state", { required: "State is required" })}
            className="w-full border p-2 rounded"
          />
          {errors.state && <p className="text-red-500">{errors.state.message}</p>}
        </div>

        {/* Contact */}
        <div>
          <label>Contact</label>
          <input
            type="tel"
            {...register("contact", {
              required: "Contact is required",
              pattern: { value: /^[0-9]{10}$/, message: "Must be 10 digits" },
            })}
            className="w-full border p-2 rounded"
          />
          {errors.contact && <p className="text-red-500">{errors.contact.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label>Email</label>
          <input
            type="email"
            {...register("email_id", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email",
              },
            })}
            className="w-full border p-2 rounded"
          />
          {errors.email_id && <p className="text-red-500">{errors.email_id.message}</p>}
        </div>

        {/* Image Upload */}
        <div>
          <label>Upload Image</label>
          <input
            type="file"
            accept="image/*"
            {...register("image", { required: "Image is required" })}
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setPreview(URL.createObjectURL(e.target.files[0]));
              }
            }}
          />
          {errors.image && <p className="text-red-500">{errors.image.message}</p>}
          {preview && <img src={preview} alt="Preview" className="w-32 h-32 mt-2" />}
        </div>

        <button
          type="submit"
          className="bg-pink-500 text-white px-4 py-2 rounded w-full"
        >
          ➕ Add School
        </button>
      </form>
    </div>
  );
}

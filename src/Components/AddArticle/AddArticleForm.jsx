import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import UseAxios from "../../Hooks/UseAxios";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Swal from "sweetalert2";

const tagOptions = [
  { value: "Politics", label: "Politics" },
  { value: "Business", label: "Business" },
  { value: "Technology", label: "Technology" },
  { value: "Sports", label: "Sports" },
  { value: "Entertainment", label: "Entertainment" },
];

const AddArticleForm = () => {
  const { axiosInstance } = UseAxios();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm();

  // Fetch publishers
  const { data: publishers = [] } = useQuery({
    queryKey: ["publishers"],
    queryFn: async () => {
      const res = await axiosInstance.get("/publishers");
      return res.data;
    },
  });

  const onSubmit = async (data) => {
    try {
      // Upload image to imgbb
      const formData = new FormData();
      formData.append("image", data.image[0]);

      const res = await axios.post(
      `https://api.imgbb.com/1/upload?key=${
        import.meta.env.VITE_image_upload_key
      }`,
      formData
    );

      const imageUrl = res.data.data.url;

      const newArticle = {
        title: data.title,
        description: data.description,
        publisher: data.publisher,
        tags: data.tags.map((tag) => tag.value),
        imageUrl: imageUrl,
        views: 0,
        status: "pending",
        date: new Date().toISOString(),
      };

      const postRes = await axiosInstance.post("/articles", newArticle);

      if (postRes.data.insertedId) {
        Swal.fire("Success!", "Article submitted for approval.", "success");
        reset();
      }
    } catch (error) {
      Swal.fire("Error", "Something went wrong.", "error");
      console.error(error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4 text-[#03373D]">Submit New Article</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* Title */}
        <div>
          <label className="font-medium">Title</label>
          <input
            {...register("title", { required: true })}
            className="input input-bordered w-full"
            placeholder="Enter article title"
          />
          {errors.title && <p className="text-red-500 text-sm">Title is required</p>}
        </div>

        {/* Publisher */}
        <div>
          <label className="font-medium">Publisher</label>
          <select {...register("publisher", { required: true })} className="select select-bordered w-full">
            <option value="">Select publisher</option>
            {publishers.map((p) => (
              <option key={p._id} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
          {errors.publisher && <p className="text-red-500 text-sm">Publisher is required</p>}
        </div>

        {/* Tags (Multi-select) */}
        <div>
          <label className="font-medium">Tags</label>
          <Controller
            name="tags"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Select
                {...field}
                isMulti
                options={tagOptions}
                className="react-select-container"
                classNamePrefix="react-select"
              />
            )}
          />
          {errors.tags && <p className="text-red-500 text-sm">At least one tag is required</p>}
        </div>

        {/* Image */}
        <div>
          <label className="font-medium">Image</label>
          <input
            type="file"
            accept="image/*"
            {...register("image", { required: true })}
            className="file-input file-input-bordered w-full"
          />
          {errors.image && <p className="text-red-500 text-sm">Image is required</p>}
        </div>

        {/* Description */}
        <div>
          <label className="font-medium">Description</label>
          <textarea
            {...register("description", { required: true })}
            className="textarea textarea-bordered w-full"
            rows="4"
            placeholder="Enter article description"
          ></textarea>
          {errors.description && <p className="text-red-500 text-sm">Description is required</p>}
        </div>

        {/* Submit Button */}
        <button type="submit" className="btn btn-primary w-full">
          Submit Article
        </button>
      </form>
    </div>
  );
};

export default AddArticleForm;

import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css"
import { useAddReview } from "../../hooks/useRating";


export default function RatingForm({ setOpenModal, user, productId , refetch }) {
  const { submitReview, louding } = useAddReview(user?.documentId, productId , refetch );
  const initialSchema = Yup.object({
    rating: Yup.number()
      .min(1, "Rating Is Required")
      .required("Rating Is Required !"),
    comment: Yup.string()
      .min(3, "Min 3 characters")
      .max(150, "Max 150 characters")
      .required("Send us something I can't send Empty comment"),
  });
  return (
    <div>
      <Formik
        onSubmit={async (values, { resetForm }) => {
          submitReview(values);
          resetForm();
          setOpenModal(false);
        }}
        initialValues={{ rating: 0, comment: "" }}
        validationSchema={initialSchema}
      >
        {({ setFieldValue, values }) => (
          <Form className="flex flex-col gap-5">
            {/* Rating Stars */}
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-white dark:text-lark-font">
                Rate This Product *
              </span>
              <Rating
  value={values.rating}
  onChange={(val) => setFieldValue("rating", val)}
  style={{ maxWidth: 160 }}
/>
              <ErrorMessage
                name="rating"
                component="span"
                className="text-lightt text-xs"
              />
            </div>
           
            {/* Content */}
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-white dark:text-lark-font">
                Write Review *
              </span>
              <div className="relative">
                <Field
                  as="textarea"
                  name="comment"
                  maxLength={150}
                  rows={4}
                  className="w-full px-4 py-3 border dark:border-dark-color-icon border-whitee/90 rounded-xl text-sm focus:outline-none dark:focus:border-dark-color-icon focus:border-lightt resize-none"
                />
                <span className="absolute bottom-2 right-3 text-xs text-white dark:text-lark-font">
                  {values.comment.length} / 150
                </span>
              </div>
              <ErrorMessage
                name="comment"
                component="span"
                className="text-lightt text-xs"
              />
            </div>
            {/* Submit */}
            <button
              type="submit"
              disabled={louding}
              className="w-full h-12 bg-lightt hover:bg-[#8e3040] text-white dark:bg-dark-color-icon dark:text-dark-color dark:hover:bg-dark-color-icon/20 font-bold rounded-xl transition duration-150"
            >
              {louding ? "Sending..." : "Add Your Review"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}

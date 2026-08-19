import { X } from "lucide-react";
import { useDarkMode } from "../../Store/store";
import { useAuthStore } from "../../Store/authStore";
import RatingForm from "./RatingForm";
import LoginForm from "./LoginForm";

export default function RatingModule({ setOpenModal, productId, refetch }) {
  const { user, isLoggedIn } = useAuthStore();
  const { value: isDark } = useDarkMode();

  const handleClose = (event) => {
    event.stopPropagation();
    setOpenModal(false);
  };

  return (
    <div
      onClick={handleClose}
      className="w-full h-full flex justify-center items-center inset-0 z-40 bg-black/80 fixed p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`${
          isDark
            ? "bg-dark-color"
            : "bg-linear-to-br from-lightt via-[#ae5863] to-[#a35a63]"
        } w-full max-w-[500px] rounded-2xl relative flex flex-col items-center p-6 overflow-y-auto max-h-[90vh]`}
      >
        {/* Header */}
        <div className="w-full flex justify-between items-center">
          <p className="font-semibold text-xl text-white">Add Review</p>
          <button
            onClick={() => setOpenModal(false)}
            className="w-8 h-8 text-white flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="w-full h-px bg-white/30 my-4"></div>

        <div className="w-full">
          {/* Form */}
          {setOpenModal && isLoggedIn ? (
            <RatingForm
              refetch={refetch}
              setOpenModal={setOpenModal}
              productId={productId}
              user={user}
            />
          ) : (
            <LoginForm />
          )}
        </div>
      </div>
    </div>
  );
}

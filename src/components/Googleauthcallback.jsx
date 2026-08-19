import useGoogleAuth from "../hooks/UseGoogleAuth";

export default function GoogleAuthCallback() {
  useGoogleAuth();
  return (
    <div className="w-full h-screen flex justify-center items-center bg-whitee dark:bg-dark-color">
      <p className="text-xl font-semibold text-[#69822e] dark:text-whitee">
        Signing you in...
      </p>
    </div>
  );
}
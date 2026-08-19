import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ShopRepo } from "../Api/ShopRepo";
import toast from "react-hot-toast";
import { useAuthStore } from "../Store/authStore";

export default function useGoogleAuth() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { setAuth } = useAuthStore();
  const [loading, setLoading] = useState(false);

  const loginWithGoogle = () => {
    window.location.href = "http://localhost:1338/api/connect/google";
  };

  const handleGoogleCallback = async () => {
    const accessToken = params.get("access_token");
    const oauthError = params.get("error");

    // لو المستخدم رفض الصلاحية أو حصل خطأ من جوجل نفسه
    if (oauthError) {
      toast.error("Google login failed, please try again");
      return;
    }

    // لو مفيش access_token في الرابط أصلاً، معناها احنا مش في حالة callback
    if (!accessToken) return;

    setLoading(true);
    try {
      // بنبعت الـ access_token ده للباك إند بتاعنا، وهو اللي بيتحقق منه
      // مع جوجل ويرجعلنا الـ JWT الحقيقي + بيانات اليوزر
      const res = await ShopRepo.Google_Callback(accessToken);

      // بالظبط زي ما بيحصل في useLogin، بنحفظ الاعتماد في الـ store
      setAuth(res.user, res.jwt, true);

      toast.success("Welcome " + res.user.username);

      // بنشيل الـ query params من الرابط عشان ميتكررش المنطق لو حصل refresh
      navigate("/", { replace: true });
    } catch (err) {
      console.log(err);
      toast.error(
        err.response?.data?.error?.message || "Google login failed"
      );
      navigate("/login", { replace: true });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // بيتنفذ بس لو فيه access_token أو error في الرابط
    if (params.get("access_token") || params.get("error")) {
      handleGoogleCallback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { loginWithGoogle, loading };
}
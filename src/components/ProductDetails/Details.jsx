import { PiHeartFill, PiHeartThin } from "react-icons/pi";
import AddToCardButton from "../AddToCardButton";
import NotifyMeButton from "../NotifyMeButton";
import { ApiUrl, useDarkMode, useWichListModal } from "../../Store/store";
import { useProductReviews } from "../../hooks/useRating";
import { Rating } from "@smastrom/react-rating";
import toast from "react-hot-toast";

export default function Details({
  productDetail,
  selectImg,
  setSelectImg,
  loading,
  handleBack,
  reviews,
  average,
}) {
  const { value: isDark } = useDarkMode();
const {addToWichList , removeFromWichList , products} = useWichListModal()
  const buildImageUrl = (img) => {
    if (!img) return null; // لو مفيش صورة
    const urlPath = img.url; // على طول من الكائن
    if (!urlPath) return null;

    // لو الرابط كامل (http) رجعه زي ما هو
    if (urlPath.startsWith("http")) return urlPath;

    // ضيف الـ domainApi على بداية الرابط
    return ApiUrl.replace(/\/$/, "") + urlPath;
  };

  return (
    <section className=" w-full flex flex-col items-center p-2">
      <div className=" container w-full h-full p-3 flex flex-col lg:flex-row justify-center gap-6 lg:gap-4 xl:gap-8 items-center">
        <div className="flex-col lg:flex-row-reverse flex justify-center gap-6 lg:gap-3 xl:gap-6 items-center">
          <div className="relative rounded-xl w-full lg:w-[480px] xl:w-[600px] md:pb-0 max-w-full aspect-square overflow-hidden">
            <img
              src={selectImg ? buildImageUrl(selectImg) : "not found"}
              alt="Product Image"
              loading="lazy"
              decoding="async"
              data-nimg="fill"
              className="relative w-full object-cover"
            />
          </div>

          <div className="  flex flex-row lg:flex-col items-center gap-3 lg:gap-3 xl:gap-6">
            {productDetail.img &&
              productDetail.img.map((img) => (
                <div
                  key={img.id}
                  onClick={() => setSelectImg(img)}
                  className="w-[50px] h-[50px] lg:w-[55px] lg:h-[55px] xl:w-[100px] xl:h-[100px] rounded-xl"
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    src={buildImageUrl(img) || "Not Found"}
                    alt="product image"
                    className="w-full h-full rounded-xl object-cover"
                  />
                </div>
              ))}
          </div>
        </div>

        <div className="w-full dark:bg-dark-color md:w-[650px] lg:w-[340px] xl:w-[650px] lg:min-h-[500px] xl:min-h-[600px] rounded-xl">
          <div className="lg:pl-3 lg:p-5 xl:pl-6 xl:p-10 w-full h-full flex flex-col gap-3 items-start ">
            <div className="">
              {productDetail.isAvailable === true ? (
                <div className="flex items-center gap-0.5 md:gap-1 xl:gap-1.5 rounded-lg bg-[#E6FDE0] px-2 md:px-2.5 xl:px-2.5 py-0.5 text-[#1a491d]">
                  <span className="h-1.5 w-1.5 xl:w-2 xl:h-2 hidden md:block rounded-full bg-[#2e7d32]"></span>
                  <span className="text-[7px] md:text-[9px] xl:text-[14px] font-simibold md:font-bold">
                    Available
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-0.5 md:gap-1 xl:gap-1.5 rounded-lg bg-[#d32f2f] px-2 md:px-2.5 xl:px-2.5 py-0.5 text-white">
                  <span className="h-1.5 w-1.5 xl:w-2 xl:h-2 hidden md:block rounded-full bg-white"></span>
                  <span className="text-[7px] md:text-[8px] xl:text-[14px] font-semibold md:font-bold">
                    Out Of Stock
                  </span>
                </div>
              )}
            </div>

            <div className="flex w-full items-start justify-between">
              <h2
                className={`${isDark ? `gradient-short-text` : `text-lightt`} text-[30px] md:text-2xl font-semibold font-roboto lg:text-3xl xl:text-6xl max-w-[200px] md:max-w-[520px] lg:max-w-[260px] xl:max-w-[520px]`}
              >
                {productDetail.name}
              </h2>

              {products.some((p) => p.documentId === productDetail.documentId,) ? (
                <PiHeartFill
                  onClick={() => {removeFromWichList(productDetail.documentId);
                     if (isDark) {
                  toast("Removed Successfully !", {
                    style: {
                      borderRadius: "10px",
                      // background: '#22203A',
                      background:
                        "linear-gradient(90deg, #ff66c4 0%, #ff93d5 45%,#ffe375 100%)",
                      color: "#fff",
                      fontWeight: "700",
                      fontSize: "14px",
                      letterSpacing: "0.5px",
                    },
                  });
                } else {
                  toast("Removed Successfully!", {
                    style: {
                      borderRadius: "10px",
                      background: "#fff8f0",
                      color: "#a93b4b",
                      fontWeight: "700",
                      fontSize: "14px",
                      letterSpacing: "0.5px",
                    },
                  });
                }
                  }}
                  className="text-lightt  p-1 font-bold
                            dark:bg-linear-to-r dark:text-[#ffade0] dark:from-[#ffade0] 
                           dark:to-[#ffe375] dark:bg-clip-text rounded-full text-2xl md:text-4xl lg:text-3xl xl:text-4xl cursor-pointer"
                />
              ) : (
                <PiHeartThin
                  onClick={() => {addToWichList(productDetail);
                     if (isDark) {
                  toast("Added Successfully !", {
                    style: {
                      borderRadius: "10px",
                      // background: '#22203A',
                      background:
                        "linear-gradient(90deg, #ff66c4 0%, #ff93d5 45%,#ffe375 100%)",
                      color: "#fff",
                      fontWeight: "700",
                      fontSize: "14px",
                      letterSpacing: "0.5px",
                    },
                  });
                } else {
                  toast("Added Successfully!", {
                    style: {
                      borderRadius: "10px",
                      background: "#fff8f0",
                      color: "#a93b4b",
                      fontWeight: "700",
                      fontSize: "14px",
                      letterSpacing: "0.5px",
                    },
                  });
                }
                  }}
                  className=" text-lightt p-1 font-bold
               dark:bg-lark-color dark:text-[#e4e3cf] rounded-full text-2xl md:text-4xl lg:text-3xl xl:text-4xl cursor-pointer
             transition-all duration-300 
              hover:scale-110 hover:drop-shadow-[0_0_12px_#d22841] dark:hover:drop-shadow-[0_0_12px_#FF66C4]"
                />
              )}
            </div>
            <div className="flex items-center gap-2">
              <Rating
                value={Number(average)}
                readOnly
                style={{ maxWidth: 120 }}
              />
              <span className="text-sm font-semibold text-lightt dark:text-lark-font">
                {average} ({reviews.length} reviews)
              </span>
            </div>
            <div className="flex flex-col gap-5 ">
              <div className="flex gap-4 text-[10px] xl:text-[15px] text-[#762b36] dark:text-lark-font font-semibold">
                {[productDetail?.size, productDetail?.flavor]
                  .filter(Boolean)
                  .join(" | ")}
              </div>
              <p className="w-full lg:w-[300px] xl:w-[520px] text-[10px] xl:text-[15px] font-semibold dark:text-dark-font text-[#43161d]">
                {productDetail.description}
              </p>
            </div>
            <div className="dark:bg-linear-to-r m-0 lg:m-2 dark:from-[#ff87d1] rounded-4xl dark:to-[#ffe168] w-full lg:w-3/4 h-0.5 bg-lightt/50"></div>
            <div className="w-full lg:w-3/4 lg:p-3 flex-col flex gap-8">
              <p className="text-[#000000] dark:text-lark-font font-semibold text-2xl lg:text-3xl xl:text-4xl">
                {productDetail.price} EGP
              </p>
              {productDetail.isAvailable ? (
                <AddToCardButton el={productDetail} />
              ) : (
                <NotifyMeButton />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
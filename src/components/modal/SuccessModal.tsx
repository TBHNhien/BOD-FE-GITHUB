import { useEffect } from "react";
import Lottie from "lottie-react";
import successAnimation from "@/public/images/animation/success.json";

type Props = {
  open: boolean;
  onClose: () => void;
  title?: string;
  subTitle?: string;
  textButton?: string;
  widthIcon?: number;
  heightIcon?: number;
};

export default function SuccessModal(props: Props) {
  const { open, onClose, title, subTitle, textButton, widthIcon=150, heightIcon=150 } = props;
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div 
            className="absolute inset-0 bg-black/10"
            onClick={onClose}
        />
        <div 
            className="relative z-10 bg-white shadow-xl rounded-lg p-6 w-full max-w-xl animated-in fade-in-90"
            onClick={(e) => e.stopPropagation()}
        >
            <div className="text-center">
                <Lottie 
                    animationData={successAnimation}
                    loop={false}
                    autoPlay
                    style={{ height: heightIcon, width: widthIcon, margin: "0 auto" }}
                />
                <h2 className="text-xl font-bold mt-4">
                    {title ?? "Thank You!"}
                </h2>
                {
                    subTitle && (
                        <p className="text-muted-foreground mt-2">
                            {subTitle}
                        </p>
                    )
                }
                <button
                    onClick={onClose}
                    className="mt-6 bg-[#F97316] text-white px-4 py-2 rounded"
                >
                    { textButton ?? "Close" }
                </button>
            </div>
        </div>
    </div>
  );
}

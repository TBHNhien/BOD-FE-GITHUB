"use client";

import './style.css'

interface Props {
  visible?: boolean;
  text?: string;
}
export default function SpinLoader({
    visible = true,
    text = "Loading...",
}: Props) {
    if (!visible) 
        return null;
    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/60 backdrop-blur-md">
            <div className="flex flex-col items-center gap-5">
                <div className="relative flex h-20 w-20 items-center justify-center">
                <div className="absolute h-20 w-20 rounded-full bg-[#EB5E25]/10 blur-2xl" />
                <div className="absolute h-10 w-10 rounded-full border border-[#EB5E25]/15 bg-white/40 backdrop-blur-sm" />
                <div className="loader-orbit absolute inset-0">
                    <span className="loader-dot loader-dot-1" />
                    <span className="loader-dot loader-dot-2" />
                    <span className="loader-dot loader-dot-3" />
                </div>
                </div>
                <p className="text-sm font-medium tracking-[0.18em] text-[#EB5E25]/80 uppercase">
                    {text}
                </p>
            </div>
        </div>
    );
}
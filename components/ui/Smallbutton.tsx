"use client";

import  Link  from "next/link";
import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
 
  disabled?: boolean;
  icon?: React.ReactNode;
  label?: string;
  
  
}

export default function Smallbutton({
  children,
  variant = "primary",
  label,
  icon,
  disabled = false,
  
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "w-8 h-8  flex items-center justify-center overflow-hidden rounded-lg font-medium transition-all  disabled:opacity-60 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-gradient-to-b from-[#976FEE] to-[#804EEC] hover:bg-[var(--color-primary-hover)] button-button text-white outline outline-1 outline-offset-[-1px] outline-white/32 shadow-[0px_0px_0px_1px_rgba(108,47,236,1.00)]",
    secondary: "bg-[var(--color-Background-bg-secondary)] text-[var(--color-Text-primary)] border border-[var(--color-Border-border-primary)] hover:bg-[var(--color-border)]/30 button-button-s",
  
  };

 
  return (
    <button type="submit"
      className={`${base} ${variants[variant]}  ${className}`}
      disabled={disabled}
      
      {...props}
    >
      
     {icon}
     {label}
    </button>
  );
}

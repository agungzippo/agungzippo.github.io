"use client";

import React from "react";

interface ElectricBorderProps {
  children: React.ReactNode;
  className?: string;
}

export function ElectricBorder({ children, className = "" }: ElectricBorderProps) {
  return (
    <div className={`relative p-[4px] overflow-hidden rounded-none ${className}`}>
      <div className="absolute inset-0 bg-[conic-gradient(from_var(--angle),#ff0000,#0000ff,#ffff00,#ff0000)] animate-rotate border-spin" />
      <div className="relative bg-white h-full w-full">
        {children}
      </div>
      <style jsx>{`
        @property --angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        .border-spin {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from {
            --angle: 0deg;
          }
          to {
            --angle: 360deg;
          }
        }
      `}</style>
    </div>
  );
}

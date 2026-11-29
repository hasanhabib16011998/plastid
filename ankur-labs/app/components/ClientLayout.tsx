"use client";
import React from "react";
import CustomCursor from "./CustomCursor";
import SmoothScroll from "./SmoothScroll";

export default function ClientLayout({
    children,
} : {
    children: React.ReactNode
}) {
    return (
        <>
        <CustomCursor/>
        <SmoothScroll>{children}</SmoothScroll>
        </>
    )
}
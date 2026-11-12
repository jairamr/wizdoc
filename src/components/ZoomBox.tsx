/*
Component to provide zooming and panning functionality for its children.
It uses the react-zoom-pan-pinch library to handle zooming and panning.
*/
import React, { useRef, ReactNode } from "react";
import { TransformWrapper, TransformComponent, ReactZoomPanPinchRef } from "react-zoom-pan-pinch";

export interface ZoomBoxProps {
    children: ReactNode;
}

export default function ZoomBox({children}: Readonly<ZoomBoxProps>){
    const transformRef = useRef<ReactZoomPanPinchRef | null>(null);

    const handleZoomIn = () => {
        if(transformRef.current) {
            transformRef.current.zoomIn(0.2).catch(() => {});
        }
    }

    const handleZoomOut = () => {
        if(transformRef.current) {
            transformRef.current.zoomOut(0.2).catch(() => {});
        }
    }

    const handleReset = () => {
        if(transformRef.current) {
            transformRef.current.resetTransform().catch(() => {});
        }
    }

    const buttonStyle: React.CSSProperties = {
        padding: "8px 16px",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
        backgroundColor: "#007bff",
        color: "white",
        fontSize: "14px"
    }

     return (
    <div style={{ position: "relative", width: "100%", height: "500px", border: "1px solid #ccc" }}>
      {/* Control Buttons Overlay */}
      <div style={{ position: "absolute", top: 10, left: 10, zIndex: 10, display: "flex", gap: "5px" }}>
        <button onClick={handleZoomIn} style={buttonStyle}>➕ Zoom In</button>
        <button onClick={handleZoomOut} style={buttonStyle}>➖ Zoom Out</button>
        <button onClick={handleReset} style={buttonStyle}>🔄 Reset</button>
      </div>

      {/* Zoomable Wrapper */}
      <TransformWrapper
        ref={transformRef}
        initialScale={1}
        minScale={0.5}
        maxScale={4}
        wheel={{ step: 0.1 }} // Handles mouse wheel zoom out-of-the-box
        panning={{ disabled: false }}
      >
        <TransformComponent wrapperStyle={{ width: "100%", height: "100%" }}>
          <div style={{ padding: "20px", background: "#f5f5f5", width: "400px", height: "300px" }}>
            {children}
          </div>
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
}
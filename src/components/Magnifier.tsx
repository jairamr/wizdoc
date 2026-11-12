import React, { useState, useEffect, useRef } from 'react';
/*
Component to magnify an image, specifically a mermaid diagram.
It renders the diagram in the main window, and when the user presses the Alt key, 
it shows a magnified view of the diagram in a lens.
The user can pan the lens by moving the mouse within the diagram container.

Props:
  children: The diagram to be magnified.

Usage:
  <Magnifier>
    <MermaidDiagram />
  </Magnifier>
*/
export interface MagnifierProps {
    children: React.ReactNode;
}

export default function Magnifier({ children }: Readonly<MagnifierProps>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isAltPressed, setIsAltPressed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({ width: 0, height: 0, left: 0, top: 0 });

  // 1. Global listener for the Alt key modifier
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Alt') {
        e.preventDefault(); // Prevents browser menu hijacking
        setIsAltPressed(true);
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'Alt') setIsAltPressed(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // 2. Track cursor position within the diagram container
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    setDimensions({
      width: rect.width,
      height: rect.height,
      left: rect.left,
      top: rect.top
    });

    // Cursor position relative to the container element
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleMouseLeave = () => {
    // Optional: Hide lens if user drags cursor entirely out of the container area
    setIsAltPressed(false);
  };

  // Zoom parameters
  const zoomFactor = 2.5;
  const lensSize = 250; // Size of the overlay window (width & height)

  // Calculate background position offset to center the zoomed content
  const bgX = -(mousePos.x * zoomFactor - lensSize / 2);
  const bgY = -(mousePos.y * zoomFactor - lensSize / 2);

  // 1. Grab the actual nested SVG inside the container
  const getSvgDataUri = () => {
    if (!containerRef.current) return '';
  
    // Find Mermaid's rendered SVG tag
    const svgElement = containerRef.current.querySelector('svg');
        if (!svgElement) return '';

    // Serialize the live SVG node into a safe string structure
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);
    
    // Convert it cleanly to base64 to avoid character clashing (#, %, spacing breaks)
    const base64Svg = btoa(decodeURIComponent(encodeURIComponent(svgString)));
    return `url("data:image/svg+xml;base64,${base64Svg}")`;
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ position: 'relative', width: '100%', overflow: 'hidden', display: 'inline-block' }}
    >
      {/* Target Render Area: Drop your Mermaid SVG or diagram component inside here */}
      <div style={{ opacity: isAltPressed ? 0.8 : 1, transition: 'opacity 0.2s' }}>
        {children}
      </div>

      {/* Floating Reader Lens Viewport */}
      {isAltPressed && (
        <div
          style={{
            position: 'absolute',
            pointerEvents: 'none', // Prevents mouse blocking
            width: `${lensSize}px`,
            height: `${lensSize}px`,
            borderRadius: '8px', // Clean rounded square lens
            border: '3px solid #3b82f6', // Highly visible blue focal border
            boxShadow: '0 10px 25px rgba(0,0,0,0.4), inset 0 0 10px rgba(0,0,0,0.1)',
            backgroundColor: '#000',
            
            // Anchors lens directly under the active cursor tracking coordinates
            left: `${mousePos.x - lensSize / 2}px`,
            top: `${mousePos.y - lensSize / 2}px`,
            
            // High-resolution background mapping for the pan-zoom effect
            backgroundImage: getSvgDataUri(),
            backgroundRepeat: 'no-repeat',
            backgroundSize: `${dimensions.width * zoomFactor}px ${dimensions.height * zoomFactor}px`,
            backgroundPosition: `${bgX}px ${bgY}px`,
            zIndex: 9999
          }}
        />
      )}
    </div>
  );
}

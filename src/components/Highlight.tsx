import React from "react";

export default function Highlight({ children, color }: { children: React.ReactNode, color: string }) {
    return <span style={{
        fontWeight: 'bold',
        backgroundColor: color,
        color: '#fff',
        padding: ' 0.2rem',
        borderRadius: '0.5rem',
    }}>
        {children}
    </span>;
}
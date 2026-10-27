import React, { useState } from 'react';
import styles from './AiReference.module.css';
import ReactMarkdown from 'react-markdown';

export default function AiReference({ topic, subtopic, context, tagContent, children }: { topic: string, subtopic: string, context: string, tagContent: string, children: React.ReactNode }) {
  if (tagContent == undefined) {
    console.error("tagContent is undefined");
    return;
  }
  return (
    <span className={styles.tooltipContainer}>
      <span className={styles.triggerText}> 
        📖 {topic} {subtopic ? `(${subtopic})` : ''}
      </span>
      <span className={styles.tooltipBalloon}>
        <ReactMarkdown>{makeTemplateLiteralToNormalText(tagContent)}</ReactMarkdown>
      </span>
    </span>
  );
}

function deEscapeBackslashes(text: string) {
  return text.replace(/\\/g, '\\');
}

function removeTemplateLiteralWrapper(text: string) {
  return text.replace(/`\{/g, '').replace(/\}`/g, '');
}

function convertBacktickToLiteral(text: string) {
  return text.replace(/`/g, '\\`');
}

function convertQuotesToLiteral(text: string) {
  return text.replace(/"/g, '\\"').replace(/'/g, "\\'");
}

function makeTemplateLiteralToNormalText(text: string) {
  return removeTemplateLiteralWrapper(convertBacktickToLiteral(convertQuotesToLiteral(deEscapeBackslashes(text))));
}

// export default function AiReference({ topic, subtopic, context, children }: { topic: string, subtopic: string, context: string, children : React.ReactNode}) {
//     const [isOpen, setIsOpen] = useState(false);
//     return (
//       <div style={{ 
//           border: '1px solid var(--ifm-color-emphasis-200)', 
//           borderRadius: '8px', 
//           margin: '1.5rem 0',
//           overflow: 'hidden'
//         }}>
//         {/* Header Bar */}
//         <div 
//           onClick={() => setIsOpen(!isOpen)}
//           style={{ 
//             padding: '1rem', 
//             backgroundColor: 'var(--ifm-hover-overlay)', 
//             cursor: 'pointer',
//             display: 'flex',
//             justifyContent: 'space-between',
//             alignItems: 'center'
//           }}>

//           <div>
//             <span style={{ marginRight: '8px' }}>💡</span>
//             <strong>{topic}</strong> <span style={{ color: 'var(--ifm-color-emphasis-600)', fontSize: '0.9rem' }}>({subtopic})</span>
//           </div>

//           <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
//             {isOpen ? '▲ Hide Reference' : '▼ View AI Reference'}
//           </button>
//         </div>

//         {/* Expandable Content Body */}
//         {isOpen && (
//             <div style={{ padding: '1rem', borderTop: '1px solid var(--ifm-color-emphasis-200)' }}>
//               <p style={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'var(--ifm-color-emphasis-600)' }}>
//                 Context tracked during code check-in: {context}
//               </p>
//               <div className="ai-injected-markdown">
//                 {children} {/* This renders the pre-generated code blocks and text perfectly! */}
//               </div>
//             </div>
//           )}
//       </div>);
//   }

        
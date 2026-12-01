import React, { useState } from 'react';
import styles from './AiReference.module.css';
import ReactMarkdown from 'react-markdown';
import toast, { Toaster } from 'react-hot-toast';
import shrugIcon from "@site/static/img/icons/shrug-icon.jpg";

export default function AiReference({ domain, topic, subtopic, context, referenceInfo, tagText }: 
  { domain: string, topic: string, subtopic: string, context: string, 
    referenceInfo: string, tagText: string }) 
    {
      if (referenceInfo == undefined || referenceInfo == '') {
      toast.error(` tagContent is undefined for "${topic}" , "${subtopic}" `, 
        {
          icon: <img src={shrugIcon} alt="Warning" width="34" height="34" />,
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
            fontSize: '1.1rem',
            padding: '10px 20px',
          },
          duration: 5000,
        }
      );
      return (<Toaster />); 
      }
      return (
        <span className={styles.tooltipContainer}>
          <span className={styles.triggerText}> 
          {/* if input document has AiReference tag with content (children), use that text as a pointer to
          the reference information; else use topic & subtopic; if no subtopic, use only topic. */}
          {tagText ? tagText : subtopic ? `(${topic}) ${subtopic})` : topic}
          </span>
          <span className={styles.tooltipBalloon}>
            <span className = {styles.fyi}>The reference text is for the domain: {domain ? domain.toUpperCase() : 'information technology'.toUpperCase()} context of: {context ? context.toUpperCase() : 'general knowledge'.toUpperCase() }</span>
            <>{makeTemplateLiteralToNormalText(referenceInfo)}</>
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
  return removeTemplateLiteralWrapper(removeEnclosingBraces(convertBacktickToLiteral(convertQuotesToLiteral(deEscapeBackslashes(text)))));
}

function removeEnclosingBraces(text: string) {
  if(text.startsWith('{') && text.endsWith('}')) {
    return (text.slice(1, -1));
  } else {
    return text;
  }
  //return text.replace(/^<p>/, '').replace(/<\/p>$/, '');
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

        
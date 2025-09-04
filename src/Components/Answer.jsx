import { useEffect, useState } from "react";
import { checkHeading, replaceHeadingStart } from "../helper";
import SyntaxHighlighter from "react-syntax-highlighter";
import ReactMarkdown from 'react-markdown'

const Answer = ({ ans, totalResult, index ,type}) => {
  // console.log(ans,key);

  const [heading, setHeading] = useState(false);
  const [answer, setAnswer] = useState(ans);
  //   console.log(index);

  useEffect(() => {
    if (checkHeading(ans)) {
      setHeading(true);
      setAnswer(replaceHeadingStart(ans));
    }
  }, []);

 const renderer ={
  code({node , inline ,className,children,...props}){
   const match = /language -(\w+)/.exec(className||'');
   return !inline && match ?(
    <SyntaxHighlighter
    { ...props
    }
    children ={String(children).replace(/\n$/,'')}
    language={match[1]}
   style={dark}
    PreTag="div"
    />

    
   ):(
    <code {...props} className={className}>
      {children}
    </code>
   )
  }
 }

  return (
    <>
      {(index == 0) & (totalResult > 1) ? (
        <span className="pt-2 text-lg block text-white">{answer}</span>
      ) : heading ? (
        <span className="pt-2 text-lg block text-white">{answer}</span>
      ) : (
        <span className={type=='q'?'pl-0':'pl-5'}>
          <ReactMarkdown components={renderer}>
            {answer}
          </ReactMarkdown>
        </span>
      )}
    </>
  );
};
export default Answer;

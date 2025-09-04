import Answer from "./Answer";

const QuestionAnswer = ({ item, index }) => {
  return (
    <>
      <div
        key={index + Math.random()}
        className={item.type == "q" ? "flex justify-end" : ""}
      >
        <ul className="list-none p-0 m-0">
        {item.type == "q" ? (
          <li
            key={index + Math.random()}
            className=" text-right border-8  bg-zinc-700 border-zinc-700  p-1 rounded-tl-3xl rounded-br-3xl rounded-bl-3xl w-fit"
          >
            <Answer
              ans={item.text}
              totalResult={1}
              index={index}
              type={item.type}
              
            />
          </li>
        ) : (
          item.text.map((ansItem, ansIndex) => (
            <li key={ansIndex + Math.random()} className="text-left p-1">
              <Answer
                ans={ansItem}
                totalResult={item.length}
                index={ansIndex}
                type={item.type}
              />
            </li>
          ))
        )
        }
        </ul>
      </div>
    </>
  );
};
export default QuestionAnswer;

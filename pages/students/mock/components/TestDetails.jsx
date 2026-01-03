import { Calculator, CircleQuestionMark, Clock } from "lucide-react";
import Button from "../../../../components/Button";
import TestResultSummary from "./TestResultSummary";

export default function TestDetails({
  test,
  score,
  questions,
  initialTime,
  onStart,
}) {
  return (
    <>
      {/* <div className="px-5 pt-6">
        <h1 className="text-[32px] font-extrabold">{test.title}</h1>
      </div> */}
      <TestResultSummary
        test={test}
        score={score}
        questions={questions}
        initialTime={initialTime}
      />
      <div className="px-5 grid grid-cols-3 gap-3 my-8">
        <Stat label="Minutes" value={initialTime} Icon={Clock} />
        <Stat
          label="Questions"
          value={questions.length}
          Icon={CircleQuestionMark}
        />
        <Stat label="Marks" value={questions.length} Icon={Calculator} />
      </div>

      <div className="flex items-center justify-center">
        <Button
          onClick={onStart}
          text={`${test.is_submitted ? "View answers" :"Start Test Now" }`}
        />
      </div>
    </>
  );
}

function Stat({ label, value, Icon }) {
  return (
    <div class="flex flex-col gap-2 rounded-xl bg-background-light dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-3 items-center text-center shadow-sm">
      <div class="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-1">
        {<Icon color={"teal"} />}
      </div>
      <div class="flex flex-col">
        <h2 class="text-text-main dark:text-white text-base font-bold leading-tight">
          {value}
        </h2>
        <span class="text-xs text-text-secondary font-medium">{label}</span>
      </div>
    </div>
  );
}

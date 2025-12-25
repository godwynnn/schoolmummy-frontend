import { useState } from "react";
import { useSubjectsContext } from "../../../contexts/SubjectsContext";
import TopicForm from "./components/TopicForm";

function CreateTopic({classroom,setClassroom, setTopics, topic}) {
  const { subjects } = useSubjectsContext();
  const [teacherSubjects, setTeacherSubjects] = useState(null);

  return (
    <section className="md:p-5 p-2">
      <div className="max-w-2xl mx-auto p-4">
        <TopicForm
          topic={topic}
          initialValues={{
            classroom: classroom.id,
          }}
          setTopics={setTopics}
          setClassroom={setClassroom}
          classroom={classroom}
        />
      </div>
    </section>
  );
}

export default CreateTopic;

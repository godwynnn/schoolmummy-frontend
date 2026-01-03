import AssignmentForm from "./components/AssignmentForm";

function CreateAssignment({classroom, setAssignments}) {

  return (
    <section className="md:p-5 p-2">
      <div className="max-w-2xl mx-auto p-4">
        <AssignmentForm
          setAssignments={setAssignments}
          classroom={classroom}
        />
      </div>
    </section>
  );
}

export default CreateAssignment;

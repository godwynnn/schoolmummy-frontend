import AssignmentForm from "./AssignmentForm";

function CreateAssignment({setAssignments}) {

  return (
    <section className="md:p-5 p-2">
      <div className="max-w-2xl mx-auto p-4">

        <AssignmentForm
          isEdit={false}
          setAssignments={setAssignments}
        />
      </div>
    </section>
  );
}

export default CreateAssignment;

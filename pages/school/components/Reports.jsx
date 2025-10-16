import { PlusIcon } from "@heroicons/react/20/solid";
import { useEffect, useState } from "react";
import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";
import SearchInput from "../../../components/SearchInput";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";
import AddScore from "./AddScore";
import ScoreItem from "./ScoreItem";


function Report({ students, subjects, teacherClassProfile, school, campus }) {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedAcademicCycle, setSelectedAcademicCycle] = useState("");
  const [filteredScores, setFilteredScores] = useState([]);
  const { setIsLoading } = useLoadingContext();
  const { setModalStatus } = useModalContext();
  const [scores, setScores] = useState([]);

  useEffect(() => {
    if (selectedSubject && selectedAcademicCycle) {
      submitRequest({
        url: "/academy/scores",
        method: "GET",
        setIsLoading,
        params: {
          academic_cycle_id: selectedAcademicCycle,
          subject_id: selectedSubject,
          class_id: teacherClassProfile?.class?.id,
        },
        onSuccess: (response) => {
          if (response.status == "success") {
            setScores(response.scores);
          }
        },
        onError: () => {
          toastMessage(
            "warning",
            "Scores could not be fetched. Try again later"
          );
        },
      });
    }
  }, [selectedSubject, selectedAcademicCycle]);

  useEffect(() => {
    setFilteredScores(() =>
      scores
    );
  }, [scores]);

  return (
    <div>
      <div className="flex items-center md:justify-between gap-5 flex-col flex-wrap md:flex-row space-y-4 md:space-y-0 pb-4 ">
        <div className="gap-2 grid md:grid-cols-2 flex-1 w-full md:w-auto">
          <CustomSelect
            options={school.academic_cycles?.map((cycle) => ({
              title: `${cycle.name} ${cycle.session.name}`,
              value: cycle.id,
            }))}
            value={selectedAcademicCycle}
            onChange={(value) => {
              setSelectedAcademicCycle(() => value);
            }}
            label={`Select ${school.academic_cycle || "terms"}`}
            searchPlaceholder="Search Subjects"
          />
          <CustomSelect
            options={teacherClassProfile.subjects?.map((subject) => ({
              title: subject.name,
              value: subject.id,
            }))}
            value={selectedSubject}
            onChange={(value) => {
              setSelectedSubject(() => value);
            }}
            label={"Select Subject"}
            searchPlaceholder="Search Subjects"
          />
        </div>

        <div className="relative w-full md:w-auto">
          <label className="sr-only">Search</label>
          <SearchInput
            placeholder={"Search Scores"}
            data={scores}
            setter={setFilteredScores}
            attributes={[
              "first_name",
              "last_name",
              "ca",
              "test",
              "final_exam",
              "mid_term_project",
              "mid_term_exam",
            ]}
          />
        </div>
      </div>
      <div>
        <Button
          disabled={!(selectedAcademicCycle && selectedSubject)}
          text={"Add Score"}
          icon={<PlusIcon width={22} />}
          onClick={() =>
            setModalStatus(() => ({
              isOpen: true,
              content: (
                <AddScore
                  students={students}
                  subject={selectedSubject}
                  academic_cycle={selectedAcademicCycle}
                  campus={campus}
                  school={school}
                  setScores={setScores}
                  teacherClassProfile={teacherClassProfile}
                  subjects={subjects}
                />
              ),
              title: "Add Score",
            }))
          }
        />
      </div>

      {selectedSubject && selectedAcademicCycle ? (
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500  mt-5">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50  ">
              <tr>
                <th scope="col" className="px-6 py-3">
                  Name
                </th>
                {
                  school.test_types.map((st)=>
                    <th scope="col" className="px-6 py-3" title={st.name}>
                  {st.code}
                </th>
                  )
                }
                {/* <th scope="col" className="px-6 py-3">
                  CA
                </th>
                <th scope="col" className="px-6 py-3">
                  Test
                </th>
                <th scope="col" className="px-6 py-3">
                  Mid-Term Project
                </th>
                <th scope="col" className="px-6 py-3">
                  Mid-Term Exam
                </th>
                <th scope="col" className="px-6 py-3">
                  Exam
                </th>*/}
                <th scope="col" className="px-6 py-3">
                  Total
                </th> 
                <th scope="col" className="px-6 py-3">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredScores?.length > 0 ? (
                filteredScores.map((score, _) => (
                  <ScoreItem
                    score={score}
                    key={score.id}
                    setScores={setScores}
                  />
                ))
              ) : (
                <tr className="">
                  <td className="text-center p-5" colSpan={8}>
                    No Score to display for your selection
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center p-10 border rounded-md mt-10">
          <p className="text-sm">Select a subject and an academic cycle to populate scores</p>
        </div>
      )}
    </div>
  );
}

export default Report;

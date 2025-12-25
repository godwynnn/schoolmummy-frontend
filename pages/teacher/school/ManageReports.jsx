import { CloudOff, CloudUploadIcon, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useOutletContext } from "react-router-dom";
import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";
import SearchInput from "../../../components/SearchInput";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";
import AddScore from "./components/AddScore";
import ScoreItem from "./components/ScoreItem";

export default function ManageReports() {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedAcademicCycle, setSelectedAcademicCycle] = useState("");
  const [filteredScores, setFilteredScores] = useState([]);
  const { setIsLoading } = useLoadingContext();
  const { setModalStatus } = useModalContext();
  const [scores, setScores] = useState([]);
  const { schoolProfile, classProfile } = useOutletContext();

  useEffect(() => {
    if (selectedSubject && selectedAcademicCycle) {
      submitRequest({
        url: "/teacher/school/scores",
        method: "GET",
        setIsLoading,
        params: {
          academic_cycle_id: selectedAcademicCycle,
          subject_id: selectedSubject,
          school_class: classProfile?.school_class?.id,
          school_id:classProfile.school.id,
          campus_id:classProfile.campus?.id || '',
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

  const UpdateScoreStatus = () => {
    if (selectedSubject && selectedAcademicCycle) {
      submitRequest({
        url: "/teacher/school/scores/update-publish-status",
        method: "PUT",
        setIsLoading,
        data: {
          publish_status:`${
                filteredScores.find((sc) => !sc.is_published)
                  ? "publish"
                  : "unpublish"
              }`,
          academic_cycle_id: selectedAcademicCycle,
          subject_id: selectedSubject,
          school_class: classProfile?.school_class?.id,
          school_id:classProfile.school.id
        },

        onSuccess: (response) => {
          if (response.status == "success") {
            toast.success(`${
                filteredScores.find((sc) => !sc.is_published)
                  ? "Scores published"
                  : "Scores unpublished"
              }`)
            setScores(response.scores);
          }
        },
        onError: () => {
          toast.error(
            "Scores could not be updated. Try again later"
          );
        },
      });
    }
  };

  useEffect(() => {
    setFilteredScores(() => scores);
  }, [scores]);

  return (
    <div>
      <div className="p-2 border-b border-gray-200">
        <p className="text-gray-600 text-xs font-normal">Manage Reports </p>{" "}
        <p className="text-gray-700 font-medium leading-normal text-sm">
          {classProfile.school_class?.name} - {schoolProfile.school?.name}
        </p>
      </div>
      <div className="p-2 mt-5">
        <div className="flex items-center md:justify-between gap-5 flex-col flex-wrap md:flex-row space-y-4 md:space-y-0 pb-4 ">
          <div className="gap-2 grid grid-cols-2 w-full justify-between">

            <CustomSelect
              options={schoolProfile.school.academic_cycles?.map((cycle) => ({
                title: `${cycle.name} ${cycle.session.name}`,
                value: cycle.id,
              }))}
              value={selectedAcademicCycle}
              onChange={(value) => {
                setSelectedAcademicCycle(() => value);
              }}
              label={`Select ${schoolProfile.school.academic_cycle || "terms"}`}
              searchPlaceholder="Search Subjects"
            />
            <CustomSelect
              options={classProfile.subjects?.map((subject) => ({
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
        </div>
        <div className="flex md:flex-row flex-col items-center gap-1 justify-between">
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
          <div className="flex gap-2 items-center justify-between">
            <Button
              disabled={!(selectedAcademicCycle && selectedSubject)}
              text={"Add Score"}
              Icon={Plus}
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <AddScore
                      subject={selectedSubject}
                      academic_cycle={selectedAcademicCycle}
                      setScores={setScores}
                      schoolProfile={schoolProfile}
                      classProfile={classProfile}
                    />
                  ),
                  title: `Add ${
                    schoolProfile.school.subjects.find(
                      (sb) => sb.id == selectedSubject
                    ).name
                  } Score`,
                }))
              }
            />
            <Button
              disabled={!filteredScores?.length}
              text={`${
                filteredScores.find((sc) => !sc.is_published)
                  ? "Publish"
                  : "Unpublish"
              }`}
              color="blue"
              Icon={
                filteredScores.find((sc) => !sc.is_published)
                  ? CloudUploadIcon
                  : CloudOff
              }
              onClick={UpdateScoreStatus}
            />
          </div>
        </div>

        {selectedSubject && selectedAcademicCycle ? (
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-10 pb-2">
            <table className="w-full text-sm text-left rtl:text-right text-gray-500">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50  ">
                <tr>
                  <th scope="col" className="p-1 md:px-2 py-2">
                    Name
                  </th>
                  {schoolProfile.school.test_types
                    ?.sort((a, b) => a.code.localeCompare(b.code))
                    .map((ts) => (
                      <th scope="col" className="p-1 md:px-2 py-2" title={ts.name}>
                        {ts.code}
                      </th>
                    ))}
                  <th scope="col" className="p-1 md:px-2 py-2">
                    Total
                  </th>
                  <th scope="col" className="p-1 md:px-2 py-2">
                    Grade
                  </th>
                </tr>
              </thead>
              <tbody className="">
                {filteredScores?.length > 0 ? (
                  filteredScores.map((score, _) => (
                    <ScoreItem
                      score={score}
                      schoolProfile={schoolProfile}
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
            <p className="text-sm">
              Select a subject and an academic cycle to populate scores
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

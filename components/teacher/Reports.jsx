import React, { useEffect, useState } from "react";
import SelectButtonDropdown from "../SelectButtonDropdown";
import Button from "../Button";
import { PlusIcon } from "@heroicons/react/20/solid";
import { useModalContext } from "../../contexts/ModalContext";
import EditScore from "./EditScore";
import AddScore from "./AddScore";
import Select from "../Select";
import { GET } from "../../utils/request";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useTermsContext } from "../../contexts/TermsContext";
import ScoreItem from "./ScoreItem";
import SearchInput from "../SearchInput";

function Report({ students, subjects, campusClass }) {
  const [subjectsList, setSubjectsList] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [subjectScores, setSubjectScores] = useState("");
  const [filteredSubjectScores, setFilteredSubjectScores] = useState([]);

  const { isLoading, setIsLoading } = useLoadingContext();
  const { terms } = useTermsContext();

  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = useModalContext();
  const [scores, setScores] = useState([]);
  useEffect(() => {
    if (subjects.length > 0) {
      setSubjectsList(() => ({
        options: subjects.map((subject) => ({
          value: subject.id,
          title: subject.name,
        })),
      }));
    }
  }, [subjects]);

  useEffect(() => {
    setIsLoading(() => true);
    GET({
      url: "/teacher/scores",
      params: {
        term_id: terms?.filter((term, _) => term.is_current)[0].id,
        subject_id: selectedSubject,
        class_id: campusClass.class.id,
      },
    }).then((response) => {
      setIsLoading(() => false);
      if (response.status == "success") {
        setScores(response.scores);
        setSubjectScores(response.scores);
      }
    });
    setIsLoading(() => false);
  }, []);

  useEffect(() => {
    setSubjectScores(() =>
      scores.filter((score, _) => score.subject == selectedSubject)
    );
    setFilteredSubjectScores(() =>
      scores.filter((score, _) => score.subject == selectedSubject)
    );
  }, [selectedSubject, scores]);

  return (
    <div>
      <div className="flex items-center justify-between gap-5 flex-column flex-wrap md:flex-row space-y-4 md:space-y-0 pb-4 bg-white dark:bg-gray-900">
        <div className="flex items-center justify-between flex-column flex-wrap md:flex-row gap-2">
          {/* <SelectButtonDropdown label={"Select Subject"} items={subjects} /> */}
          <div>
            <Select
              options={subjectsList}
              onChange={(value) => {
                setSelectedSubject(() => value);
              }}
              title={"Select Subject"}
              searchPlaceholder="Search Subjects"
            />
          </div>
          <Button
            text={"Add Score"}
            icon={<PlusIcon width={22} />}
            onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: (
                  <AddScore
                    students={students}
                    setScores={setScores}
                    campusClass={campusClass}
                    subjects={subjects}
                  />
                ),
                title: "Add Score",
              }))
            }
          />
        </div>
        <label for="table-search" className="sr-only">
          Search
        </label>
        <div className="relative">
          <SearchInput
            placeholder={"Search Scores"}
            data={subjectScores}
            setter={setFilteredSubjectScores}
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

      {selectedSubject ? (
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 mt-5">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-6 py-3">
                  Name
                </th>
                <th scope="col" className="px-6 py-3">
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
                </th>
                <th scope="col" className="px-6 py-3">
                  Total
                </th>
                <th scope="col" className="px-6 py-3">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredSubjectScores?.length > 0 ? (
                filteredSubjectScores.map((score, _) => (
                  <ScoreItem score={score} setScores={setScores} />
                ))
              ) : (
                <tr
                  className=""
                >
                  <td className="text-center p-5" colSpan={8}>No Score to display for the selected Subject</td>
                  
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center p-10 border rounded-md mt-10">
          <p>Select a subject to populate scores</p>
        </div>
      )}
    </div>
  );
}

export default Report;

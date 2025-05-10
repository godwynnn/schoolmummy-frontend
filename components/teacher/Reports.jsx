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

function Report({ students, subjects, campusClass }) {
  const [subjectsList, setSubjectsList] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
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
        term_id: terms.filter((term, _) => term.is_current)[0].id,
        subject_id: selectedSubject,
        class_id: campusClass.class.id,
      },
    }).then((response) => {
      setIsLoading(() => false);
      if (response.status == "success") {
        console.log(response.scores);
        setScores(response.scores);
      }
    });
    setIsLoading(() => false);
  }, [selectedSubject]);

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
          <div className="absolute inset-y-0 rtl:inset-r-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg
              className="w-4 h-4 text-gray-500 dark:text-gray-400"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
              />
            </svg>
          </div>
          <input
            type="text"
            id="table-search-users"
            className="block p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="Search for scores"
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
              {scores
                .filter((score, _) => score.subject == selectedSubject)
                .map((score, _) => (
                  <ScoreItem score={score} />
                ))}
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

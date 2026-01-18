// src/pages/Classes.jsx
import { useOutletContext } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import AddTestTypesForm from "./components/AddTestTypesForm";
import TestTypeItem from "./components/TestTypeItem";

export const TestTypes = () => {
  const { school, getSchool } = useOutletContext();

  const { setModalStatus } = useModalContext();
 return (
    <div className="">

      <div>
        <span className="font-semibold text-xl">School Test Types</span>
      </div>

      {school != null ? (
        <>
          <div className="flex justify-end mb-6">
          

            <Button
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <AddTestTypesForm
                      school={school}
                      getSchool={getSchool}
                    />
                  ),
                  title: "Add Test Type",
                }))
              }
              className=""
              text={"+ Add Test Type"}
            ></Button>
          </div>

          {/* Classes List */}
          <div className="grid gap-4">
            {school.test_types?.length > 0 ? (
              school.test_types?.map((test) => (
             <TestTypeItem getSchool={getSchool} school={school} test={test} />
              ))
            ) : (
              <p className="text-gray-500">No test available. Add one!</p>
            )}
          </div>
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
};
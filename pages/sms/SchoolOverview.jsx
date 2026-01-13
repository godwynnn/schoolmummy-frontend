import Button from "../../components/Button";
import LargeOverviewCard from "../../components/LargeOverviewCard";
import { useModalContext } from "../../contexts/ModalContext";
import AddStudent from "./AddStudent";
import InviteTeacher from "./InviteTeacher";

export default function SchoolOverview({ school, getSchool }) {
  const {setModalStatus} = useModalContext()
  return (
    <div>
              <div>
          <p className="font-semibold text-xl ">School Overview</p>
        </div>
      <div className="flex-1 grid border-gray-200 md:grid-cols-2 gap-5 p-2 mt-5">
        <LargeOverviewCard
          title={"Students"}
          number={school?.student_school_profiles?.length}
          text={
            !school?.student_school_profiles?.length
              ? "You have not added any student."
              : false
          }
          Button={
            !school?.student_school_profiles?.length && (
              <Button
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: <AddStudent school={school} getSchool={getSchool} />,
                    title: "Add Student",
                  }))
                }
                text={"Add student"}
              />
            )
          }
        />
        <LargeOverviewCard
          title={"Teachers"}
          number={school?.teacher_school_profiles?.length}
          text={
            !school?.teacher_school_profiles?.length
              ? "You have not added any teacher."
              : false
          }
          Button={
            !school?.teacher_school_profiles?.length && (
              <Button
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: <InviteTeacher school={school} />,
                    title: "Invite Teacher",
                  }))
                }
                className=""
                text={"Invite Teacher"}
              />
            )
          }
        />
      </div>
    </div>
  );
}

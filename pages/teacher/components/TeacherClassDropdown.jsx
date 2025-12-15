import { Button, Dropdown, DropdownItem } from "flowbite-react";
import { Book, Calculator, CalculatorIcon, MoreVertical } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TeacherClassDropdown({ schoolProfile }) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-2">
      <Dropdown
        label={
          <Button
            outline
            className="cursor-pointer border-0 hover:bg-gray-100 hover:text-black h-8 w-8 rounded-full p-0"
          >
            <MoreVertical size={20} className="text-gray-500" />
          </Button>
        }
        arrowIcon={false}
        inline
        className="w-52 right-0"
      >
        <div className="border-b border-gray-200">
          <p className="text-gray-600 text-xs font-medium mb-1 p-2">Manage</p>
          <DropdownItem
            className="flex items-center gap-2"
            onClick={() =>
              navigate(
                `/teacher-workspace/school/${schoolProfile.id}/class/${schoolProfile.class_profile.id}/manage/reports`
              )
            }
          >
            <CalculatorIcon size={15} />
            <span>Reports</span>
          </DropdownItem>
          <DropdownItem
            className="flex items-center gap-2"
            onClick={() =>
              navigate(
                `/teacher-workspace/school/${schoolProfile.id}/class/${schoolProfile.class_profile.id}/manage/lessons`
              )
            }
          >
            <Book size={15} />
            <span>Lessons</span>
          </DropdownItem>

          <DropdownItem
            className="flex items-center gap-2"
            onClick={() =>
              navigate(
                `/teacher-workspace/school/${schoolProfile.id}/${schoolProfile.class_profile.id}/manage/tests`
              )
            }
          >
            <Calculator size={15} />
            <span>Tests</span>
          </DropdownItem>
        </div>
      </Dropdown>
    </div>
  );
}

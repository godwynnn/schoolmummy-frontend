import { Dropdown, DropdownItem } from "flowbite-react";
import { Book, Calculator, MoreVertical } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../../../components/Button";

export default function StudentClassDropdown({classroom}) {
    const navigate = useNavigate()

  return (
    <div className="flex items-center gap-2">
      <Dropdown
        label={
          <Button
            outline
            className="cursor-pointer border-0 hover:bg-gray-100 hover:text-black h-8 w-8 rounded-full p-0"
          >
            <MoreVertical fontSize="small" className="text-gray-500" />
          </Button>
        }
        arrowIcon={false}
        inline
      >
        <DropdownItem
          className="flex items-center gap-2"
          onClick={() => navigate(`/classroom/${classroom.id}/study`)}
        >
          <Book size={15} />
          <span>Study</span>
        </DropdownItem>
        <DropdownItem
          className="flex items-center gap-2"
          onClick={() => navigate(`/classroom/${classroom.id}/tests`)}
        >
          <Calculator size={15} />
          <span>Tests</span>
        </DropdownItem>
      </Dropdown>
    </div>
  );
}

import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import SearchInput from "../../components/SearchInput";
import { useModalContext } from "../../contexts/ModalContext";
import InviteStaff from "./components/InviteStaff";
import StaffItem from "./components/StaffItem";

export default function SchoolNonAcademicStaffs() {
  const { setModalStatus } = useModalContext();
  const { school } = useOutletContext();

  const [searchResults, setSearchResults] = useState([]);

  /**
   * Non-academic staff = staff WITHOUT teacher role
   */
  const nonAcademicStaffs = useMemo(() => {
    if (!school?.staffs) return [];

    return school.staffs.filter(
      (stf) => !stf.roles.some((role) => role.code.toLowerCase() === "teacher"),
    );
  }, [school]);

  /**
   * Apply search filtering
   */
  const visibleStaffs = useMemo(() => {
    if (!searchResults.length) return nonAcademicStaffs;

    const ids = searchResults.map((s) => s.id);
    return nonAcademicStaffs.filter((stf) => ids.includes(stf.user.id));
  }, [nonAcademicStaffs, searchResults]);

  return (
    <div className="max-w-xl">
      {school?.staffs?.length ? (
        <div className="w-full bg-white">
          <div className="flex flex-col gap-1 mt-10">
            <div className="flex justify-center md:justify-start">
              <SearchInput
                data={school.staffs.map((staff) => staff.user)}
                setter={setSearchResults}
                attributes={["first_name", "last_name"]}
                placeholder="Enter staff name to search"
              />
            </div>

            <div className="mt-10">
              {visibleStaffs ? (
                visibleStaffs.map((staff) => (
                  <StaffItem
                    key={staff.user.id}
                    staff={staff}
                    school={school}
                  />
                ))
              ) : (
                <CircularLoading />
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-full">
          <p>No staffs added.</p>
          <div className="mt-4">
            <Button
              onClick={() =>
                setModalStatus({
                  isOpen: true,
                  content: <InviteStaff school={school} />,
                  title: "Invite Staff",
                })
              }
              text="Invite Staff"
            />
          </div>
        </div>
      )}
    </div>
  );
}

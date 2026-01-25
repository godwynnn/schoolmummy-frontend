import {
  Popover,
  PopoverButton,
  PopoverPanel,
  Transition,
} from "@headlessui/react";
import { Fragment } from "react";

import { AppsRounded, DirectionsWalk } from "@mui/icons-material";
import { Tooltip } from "@mui/material";
import { Gamepad2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useModalContext } from "../contexts/ModalContext";

export default function ToolsDropdown() {
  const { setModalStatus } = useModalContext();
  const navigate = useNavigate();
  const menus = [
    {
      label: "Mark Attendance",
      Icon: DirectionsWalk,
      onClick: () => navigate("/attendance"),
    },
    {
      label: "eduGame",
      Icon: Gamepad2,
      onClick: () => navigate("/games"),
    },
  ];

  return (
    <Popover className="relative">
      {({ close }) => (
        <>
          <PopoverButton className="outline-none">
            <Tooltip title="Tools">
              <span className="hover:bg-gray-200 cursor-pointer h-10 w-10 flex items-center justify-center rounded-full">
                <AppsRounded className="text-gray-700" strokeWidth={3} />
              </span>
            </Tooltip>
          </PopoverButton>

          <Transition
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="opacity-0 translate-y-1"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-1"
          >
            <PopoverPanel
              className="
                absolute right-0 mt-2
                p-2 bg-gray-200 w-[300px]
                border border-gray-300
                md:w-[350px] rounded-3xl
                 shadow-xl z-50
              "
            >
              <div className="p-2 space-y-4 bg-white rounded-2xl">
                {/* Create */}
                <div>
                  <ul>
                    {menus.map((menu) => (
                      <li
                        key={menu.label}
                        onClick={() => {
                          close();
                          menu.onClick();
                        }}
                        className="flex items-center gap-3 p-2 rounded-2xl cursor-pointer hover:bg-gray-100"
                      >
                        <span className="h-9 w-9 flex items-center justify-center bg-gray-200 rounded-full">
                          {<menu.Icon size={20} />}
                        </span>
                        <span className="text-sm font-medium text-gray-700">
                          {menu.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </PopoverPanel>
          </Transition>
        </>
      )}
    </Popover>
  );
}

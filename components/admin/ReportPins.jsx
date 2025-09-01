import React, { useEffect, useState } from "react";
import { GET, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import Button from "../Button";
import { useModalContext } from "../../contexts/ModalContext";
import CreatePins from "./CreatePins";
import domToPdf from "dom-to-pdf";
import { PDFViewer, usePDF, pdf } from "@react-pdf/renderer";
import PINDoc from "./PINDoc";
import CircularLoading from "../CircularLoading";
import PageUpgradeWrapper from "../PageUpgradeWrapper";
import { useParams } from "react-router-dom";

function ReportPins() {
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  const [schoolProfile, setSchoolProfile] = useState(null);
  const [campusProfile, setCampusProfile] = useState(null);

  useEffect(() => {
    if (campusId && schoolId) {
      GET({
        url: "/teacher/campus-profile",
        params: { campus_id: campusId, school_id: schoolId },
      }).then((response) => {
        if (response.profile) {
          setCampusProfile(() => response.profile);
          setSchoolProfile(() => response.profile.school_profile);
        } else if (response.error) {
          setCampusProfile(() => false);
          setSchoolProfile(() => false);
        }
      });
    }
  }, [campusId, schoolId]);

  const [pins, setPins] = useState("");
  const { setModalStatus } = useModalContext();

  useEffect(() => {
    if (campusId && schoolId && campusProfile) {
      GET({
        url: "/admin/pins",
        params: {
          campus_id: campusProfile?.campus?.id,
          school_id: campusProfile?.campus.school,
        },
      })
        .then((response) => {
          if (response.status == "success") {
            setPins(() => response.pins);
          } else if (response.error) {
            toastMessage("error", response.error);
          }
        })
        .catch((error) => {
          toastMessage("error", error);
        });
    }
  }, [campusId, schoolId, campusProfile]);

  const createPins = () => {
    useEffect(() => {
      PUT({
        url: "/admin/pins",
        body: { campus_id: campusProfile?.campus?.id },
      })
        .then((response) => {
          if (response.status == "success") {
            setPins(() => response.pins);
          } else if (response.error) {
            toastMessage("error", response.error);
          }
        })
        .catch((error) => {
          toastMessage("error", error);
        });
    }, []);
  };

  const downloadPins = () => {
    const element = document.getElementById("pins");
    const options = {
      filename: "test.pdf",
    };
    return domToPdf(element, options, () => {
      // callback function
    });
  };

  const handleDownload = async () => {
    const blob = await pdf(<PINDoc pins={pins} />).toBlob();
    const url = URL.createObjectURL(blob);
    window.open(url); // Or trigger <a download> programmatically
  };

  const [instance, updateInstance] = usePDF({
    document: <PINDoc pins={pins} />,
  });
  return (
    <section className="relative container md:p-5 p-3">
      <div className="container pb-3">
        <span className="text-md font-semibold">Report PINS</span>
        <p className="text-2xl">
          <span className="font-semibold">{campusProfile?.campus?.name}</span>
        </p>
        <p className="text-sm"> {schoolProfile?.school?.name}</p>
      </div>
      <PageUpgradeWrapper
        plan={schoolProfile?.school.plan}
        element={
          <section>
            <div className="flex flex-row gap-5">
              <Button
                text={"Create Pins"}
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: (
                      <CreatePins
                        campus={campusProfile?.campus}
                        setPins={setPins}
                      />
                    ),
                    title: "Create Pins",
                  }))
                }
              />
              {pins && (
                <Button text={"Download Pins"} onClick={handleDownload} />
              )}
              {/* {instance.error
            ? instance.error
            : pins &&
              instance.url && (
                <a
                  className="text-white bg-blue-700
               hover:bg-blue-800 cursor-pointer font-semibold  text-xs flex flex-row items-center justify-center py-2 px-5 rounded-lg"
                  href={instance.url}
                  download={"pins.pdf"}
                >
                  Download{" "}
                </a>
              )} */}
            </div>

            <div>
              {pins ? (
                pins.length > 0 ? (
                  <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-5">
                    <p className="p-5">
                      <strong>{pins.length} PINS</strong>
                    </p>
                    <div id="pins" className="">
                      {/* <table className="w-max text-sm text-left rtl:text-right text-gray-500">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50   text-center">
                    <tr>
                      <th scope="col" className="px-6 py-3">
                        PIN
                      </th>
                      <th scope="col" className="px-6 py-3">
                        USED
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {pins?.length > 0 ? (
                      pins?.map((pin, _) => <PinItem pin={pin} />)
                    ) : (
                      <tr className="">
                        <td className="text-center p-5" colSpan={8}>
                          No Pins here
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table> */}
                      <div className="hidden md:block">
                        <PDFViewer width={"100%"} height={"500px"}>
                          <PINDoc pins={pins} />
                        </PDFViewer>
                      </div>
                      <div className="grid sm:grid-cols-2 grid-cols-1 gap-3 md:hidden">
                        {pins.map((pin) => (
                          <div className="border p-2">
                            <p className="" key={pin.id}>
                              PIN: <strong>{pin.pin}</strong>{" "}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-10 border rounded-md mt-10">
                    <p>No PINs to show.</p>
                  </div>
                )
              ) : (
                <CircularLoading />
              )}
            </div>
          </section>
        }
        plans={[
          { name: "free", limit: 0 },
          { name: "basic", limit: -1 },
          { name: "premium", limit: -1 },
        ]}
        // used={1}
      />
    </section>
  );
}

export default ReportPins;

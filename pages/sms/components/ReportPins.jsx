import { pdf, PDFViewer, usePDF } from "@react-pdf/renderer";
import domToPdf from "dom-to-pdf";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import PageUpgradeWrapper from "../../../components/PageUpgradeWrapper";
import { useModalContext } from "../../../contexts/ModalContext";
import { GET, PUT } from "../../../utils/request";
import toastMessage from "../../../utils/toast";
import CreatePins from "./CreatePins";
import PINDoc from "./PINDoc";

function ReportPins() {
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  const [school, setSchool] = useState(null);
  const [campus, setCampus] = useState(null);
document.title = `Report PINS - SchoolMummy`

  useEffect(() => {
    if (campusId && schoolId) {
      GET({
        url: "/academy/school-campus-profile",
        params: { campus_id: campusId, school_id: schoolId },
      }).then((response) => {
        if (response.profile) {
          setCampus(() => response.profile.campus);
          setSchool(() => response.profile);
        } else if (response.error) {
          setCampus(() => false);
          setSchool(() => false);
        }
      });
    }
  }, [campusId, schoolId]);

  const [pins, setPins] = useState("");
  const { setModalStatus } = useModalContext();
  useEffect(() => {
    if (campusId && schoolId && campus) {
      GET({
        url: "/academy/pins",
        params: {
          campus_id: campusId,
          school_id: schoolId,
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
  }, [campusId, schoolId, campus]);

  const createPins = () => {
    useEffect(() => {
      PUT({
        url: "/academy/pins",
        body: { campus_id: campusId },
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
          <span className="font-semibold">{campus?.name}</span>
        </p>
        <p className="text-sm"> {school?.name}</p>
      </div>
      <PageUpgradeWrapper
        element={
          <section>
            <div className="flex flex-row gap-5">
              <Button
                text={"Create Pins"}
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: (
                      <CreatePins campus={campus?.campus} setPins={setPins} />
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
        plan={school?.plan}
        plans={[
          { name: "free", limit: 0 },
          { name: "businessgo", limit: -1 },
          { name: "businessplus", limit: -1 },
        ]}
        // used={1}
      />
    </section>
  );
}

export default ReportPins;

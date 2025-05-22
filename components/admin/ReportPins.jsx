import React, { useEffect, useState } from "react";
import { GET, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import Button from "../Button";
import { useModalContext } from "../../contexts/ModalContext";
import CreatePins from "./CreatePins";
import PinItem from "./PinItem";
import domToPdf from "dom-to-pdf";

function ReportPins({ campus }) {
  const [pins, setPins] = useState("");
  const { setModalStatus } = useModalContext();
  useEffect(() => {
    GET({ url: "/admin/pins", params: { campus_id: campus?.id } })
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

  const createPins = () => {
    useEffect(() => {
      PUT({ url: "/admin/pins", body: { campus_id: campus?.id } })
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
  return (
    <section>
      <Button
        text={"Create Pins"}
        onClick={() =>
          setModalStatus(() => ({
            isOpen: true,
            content: <CreatePins campus={campus} setPins={setPins} />,
            title: "Create Pins",
          }))
        }
      />

      <div>
        {pins ? (
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-5">
            <div>
              <Button text={"Download Pins"} onClick={downloadPins} />
            </div>
            <div id="pins">
              <table className="w-max text-sm text-left rtl:text-right text-gray-500">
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
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center p-10 border rounded-md mt-10">
            <p>Select a Campus to populate pins</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default ReportPins;

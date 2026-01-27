import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import NotFound from "../../components/NotFound";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { submitRequest } from "../../utils/submitRequest";
import Navigation from "./components/Navigation";
// import MobileSideBar from "../../components/MobileSideBar";
import { menuItems } from "../../utils/menuItems";

function SchoolStudentList() {

    const [school, setSchool] = useState(null);
      const [branding, setBranding] = useState([]);
      const { sid } = useParams();
      const { isLoading, setIsLoading } = useLoadingContext();
      const { setModalStatus } = useModalContext();
      console.log(sid)
    
      useEffect(() => {
        submitRequest({
          url: `/academy/school`,
          method: "GET",
          params: { school_id: sid },
          setIsLoading,
          onSuccess: (res) => {
            if (res.status == "success") {
              setSchool(res.data);
            } else setSchool(false);
          },
          onError: (res) => {
            setSchool(false);
          },
        });
      }, []);


    return (
        <>
            {/* <MobileSideBar menuTitle={""} menuItems={menuItems("main")} /> */}
            <main>

                    <h1>hello</h1>

            </main>

        </>
    )
}

export default SchoolStudentList
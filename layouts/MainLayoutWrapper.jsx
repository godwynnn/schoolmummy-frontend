import "react-toastify/dist/ReactToastify.css";

import MainLayout from "./MainLayout";

export function MainLayoutWrapper({ rightSidebarComponents }) {
  return (
    <>
      <MainLayout rightSidebarComponent={rightSidebarComponents} />
    </>
  );
}

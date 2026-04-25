import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import CreateUserModal from "@components/common/CreateUserModal/CreateUserModal";

const GlobalModalHandler = () => {
  const [showModal, setShowModal] = useState(false);
  const location = useLocation();
  useEffect(() => {

    const handleOpenModal = () => {
      if (location.pathname.startsWith("/permission")) {  
        setShowModal(true);
      }
    };

    window.addEventListener("openPermissionModal", handleOpenModal);

    return () => {
      window.removeEventListener("openPermissionModal", handleOpenModal);
    };
  }, [location.pathname]);

  return (
    <>
      {showModal && (
        <CreateUserModal onClose={() => setShowModal(false)} />
      )}
    </>
  );
};

export default GlobalModalHandler;
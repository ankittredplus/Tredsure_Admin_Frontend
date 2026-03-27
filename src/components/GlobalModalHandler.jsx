import { useEffect, useState } from "react";
import CreateUserModal from "./common/CreateUserModal/CreateUserModal";

const GlobalModalHandler = () => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    console.log("GLOBAL MODAL MOUNTED ✅");

    const handleOpenModal = (e) => {
      console.log("MODAL EVENT RECEIVED ✅");
      setShowModal(true);
    };

    window.addEventListener("openMasterModal", handleOpenModal);

    return () => {
      window.removeEventListener("openMasterModal", handleOpenModal);
    };
  }, []);

  return (
    <>
      {showModal && (
        <CreateUserModal onClose={() => setShowModal(false)} />
      )}
    </>
  );
};

export default GlobalModalHandler;
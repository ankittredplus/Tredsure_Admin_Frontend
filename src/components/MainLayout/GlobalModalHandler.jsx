import { useEffect, useState } from "react";
import CreateUserModal from "@components/common/CreateUserModal/CreateUserModal";

const GlobalModalHandler = () => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {

    const handleOpenModal = (e) => {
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
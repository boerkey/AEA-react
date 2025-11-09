import React from "react";
import Modal from "react-native-modal";

const ArenaBattleTypeModal = ({isVisible, onClose}) => {
    return <Modal onBackButtonPress={onClose} onBackdropPress={onClose}></Modal>;
};

export default ArenaBattleTypeModal;

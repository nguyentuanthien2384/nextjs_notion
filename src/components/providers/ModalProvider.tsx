"use client";

import CoverImageModal from "../modal/CoverImageModal";
import SettingsModal from "../modal/SettingsModal";

export default function ModalProvider() {
  return (
    <>
      <SettingsModal />
      <CoverImageModal />
    </>
  );
}

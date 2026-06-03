import { useState } from "react";
import ApplicationModal from "../../components/ApplicationModal/ApplicationModal";

const [isModalOpen, setIsModalOpen] =
  useState(false);

  <ApplicationModal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
/>
import { useState } from "react"


const useToggle = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  function toggle() {
    setIsOpen(previous => !previous)
  }

  return { isOpen, toggle}
}

export default useToggle;
import { useToastStore } from "../store/toast"
import { CloseIcon } from "./Icons"

function Toast() {
  const message = useToastStore((s) => s.message)
  const hide = useToastStore((s) => s.hide)

  if (!message) return null

  return (
    <div className="toast toast-end toast-bottom">
      <div className="alert alert-info flex items-center gap-4 pr-2 shadow-lg">
        <span>{message}</span>
        <button onClick={hide} className="btn btn-ghost btn-xs btn-square">
          <CloseIcon className="size-4" />
        </button>
      </div>
    </div>
  )
}

export default Toast

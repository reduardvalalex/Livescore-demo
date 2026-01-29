export default function LoginModal({ onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-window"
        onClick={(e) => e.stopPropagation()} // keep clicks inside from closing
      >
        <h2>Log in</h2>
        <p className="modal-subtitle">Demo only · not functional</p>

        <form className="modal-form">
          <label>
            Email
            <input type="email" placeholder="you@example.com" />
          </label>
          <label>
            Password
            <input type="password" placeholder="••••••••" />
          </label>
          <button type="button" className="primary modal-submit">
            Continue
          </button>
        </form>

        <button className="ghost modal-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  )
}
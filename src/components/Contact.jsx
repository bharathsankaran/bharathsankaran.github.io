import { me } from '../content.js'
import CopyButton from './CopyButton.jsx'
import ResumeLink from './ResumeLink.jsx'

export default function Contact({ openResume }) {
  return (
    <footer className="room end" id="contact">
      <div className="in sec">
        <h2>Talk to me about mainframe or modernization work</h2>
        <a className="mail" href={`mailto:${me.email}`}>
          {me.email}
        </a>
        <div className="go">
          <CopyButton getText={() => me.email}>Copy email address</CopyButton>
          <a className="btn line" href={me.linkedin} target="_blank" rel="noopener">
            Open my LinkedIn
          </a>
          <ResumeLink className="btn line">Download resume (PDF)</ResumeLink>
          <button className="btn line" type="button" onClick={openResume}>
            Read it here
          </button>
        </div>
        <small>
          {me.name}, {me.place}. This site has no client data and no company code.
        </small>
      </div>
    </footer>
  )
}

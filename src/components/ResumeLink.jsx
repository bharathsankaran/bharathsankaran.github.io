import { me } from '../content.js'

// Downloads the PDF from the public folder
export default function ResumeLink({ className, children }) {
  return (
    <a className={className} href={import.meta.env.BASE_URL + me.resumeFile} download={me.resumeFile}>
      {children}
    </a>
  )
}

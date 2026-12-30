import { useRef } from 'react'

export default function About() {
  const box = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button style={{ fontSize: '2rem', padding: '1rem 3rem' }} onClick={() => box.current?.showModal()}>About</button>
      <dialog ref={box} style={{ maxWidth: '32rem' }}>
        <h2>About</h2>
        <p>{"Here are two plain sentences for the About popup of a personal website about the history of pirates:\n\n1.  I\u2019ve spent a lifetime exploring the tales of daring captains and hidden treasures.\n2.  I\u2019m fascinated by the stories of those who sailed the seas and challenged the law."}</p>
        <p>{"AI helped write the code and text and find sources. Historical claims are to be checked against cited sources."}</p>
        <button onClick={() => box.current?.close()}>Close</button>
      </dialog>
    </>
  )
}

'use client';
import Image from 'next/image';
import myImage from '../../../public/images/Reverb-waveform.png';

// You can write any HTML/JSX, JavaScript logic (useState, useEffect, event handlers),
// media (<Image>, <video>, <iframe>), or custom components (e.g. <CodeBlock />) here.
// Remove 'use client' above if this project page only needs static HTML/JSX.

export default function revernContent() {
  return (
    <>
      <div
        className="w-full max-w-[600px] rounded-2xl border border-black/25 bg-white/40 flex items-center justify-center text-xs font-bold uppercase tracking-widest text-neutral-500"
        aria-label="Project image placeholder"
      >
        <Image src={myImage} alt="Reverb effect waveform" width={600} className="project-image" />
      </div>
      <p className="w-full text-center">
        Reverb effect waveform vs dry input
      </p>

      {/* Example media options:
      <Image src={myImage} alt="Project preview" width={600} className="project-image" />
      <video controls className="project-image" src="/videos/demo.mp4" />
      */}

      <div className="section-label relative text-center">
        DESCRIPTION
      </div>
      <p className="page-copy relative text-sm sm:text-base max-w-3xl text-center">
        I&apos;m building a digital reverb guitar pedal using an STM32H7 microcontroller, programmed in C using the CMSIS framework.
      </p>

      <p className="page-copy relative text-sm sm:text-base max-w-3xl text-center">
        Here is a dry guitar signal (synthesized), and its resulting hardware-in-loop test output from the STM32 (USB Audio Class):
        <iframe width="560" height="315" src="https://www.youtube.com/embed/NB_0nXvHtb8?si=3XAOB1IVt9_JFtRb" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>

        More information on this project will be in the documentation within the {" "}
        <a href="https://github.com/jpsteckel/DigitalReverb" target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
          repository
        </a>
      </p >
      <div className="section-label relative text-center">
        STATUS
      </div>
      <p className="page-copy relative text-sm sm:text-base max-w-3xl text-center">
        I currently have a 4-channel feedback-delay implemented with mutually prime delay lengths, but you can still hear discrete echoes. I plan to next create a reverb algorithm based on a network of diffusion steps to achieve a more natural and continuous reverb effect.
      </p>
    </>
  );
}

import Image from "next/image";
import proj1pic1 from "../../../public/images/mesh1.jpeg";
import proj1pic2 from "../../../public/images/mesh4.jpeg";

export default function MintasticContent() {
  return (
    <>
      <Image
        src={proj1pic1}
        alt="Altoids Tin Meshtastic Node"
        width={600}
        className="project-image"
      />

      <div className="section-label relative text-center">
        DESCRIPTION
      </div>
      <p className="page-copy relative text-sm sm:text-base max-w-3xl text-center">
        I&apos;ve designed this custom meshtastic node to fit inside an Altoids tin. The node is based on the ESP32 microcontroller and SX1262 LoRa transceiver. The node is powered by a 3.7V LiPo battery and has a built-in charging circuit. The node is also equipped with a small LCD display to show the current status of the node and the mesh network.
      </p>

      <div className="section-label relative text-center">
        STATUS
      </div>
      <p className="page-copy relative text-sm sm:text-base max-w-3xl text-center">
        After assembly and testing, I found two design errors that, while not stopping the board from functioning, will call for some redesigning.
      </p>
      <p className="page-copy relative text-sm sm:text-base max-w-3xl text-center">
        First, when I changed from a linear regulator to a switching one, I forgot to make sure the minimum input voltage matched with the battery voltage (3.7V). To fix this for testing, I&apos;ve removed the battery circuitry and soldered the 5V USB power directly to the V_BAT node. This works, but removes battery powered capabilities.
      </p>
      <p className="page-copy relative text-sm sm:text-base max-w-3xl text-center">
        Second, the WIO-SX1262 LoRa module I had selected has an on-module IPEX connector which the RF pin is connected to, meaning the SMA connector I added is disconnected. I found that there is a WIO-SX1262-N module that has the external antenna connection present, which I will use in the future. For now, I&apos;ll just buy an IPEX UHF antenna and use it for testing.
      </p>
      <p className="page-copy relative text-sm sm:text-base max-w-3xl text-center">
        The main lesson I&apos;ve learned from this project is the importance of reviewing my circuits with AI before sending them to be manufactured. I intended to do this project without use of AI, mostly in an effort to learn, but after the release of software like T3CAD (now Backplane), and GPT-6 Astra, the role that AI can play in hardware design is increasingly obvious. In the future, I will always use AI to review my boards and catch errors before fabrication. While it can&apos;t design circuits itself, it can certainly read through datasheets much faster than I can.
      </p>
      <p className="page-copy relative text-sm sm:text-base max-w-3xl text-center">
        Finally, I designed this device without knowing how I would assemble it. For certain components, I chose packages that were much to small to hand-solder realistically (Yes, I hand-soldered 0201 resistors.) I now have the capability to use a hot plate and solder paste to assemble a board, but I will also put more thought into the packages I choose.
      </p>

      <Image
        src={proj1pic2}
        alt="Altoids Tin Meshtastic Node"
        width={600}
        className="project-image"
      />
    </>
  );
}

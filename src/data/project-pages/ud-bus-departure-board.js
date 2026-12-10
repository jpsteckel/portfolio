import Image from "next/image";
import TikTokEmbed from "../../app/components/Tiktok";
import proj2pic1 from "../../../public/images/board.png";

export default function BusDepartureBoardContent() {
  return (
    <>
      <div className="flex flex-col md:flex-row items-center md:items-start justify-center w-full gap-6">
        <Image
          src={proj2pic1}
          alt="Bus Departure Board"
          width={400}
          className="project-image max-w-[400px]"
        />
        <div className="relative flex flex-col items-center text-sm sm:text-base font-bold text-black text-center w-full max-w-md">
          Video I made documenting the process:
          <TikTokEmbed />
        </div>
      </div>

      <div className="section-label relative text-center">
        DESCRIPTION
      </div>
      <p className="page-copy relative text-sm sm:text-base max-w-3xl text-center">
        I created this bus departure board using an ESP32 and a 128x160 OLED screen. The board displays real-time bus departure information, including the current time, bus route, and departure time. I developed and deployed an AWS Lambda function to scrape data from the university&apos;s ETA Transit website and act as an API for the ESP32, which fetches the data every minute and updates the display. The project was built using Python, Docker, the Arduino IDE and C++ programming language.
      </p>

      <div className="section-label relative text-center">
        STATUS
      </div>
      <p className="page-copy relative text-sm sm:text-base max-w-3xl text-center">
        I am finished with this project. I&apos;ve designed a housing for the board and used it successfully for a few months to check bus departure times while living on campus. I plan to make a second version of the board with a larger dot-matrix display and more features, such as displaying the current location of the bus on a map. I may decide to track a larger transit system such as MTA as well in this future version.
      </p>
    </>
  );
}

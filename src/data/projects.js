import proj1pic1 from '../../public/images/mesh1.jpeg';
import proj2pic1 from '../../public/images/board.png';
import proj3pic1 from '../../public/images/click_4-channel_d45.png';

export const projects = [
  {
    slug: 'reverb',
    number: 1,
    title: 'Digital Reverb Pedal',
    shortDescription:
      'Digital reverb guitar pedal built with an STM32H7 microcontroller, programmed in C using the CMSIS framework.',
    thumbnail: proj3pic1,
    thumbnailAlt: 'Project #1 thumbnail placeholder',
    isTemplate: false,
    // externalLink: {
    //   href: 'https://github.com/jpsteckel/...',
    //   label: 'Explore Project',
    //   ariaLabel: 'Open project on GitHub',
    // },
  },
  {
    slug: 'mintastic',
    number: 2,
    title: 'Altoids Tin Meshtastic Node',
    shortDescription:
      'Custom ESP32 and SX1262 LoRa Meshtastic node designed to fit inside an Altoids tin with LiPo battery charging and an LCD status display.',
    thumbnail: proj1pic1,
    thumbnailAlt: 'Altoids Tin Meshtastic Node',
    externalLink: {
      href: 'https://github.com/jpsteckel/mintastic',
      label: 'Explore Mintastic',
      ariaLabel: 'Open the Mintastic project on GitHub',
    },
  },
  {
    slug: 'ud-bus-departure-board',
    number: 3,
    title: 'University of Delaware Bus Departure Board',
    shortDescription:
      'ESP32 and 128x160 OLED display backed by an AWS Lambda API showing real-time campus bus routes and departure times.',
    thumbnail: proj2pic1,
    thumbnailAlt: 'Bus Departure Board',
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

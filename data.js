// Curated starter content. Every record links to a NASA primary source.
// Keep summaries short, and check the source before changing any fact.
window.ATLAS_DATA = {
  planets: [
    { id: 'mercury', name: 'Mercury', type: 'terrestrial', typeLabel: 'Rocky', au: 0.39, year: '88 Earth days', day: '59 Earth days', colour: '#9b8a7d',
      summary: 'The smallest planet and the closest to the Sun. Its thin atmosphere holds little heat, so temperatures swing sharply between day and night.', url: 'https://science.nasa.gov/mercury/' },
    { id: 'venus', name: 'Venus', type: 'terrestrial', typeLabel: 'Rocky', au: 0.72, year: '225 Earth days', day: '243 Earth days (spins backwards)', colour: '#d9a56f',
      summary: 'Similar in size to Earth but wrapped in thick clouds. Its dense atmosphere traps heat, making it the hottest planet in the solar system.', url: 'https://science.nasa.gov/venus/' },
    { id: 'earth', name: 'Earth', type: 'terrestrial', typeLabel: 'Rocky', au: 1, year: '365.25 days', day: '24 hours', colour: '#3f93b5',
      summary: 'Our home, and the only world known to host life. It has liquid water on its surface and an atmosphere rich in nitrogen and oxygen.', url: 'https://science.nasa.gov/earth/facts/' },
    { id: 'mars', name: 'Mars', type: 'terrestrial', typeLabel: 'Rocky', au: 1.52, year: '687 Earth days', day: '24.6 hours', colour: '#c0583f',
      summary: 'A cold, dusty desert world. Iron-rich soil gives it a rusty colour, and robotic rovers have been exploring its surface for decades.', url: 'https://science.nasa.gov/mars/' },
    { id: 'jupiter', name: 'Jupiter', type: 'gas', typeLabel: 'Gas giant', au: 5.2, year: '11.9 Earth years', day: '9.9 hours', colour: '#c9a07a',
      summary: 'The largest planet, with banded clouds and a long-lived storm known as the Great Red Spot.', url: 'https://science.nasa.gov/jupiter/' },
    { id: 'saturn', name: 'Saturn', type: 'gas', typeLabel: 'Gas giant', au: 9.54, year: '29.4 Earth years', day: '10.7 hours', colour: '#d8b98a',
      summary: 'Best known for its bright, wide ring system, which is made mostly of particles of water ice.', url: 'https://science.nasa.gov/saturn/' },
    { id: 'uranus', name: 'Uranus', type: 'ice', typeLabel: 'Ice giant', au: 19.2, year: '84 Earth years', day: '17.2 hours', colour: '#7fc0c6',
      summary: 'A pale blue-green ice giant that rotates on its side, tilted about 98 degrees to its orbit.', url: 'https://science.nasa.gov/uranus/' },
    { id: 'neptune', name: 'Neptune', type: 'ice', typeLabel: 'Ice giant', au: 30.1, year: '165 Earth years', day: '16.1 hours', colour: '#4a6fd0',
      summary: 'The most distant major planet: a dark, cold ice giant with very fast winds.', url: 'https://science.nasa.gov/neptune/' }
  ],
  missions: [
    { id: 'voyager', name: 'Voyager 1 & 2', year: '1977', kicker: 'OUTER PLANETS',
      summary: 'Two spacecraft launched in 1977 to study the outer planets. Voyager 2 is still the only spacecraft to have visited Uranus and Neptune.',
      facts: [['Launched', '1977'], ['Voyager 2 visited', 'Jupiter, Saturn, Uranus, Neptune']],
      url: 'https://science.nasa.gov/mission/voyager/mission-overview/' },
    { id: 'cassini', name: 'Cassini–Huygens', year: '1997', kicker: 'SATURN ORBITER',
      summary: 'Launched in 1997 and in orbit around Saturn from 2004 to 2017. It studied the planet, its rings and its moons, and delivered the Huygens probe to Titan.',
      facts: [['Launched', '1997'], ['Arrived at Saturn', '2004'], ['Mission ended', '2017 (planned plunge into Saturn)']],
      url: 'https://science.nasa.gov/mission/cassini/' },
    { id: 'perseverance', name: 'Perseverance', year: '2020', kicker: 'MARS ROVER',
      summary: 'A rover launched in July 2020 that landed in Mars’s Jezero Crater in February 2021 to look for signs of ancient life and collect rock samples.',
      facts: [['Launched', 'July 2020'], ['Landed', 'February 2021, Jezero Crater']],
      url: 'https://science.nasa.gov/mission/mars-2020-perseverance/' },
    { id: 'webb', name: 'James Webb Space Telescope', year: '2021', kicker: 'SPACE TELESCOPE',
      summary: 'An infrared space telescope launched on 25 December 2021. It observes from about 1.5 million kilometres from Earth, far beyond the Moon.',
      facts: [['Launched', '25 December 2021'], ['Observes mainly in', 'Infrared light']],
      url: 'https://science.nasa.gov/mission/webb/' }
  ],
  quiz: [
    { q: 'Which planet is best known for its prominent ring system?', options: ['Mars', 'Saturn', 'Mercury'], answer: 'Saturn', why: 'Saturn’s rings are made mostly of water-ice particles.' },
    { q: 'Which planet is the hottest?', options: ['Mercury', 'Venus', 'Mars'], answer: 'Venus', why: 'Venus’s thick atmosphere traps heat, so it is hotter than Mercury even though Mercury is closer to the Sun.' },
    { q: 'About how long does sunlight take to reach Earth?', options: ['8 seconds', '8 minutes', '8 hours'], answer: '8 minutes', why: 'Light covers 1 AU in roughly 8 minutes and 20 seconds.' },
    { q: 'Which planet is the largest?', options: ['Jupiter', 'Saturn', 'Neptune'], answer: 'Jupiter', why: 'Jupiter is the largest planet in the solar system.' },
    { q: 'Which spacecraft is the only one to have visited Uranus and Neptune?', options: ['Cassini', 'Voyager 2', 'Perseverance'], answer: 'Voyager 2', why: 'Voyager 2 flew past Uranus in 1986 and Neptune in 1989.' },
    { q: 'What gives Mars its reddish colour?', options: ['Rusty iron minerals', 'Glowing lava', 'Reflected light from Jupiter'], answer: 'Rusty iron minerals', why: 'Iron-rich dust and soil on the surface give Mars its rusty look.' }
  ]
};

export interface ArchivalPhoto {
  src: string;
  alt: string;
  plate: string;
  caption: string;
  credit: string;
  objectPosition?: string;
}

export const MILKHA_PHOTOS: Record<
  'portrait' | 'bindraBaton' | 'londonBaton' | 'khelRattan',
  ArchivalPhoto
> = {
  portrait: {
    src: '/src/assets/images/milkha_portrait.jpg',
    alt: 'Outdoor portrait of legendary Indian sprinter Padma Shri Milkha Singh wearing his signature crimson turban',
    plate: 'Plate 01',
    caption: 'Padma Shri Milkha Singh — fondly remembered worldwide as “The Flying Sikh.”',
    credit: 'Wikimedia Commons (CC BY-SA 3.0) · 145 KB',
    objectPosition: 'object-[center_18%]',
  },
  bindraBaton: {
    src: '/src/assets/images/milkha_bindra_baton.jpg',
    alt: 'Milkha Singh and Olympic gold medalist Abhinav Bindra holding the Commonwealth Games 2010 Queen’s Baton in Chandigarh',
    plate: 'Plate 02',
    caption: 'Milkha Singh alongside Beijing Olympic gold medalist Abhinav Bindra with the Queen’s Baton in Chandigarh (July 3, 2010).',
    credit: 'Press Information Bureau / GODL-India · 159 KB',
    objectPosition: 'object-[center_18%]',
  },
  londonBaton: {
    src: '/src/assets/images/milkha_london_baton_2009.jpg',
    alt: 'Milkha Singh and Olympic boxing medalist Vijender Kumar holding the Queen’s Baton at the launch ceremony in London',
    plate: 'Plate 03',
    caption: 'Milkha Singh and Olympian Vijender Kumar launching the Commonwealth Games Queen’s Baton Relay in London (October 29, 2009).',
    credit: 'Press Information Bureau / GODL-India · 157 KB',
    objectPosition: 'object-[center_18%]',
  },
  khelRattan: {
    src: '/src/assets/images/milkha_khel_rattan_2018.jpg',
    alt: 'Vice President M. Venkaiah Naidu presenting the Panjab University Khel Rattan Award to Padma Shri Milkha Singh in Chandigarh',
    plate: 'Plate 04',
    caption: 'Vice President M. Venkaiah Naidu presenting the Panjab University Khel Rattan Award to Milkha Singh in Chandigarh (March 4, 2018).',
    credit: 'Press Information Bureau / GODL-India · 160 KB',
    objectPosition: 'object-[center_15%]',
  },
};

export interface HeroSplitStat {
  metric: string;
  label: string;
  subtext: string;
}

export const HERO_SPLITS: HeroSplitStat[] = [
  {
    metric: '45.73s',
    label: 'Rome 1960 Olympic 400m',
    subtext: '4th place · Indian national record held for 38 years',
  },
  {
    metric: '4×',
    label: 'Asian Games Gold',
    subtext: 'Tokyo 1958 (200m, 400m) & Jakarta 1962 (400m, 4×400m)',
  },
  {
    metric: '1958',
    label: 'Cardiff Commonwealth Gold',
    subtext: '440 yards (46.6s) · First independent Indian athletics gold',
  },
];

export interface LapChapter {
  id: string;
  meters: string;
  progress: number;
  years: string;
  location: string;
  title: string;
  paragraphs: string[];
  milestoneFact: string;
}

export const LAP_CHAPTERS: LapChapter[] = [
  {
    id: 'lap-1',
    meters: '0m – 100m',
    progress: 25,
    years: '1929 – 1954',
    location: 'Govindpura, Delhi & Indian Army',
    title: 'Partition Survival & Discovering the Track',
    paragraphs: [
      'Born in Govindpura (Muzaffargarh district, Punjab, in undivided India—now Pakistan) in 1929 (official records cite 20 November 1929), Milkha Singh lost his parents and several siblings during the violence of the 1947 Partition before escaping to Delhi as a teenager.',
      'After multiple attempts, he enlisted in the Electrical and Mechanical Engineering (EME) Corps of the Indian Army in 1951. Introduced to competitive running during a mandatory six-mile cross-country race where he finished sixth among hundreds of recruits, he was selected for specialized athletics training under Havildar Gurdev Singh.',
    ],
    milestoneFact: 'Enlisted in the Indian Army EME Corps in 1951, turning regimented training into world-class sprinting.',
  },
  {
    id: 'lap-2',
    meters: '100m – 200m',
    progress: 50,
    years: '1956 – 1959',
    location: 'Melbourne, Tokyo & Cardiff',
    title: 'Double Asian Gold, Cardiff History & Padma Shri',
    paragraphs: [
      'After representing India at the 1956 Melbourne Olympics, Milkha Singh surged onto the world stage in 1958. At the Tokyo Asian Games, he captured gold in both the 200m and 400m events, setting new Games records.',
      'Months later at the 1958 British Empire and Commonwealth Games in Cardiff, Wales, he clocked 46.6 seconds in the 440 yards to win gold—becoming the first athlete from independent India to claim an individual Commonwealth Games athletics gold medal. In 1959, the Government of India honored him with the Padma Shri.',
    ],
    milestoneFact: '1958: Won 3 major international gold medals across Tokyo and Cardiff in a single season.',
  },
  {
    id: 'lap-3',
    meters: '200m – 300m',
    progress: 75,
    years: '1960',
    location: 'Lahore & Stadio Olimpico, Rome',
    title: '“The Flying Sikh” & the 1960 Rome Olympic Final',
    paragraphs: [
      'Invited to an international Indo-Pak athletics meet in Lahore in 1960, Milkha Singh initially hesitated due to painful memories of Partition before being persuaded by Prime Minister Jawaharlal Nehru. After he defeated Pakistan’s champion sprinter Abdul Khaliq in the 200m, President Field Marshal Ayub Khan famously told him he did not run, he flew—bestowing the enduring title “The Flying Sikh.”',
      'At the 1960 Rome Summer Olympics on September 6, 1960, Milkha entered the 400m final as a top medal contender. In a blistering race where the top four all shattered the previous Olympic record of 45.9s, he finished fourth in 45.6s hand-timed (45.73s automatic)—missing bronze by 0.13 seconds while setting an Indian national record that stood unbroken for 38 years until Paramjeet Singh ran 45.70s in 1998.',
    ],
    milestoneFact: 'Sept 6, 1960: Clocked 45.73s in Rome—an Indian 400m national record that endured until 1998.',
  },
  {
    id: 'lap-4',
    meters: '300m – 400m',
    progress: 100,
    years: '1962 – 2021',
    location: 'Jakarta, Tokyo & Chandigarh',
    title: 'Jakarta Triumph, Public Service & Eternal Legacy',
    paragraphs: [
      'Milkha Singh added two more gold medals at the 1962 Asian Games in Jakarta (400m and 4×400m relay) and represented India at his third Olympics in Tokyo (1964). Following retirement from competitive racing, he served as Director of Sports in Punjab and mentored generations of Indian athletes from his home in Chandigarh.',
      'In 2013, he published his autobiography “The Race of My Life” with his daughter Sonia Sanwalka and granted film rights for the acclaimed biopic “Bhaag Milkha Bhaag” for a symbolic ₹1 to support the Milkha Singh Charitable Trust. He passed away in Chandigarh on June 18, 2021, at age 91—five days after his wife Nirmal Kaur.',
    ],
    milestoneFact: '3× Olympian (1956, 1960, 1964), Director of Sports in Punjab, and lifelong champion of Indian athletics.',
  },
];

export type CompetitionFilter = 'all' | 'asian' | 'commonwealth' | 'olympics';

export interface ChampionshipRecord {
  year: string;
  competition: string;
  category: 'asian' | 'commonwealth' | 'olympics';
  city: string;
  event: string;
  result: string;
  time: string;
  note: string;
}

export const CHAMPIONSHIP_RECORDS: ChampionshipRecord[] = [
  {
    year: '1956',
    competition: 'Summer Olympics',
    category: 'olympics',
    city: 'Melbourne, Australia',
    event: '200m & 400m',
    result: 'Olympic Debut (Heats)',
    time: '48.9s (400m)',
    note: 'First Olympic appearance; gaining international exposure that fueled his 1958 breakthrough.',
  },
  {
    year: '1958',
    competition: 'Asian Games',
    category: 'asian',
    city: 'Tokyo, Japan',
    event: '200m',
    result: 'Gold Medal',
    time: '21.6s',
    note: 'Defeated Pakistan’s Abdul Khaliq to capture his first Asian Games title.',
  },
  {
    year: '1958',
    competition: 'Asian Games',
    category: 'asian',
    city: 'Tokyo, Japan',
    event: '400m',
    result: 'Gold Medal',
    time: '47.0s',
    note: 'Completed an iconic sprint double in Tokyo with an Asian Games record.',
  },
  {
    year: '1958',
    competition: 'Commonwealth Games',
    category: 'commonwealth',
    city: 'Cardiff, Wales',
    event: '440 Yards',
    result: 'Gold Medal',
    time: '46.6s',
    note: 'First individual athletics gold medal for independent India in Commonwealth Games history.',
  },
  {
    year: '1960',
    competition: 'Summer Olympics',
    category: 'olympics',
    city: 'Rome, Italy',
    event: '400m Final',
    result: '4th Place',
    time: '45.73s (45.6s hand)',
    note: 'Broke the previous Olympic record (45.9s) and set an Indian national record held for 38 years.',
  },
  {
    year: '1962',
    competition: 'Asian Games',
    category: 'asian',
    city: 'Jakarta, Indonesia',
    event: '400m',
    result: 'Gold Medal',
    time: '46.9s',
    note: 'Successfully defended his continental 400m crown in Jakarta.',
  },
  {
    year: '1962',
    competition: 'Asian Games',
    category: 'asian',
    city: 'Jakarta, Indonesia',
    event: '4×400m Relay',
    result: 'Gold Medal',
    time: '3:10.2',
    note: 'Anchored India’s quartet to relay gold, earning his fourth career Asian Games gold medal.',
  },
  {
    year: '1964',
    competition: 'Summer Olympics',
    category: 'olympics',
    city: 'Tokyo, Japan',
    event: '4×400m Relay',
    result: '3rd Olympic Games',
    time: '3:08.8 (Heats)',
    note: 'Concluded his Olympic career representing India in the 4×400m relay squad.',
  },
];

export interface RomeFinalist {
  rank: string;
  athlete: string;
  country: string;
  handTime: string;
  autoTime: number;
  medal: string;
  isMilkha?: boolean;
}

export const ROME_1960_FINALISTS: RomeFinalist[] = [
  {
    rank: '1st',
    athlete: 'Otis Davis',
    country: 'United States',
    handTime: '44.9s (WR / OR)',
    autoTime: 45.07,
    medal: 'Gold',
  },
  {
    rank: '2nd',
    athlete: 'Carl Kaufmann',
    country: 'United Team of Germany',
    handTime: '44.9s (WR / OR)',
    autoTime: 45.08,
    medal: 'Silver',
  },
  {
    rank: '3rd',
    athlete: 'Malcolm Spence',
    country: 'South Africa',
    handTime: '45.5s',
    autoTime: 45.60,
    medal: 'Bronze',
  },
  {
    rank: '4th',
    athlete: 'Milkha Singh',
    country: 'India',
    handTime: '45.6s (NR)',
    autoTime: 45.73,
    medal: '0.13s off Bronze',
    isMilkha: true,
  },
];

export const HONORS_AND_LEGACY = [
  {
    year: '1959',
    title: 'Padma Shri',
    detail: 'Conferred India’s fourth-highest civilian honor by the Government of India following his historic 1958 Cardiff and Tokyo triumphs.',
  },
  {
    year: '1959',
    title: 'Helms World Trophy',
    detail: 'Honored by the Helms Athletic Foundation in recognition of his dominance in Asian and Commonwealth track and field.',
  },
  {
    year: '2001',
    title: 'Arjuna Award (Declined)',
    detail: 'Named for the Arjuna Award in 2001, Milkha Singh respectfully declined it, remarking that the honor had been offered four decades too late.',
  },
  {
    year: '2013',
    title: 'The Race of My Life & Bhaag Milkha Bhaag',
    detail: 'Published his autobiography co-authored with daughter Sonia Sanwalka, and sold film rights for ₹1 so proceeds would benefit the Milkha Singh Charitable Trust.',
  },
  {
    year: '2018',
    title: 'Panjab University Khel Rattan Award',
    detail: 'Presented by Vice President M. Venkaiah Naidu at the 67th Convocation of Panjab University in Chandigarh on March 4, 2018.',
  },
];

export const PERSONAL_PROFILE = [
  { label: 'Full Name', value: 'Milkha Singh' },
  { label: 'Honored Title', value: 'The Flying Sikh (given by President Ayub Khan in Lahore, 1960)' },
  { label: 'Born', value: '20 November 1929 (official record) · Govindpura, Muzaffargarh, Punjab' },
  { label: 'Passed Away', value: '18 June 2021 (aged 91) · Chandigarh, India' },
  { label: 'Military Service', value: 'Indian Army (EME Corps; promoted to Junior Commissioned Officer)' },
  { label: 'Spouse', value: 'Nirmal Kaur (m. 1963 – d. 13 June 2021), former captain of India women’s volleyball team' },
  { label: 'Children', value: 'Jeev Milkha Singh (international golfer), Aleeza, Mona, and Sonia Sanwalka' },
  { label: 'Post-Track Service', value: 'Director of Sports, Government of Punjab; Founder, Milkha Singh Charitable Trust' },
];

export const ARCHIVAL_SOURCES = [
  {
    title: 'World Athletics & Olympic Games Official Records (1956, 1960, 1964)',
    detail: 'Official race classifications and hand/electronic timing records for the September 6, 1960 Men’s 400m Final in Rome and the 1958 Cardiff Commonwealth Games.',
  },
  {
    title: 'The Race of My Life: An Autobiography (Rupa Publications, 2013)',
    detail: 'Milkha Singh and Sonia Sanwalka’s firsthand account of Partition survival, Indian Army training, the 1960 Lahore meet, and his athletic career.',
  },
  {
    title: 'Press Information Bureau (Government of India) & Wikimedia Commons',
    detail: 'Verified open-licensed photographs (GODL-India and CC BY-SA 3.0) of Milkha Singh, locally optimized between 145 KB and 160 KB.',
  },
  {
    title: 'Commonwealth Games Federation & Asian Games Historical Archives',
    detail: 'Verified medal tallies for Cardiff 1958 (440 yards gold), Tokyo 1958 (200m & 400m gold), and Jakarta 1962 (400m & 4×400m relay gold).',
  },
];

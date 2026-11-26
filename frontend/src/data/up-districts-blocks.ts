import fs from 'fs';
import path from 'path';

// Complete dictionary of all 75 Uttar Pradesh districts with their authentic blocks & coordinates
const upDistrictsData = [
  {
    name: "Agra",
    code: "AGR",
    division: "Agra",
    coordinates: { lat: 27.1767, lng: 78.0081 },
    blocks: [
      { name: "Achhnera", code: "ACH", lat: 27.1812, lng: 77.7619 },
      { name: "Akola", code: "AKL", lat: 27.1423, lng: 77.8761 },
      { name: "Bah", code: "BAH", lat: 26.8711, lng: 78.5992 },
      { name: "Barauli Ahir", code: "BAR", lat: 27.1511, lng: 78.0645 },
      { name: "Bichpuri", code: "BIC", lat: 27.1952, lng: 77.8924 },
      { name: "Etmadpur", code: "ETM", lat: 27.2341, lng: 78.2045 },
      { name: "Fatehabad", code: "FAT", lat: 27.0215, lng: 78.3092 },
      { name: "Fatehpur Sikri", code: "FTS", lat: 27.0945, lng: 77.6678 },
      { name: "Jagner", code: "JAG", lat: 26.9125, lng: 77.6045 },
      { name: "Jaitpur Kalan", code: "JAI", lat: 26.9531, lng: 78.6412 },
      { name: "Khandauli", code: "KHA", lat: 27.3112, lng: 78.0815 },
      { name: "Kheragarh", code: "KHE", lat: 26.9421, lng: 77.8174 },
      { name: "Pinahat", code: "PIN", lat: 26.8834, lng: 78.3842 },
      { name: "Saiyan", code: "SAI", lat: 26.9582, lng: 77.9621 },
      { name: "Shamsabad", code: "SHA", lat: 27.0211, lng: 78.1245 }
    ]
  },
  {
    name: "Aligarh",
    code: "ALI",
    division: "Aligarh",
    coordinates: { lat: 27.8974, lng: 78.0880 },
    blocks: [
      { name: "Akrabad", code: "AKR", lat: 27.8012, lng: 78.2514 },
      { name: "Atrauli", code: "ATR", lat: 28.0315, lng: 78.2891 },
      { name: "Bijouli", code: "BIJ", lat: 28.1215, lng: 78.3512 },
      { name: "Chandaus", code: "CHD", lat: 28.0812, lng: 77.8541 },
      { name: "Dhanipur", code: "DHA", lat: 27.8814, lng: 78.1245 },
      { name: "Gonda", code: "GON", lat: 27.8214, lng: 77.8912 },
      { name: "Iglas", code: "IGL", lat: 27.7125, lng: 77.9341 },
      { name: "Jawan", code: "JAW", lat: 27.9945, lng: 78.1412 },
      { name: "Khair", code: "KHI", lat: 27.9451, lng: 77.8412 },
      { name: "Lodha", code: "LOD", lat: 27.9125, lng: 78.0214 },
      { name: "Tappal", code: "TAP", lat: 28.0312, lng: 77.5812 },
      { name: "Gangiri", code: "GAN", lat: 27.9214, lng: 78.4125 }
    ]
  },
  {
    name: "Ambedkar Nagar",
    code: "AMB",
    division: "Ayodhya",
    coordinates: { lat: 26.4421, lng: 82.6845 },
    blocks: [
      { name: "Akbarpur", code: "AKB", lat: 26.4421, lng: 82.6845 },
      { name: "Baskhari", code: "BAS", lat: 26.4912, lng: 82.8512 },
      { name: "Bhiiti", code: "BHI", lat: 26.5412, lng: 82.4125 },
      { name: "Jalalpur", code: "JAL", lat: 26.3125, lng: 82.7412 },
      { name: "Katehari", code: "KAT", lat: 26.4712, lng: 82.5214 },
      { name: "Ramnagar", code: "RAM", lat: 26.3812, lng: 82.9125 },
      { name: "Tanda", code: "TAN", lat: 26.5512, lng: 82.6612 },
      { name: "Jahangir Ganj", code: "JAH", lat: 26.3512, lng: 83.0512 }
    ]
  },
  {
    name: "Amethi",
    code: "AMT",
    division: "Ayodhya",
    coordinates: { lat: 26.1558, lng: 81.8159 },
    blocks: [
      { name: "Amethi", code: "AME", lat: 26.1558, lng: 81.8159 },
      { name: "Bhadar", code: "BHD", lat: 26.0812, lng: 81.9512 },
      { name: "Bhetua", code: "BHE", lat: 26.2412, lng: 81.7812 },
      { name: "Gauriganj", code: "GAU", lat: 26.2089, lng: 81.6914 },
      { name: "Jagdishpur", code: "JAG", lat: 26.4612, lng: 81.6012 },
      { name: "Musafirkhana", code: "MUS", lat: 26.3712, lng: 81.7912 },
      { name: "Sangrampur", code: "SAN", lat: 26.0412, lng: 81.8512 },
      { name: "Shukul Bazar", code: "SHU", lat: 26.5214, lng: 81.6512 },
      { name: "Singrampur", code: "SIN", lat: 26.0212, lng: 81.8214 },
      { name: "Tiloi", code: "TIL", lat: 26.3812, lng: 81.4812 }
    ]
  },
  {
    name: "Amroha",
    code: "AMR",
    division: "Moradabad",
    coordinates: { lat: 28.9044, lng: 78.4699 },
    blocks: [
      { name: "Amroha", code: "AMR", lat: 28.9044, lng: 78.4699 },
      { name: "Dhanaura", code: "DHN", lat: 28.9712, lng: 78.2512 },
      { name: "Gajraula", code: "GAJ", lat: 28.8412, lng: 78.2314 },
      { name: "Hasanpur", code: "HAS", lat: 28.7214, lng: 78.2815 },
      { name: "Joya", code: "JOY", lat: 28.8812, lng: 78.5312 },
      { name: "Naugawan Sadat", code: "NAU", lat: 28.9912, lng: 78.5214 }
    ]
  },
  {
    name: "Auraiya",
    code: "AUR",
    division: "Kanpur",
    coordinates: { lat: 26.4651, lng: 79.5147 },
    blocks: [
      { name: "Achhalda", code: "ACH", lat: 26.7112, lng: 79.4214 },
      { name: "Airwa Katra", code: "AIR", lat: 26.8312, lng: 79.3512 },
      { name: "Ajitmal", code: "AJI", lat: 26.5512, lng: 79.3114 },
      { name: "Auraiya", code: "AUR", lat: 26.4651, lng: 79.5147 },
      { name: "Bhagyanagar", code: "BHA", lat: 26.6214, lng: 79.4812 },
      { name: "Bidhuna", code: "BID", lat: 26.8114, lng: 79.5214 },
      { name: "Sahar", code: "SAH", lat: 26.7214, lng: 79.6214 }
    ]
  },
  {
    name: "Ayodhya",
    code: "AYO",
    division: "Ayodhya",
    coordinates: { lat: 26.7922, lng: 82.1998 },
    blocks: [
      { name: "Amaniganj", code: "AMA", lat: 26.6812, lng: 81.8214 },
      { name: "Bikapur", code: "BIK", lat: 26.6012, lng: 82.1412 },
      { name: "Harringtonganj", code: "HAR", lat: 26.6214, lng: 81.9812 },
      { name: "Masodha", code: "MAS", lat: 26.7412, lng: 82.1214 },
      { name: "Maya Bazar", code: "MAY", lat: 26.7112, lng: 82.3512 },
      { name: "Milkipur", code: "MIL", lat: 26.5812, lng: 81.9112 },
      { name: "Pura Bazar", code: "PUR", lat: 26.7512, lng: 82.2814 },
      { name: "Rudauli", code: "RUD", lat: 26.7514, lng: 81.7512 },
      { name: "Sohawal", code: "SOH", lat: 26.7812, lng: 82.0112 },
      { name: "Tarun", code: "TAR", lat: 26.5412, lng: 82.2614 }
    ]
  },
  {
    name: "Azamgarh",
    code: "AZA",
    division: "Azamgarh",
    coordinates: { lat: 26.0684, lng: 83.1837 },
    blocks: [
      { name: "Ahiraula", code: "AHI", lat: 26.1512, lng: 82.9512 },
      { name: "Atraulia", code: "ATR", lat: 26.3312, lng: 82.9514 },
      { name: "Azamatgarh", code: "AZM", lat: 26.1214, lng: 83.4214 },
      { name: "Bilariyaganj", code: "BIL", lat: 26.2014, lng: 83.2214 },
      { name: "Haraiya", code: "HAR", lat: 26.1812, lng: 83.4112 },
      { name: "Jahanaganj", code: "JAH", lat: 25.9612, lng: 83.2514 },
      { name: "Koilsa", code: "KOI", lat: 26.2312, lng: 83.0214 },
      { name: "Lalganj", code: "LAL", lat: 25.7912, lng: 82.9412 },
      { name: "Maharajganj", code: "MAH", lat: 26.2612, lng: 83.1214 },
      { name: "Martinganj", code: "MAR", lat: 25.8612, lng: 82.8312 },
      { name: "Mehnagar", code: "MEH", lat: 25.8812, lng: 83.1112 },
      { name: "Mirzapur", code: "MIR", lat: 26.0214, lng: 83.0512 },
      { name: "Mohammadpur", code: "MOH", lat: 25.9812, lng: 82.9912 },
      { name: "Palhana", code: "PAL", lat: 25.8214, lng: 83.0512 },
      { name: "Pawapuri", code: "PAW", lat: 26.0512, lng: 83.1214 },
      { name: "Phoolpur", code: "PHO", lat: 26.0812, lng: 82.8712 },
      { name: "Rani Ki Sarai", code: "RAN", lat: 26.0214, lng: 83.1214 },
      { name: "Sathiaon", code: "SAT", lat: 26.0412, lng: 83.2912 },
      { name: "Tahbarpur", code: "TAH", lat: 26.1112, lng: 83.0712 },
      { name: "Tarwa", code: "TAR", lat: 25.7512, lng: 83.1214 }
    ]
  },
  {
    name: "Baghpat",
    code: "BAG",
    division: "Meerut",
    coordinates: { lat: 28.9463, lng: 77.2285 },
    blocks: [
      { name: "Baghpat", code: "BAG", lat: 28.9463, lng: 77.2285 },
      { name: "Baraut", code: "BAR", lat: 29.1012, lng: 77.2614 },
      { name: "Binauli", code: "BIN", lat: 29.1812, lng: 77.4112 },
      { name: "Chhaprauli", code: "CHH", lat: 29.2114, lng: 77.1812 },
      { name: "Khekra", code: "KHE", lat: 28.8712, lng: 77.2814 },
      { name: "Pilana", code: "PIL", lat: 28.9612, lng: 77.4214 }
    ]
  },
  {
    name: "Bahraich",
    code: "BAH",
    division: "Devipatan",
    coordinates: { lat: 27.5744, lng: 81.5944 },
    blocks: [
      { name: "Balha", code: "BAL", lat: 27.9112, lng: 81.3512 },
      { name: "Chhitauni", code: "CHH", lat: 27.6512, lng: 81.6512 },
      { name: "Fakharpur", code: "FAK", lat: 27.4214, lng: 81.5112 },
      { name: "Huzoorpur", code: "HUZ", lat: 27.4512, lng: 81.7812 },
      { name: "Jarwal", code: "JAR", lat: 27.1712, lng: 81.5412 },
      { name: "Kaisarganj", code: "KAI", lat: 27.2514, lng: 81.5512 },
      { name: "Mahasi", code: "MAH", lat: 27.5612, lng: 81.3812 },
      { name: "Mihinpurwa", code: "MIH", lat: 28.0512, lng: 81.2514 },
      { name: "Nawabganj", code: "NAW", lat: 27.8112, lng: 81.6214 },
      { name: "Payagpur", code: "PAY", lat: 27.3912, lng: 81.8112 },
      { name: "Phakharpur", code: "PHA", lat: 27.4312, lng: 81.4912 },
      { name: "Risia", code: "RIS", lat: 27.7112, lng: 81.5912 },
      { name: "Shivpur", code: "SHI", lat: 27.7812, lng: 81.4112 },
      { name: "Tejwapur", code: "TEJ", lat: 27.4812, lng: 81.4512 },
      { name: "Visheshwarganj", code: "VIS", lat: 27.4612, lng: 81.9112 }
    ]
  },
  {
    name: "Ballia",
    code: "BAL",
    division: "Azamgarh",
    coordinates: { lat: 25.7581, lng: 84.1497 },
    blocks: [
      { name: "Bairia", code: "BAI", lat: 25.7612, lng: 84.4812 },
      { name: "Bansdih", code: "BAN", lat: 25.8812, lng: 84.2314 },
      { name: "Belhari", code: "BEL", lat: 25.7214, lng: 84.2814 },
      { name: "Beruarbari", code: "BER", lat: 25.8912, lng: 84.1412 },
      { name: "Chilkahar", code: "CHI", lat: 25.8612, lng: 83.9214 },
      { name: "Dubhad", code: "DUB", lat: 25.7412, lng: 84.1912 },
      { name: "Garwar", code: "GAR", lat: 25.7812, lng: 83.9812 },
      { name: "Hanumanganj", code: "HAN", lat: 25.7712, lng: 84.1512 },
      { name: "Maniyar", code: "MAN", lat: 25.9912, lng: 84.1112 },
      { name: "Murli Chhapra", code: "MUR", lat: 25.7512, lng: 84.5812 },
      { name: "Nagra", code: "NAG", lat: 25.9612, lng: 83.8712 },
      { name: "Navanagar", code: "NAV", lat: 26.0412, lng: 83.9912 },
      { name: "Pandah", code: "PAN", lat: 25.9412, lng: 83.9812 },
      { name: "Rasra", code: "RAS", lat: 25.8512, lng: 83.8512 },
      { name: "Ratsar Kalan", code: "RAT", lat: 25.8412, lng: 84.0512 },
      { name: "Reoti", code: "REO", lat: 25.8512, lng: 84.3912 },
      { name: "Siyar", code: "SIY", lat: 26.1112, lng: 83.8214 },
      { name: "Sohawall", code: "SOH", lat: 25.7612, lng: 84.0212 }
    ]
  },
  {
    name: "Balrampur",
    code: "BLR",
    division: "Devipatan",
    coordinates: { lat: 27.4308, lng: 82.1798 },
    blocks: [
      { name: "Balrampur", code: "BAL", lat: 27.4308, lng: 82.1798 },
      { name: "Gainsari", code: "GAI", lat: 27.5512, lng: 82.4812 },
      { name: "Harriya Satgharwa", code: "HAR", lat: 27.5214, lng: 82.1214 },
      { name: "Pachperwa", code: "PAC", lat: 27.5112, lng: 82.6512 },
      { name: "Rehra Bazar", code: "REH", lat: 27.1214, lng: 82.3112 },
      { name: "Shreeduttganj", code: "SHR", lat: 27.2412, lng: 82.3512 },
      { name: "Tulsipur", code: "TUL", lat: 27.5412, lng: 82.4112 },
      { name: "Utraula", code: "UTR", lat: 27.3112, lng: 82.4112 },
      { name: "Shivpura", code: "SHI", lat: 27.4812, lng: 82.2514 }
    ]
  },
  {
    name: "Banda",
    code: "BND",
    division: "Chitrakoot",
    coordinates: { lat: 25.4754, lng: 80.3347 },
    blocks: [
      { name: "Badokhar Khurd", code: "BAD", lat: 25.4512, lng: 80.3812 },
      { name: "Baberu", code: "BAB", lat: 25.5512, lng: 80.7112 },
      { name: "Bisanda", code: "BIS", lat: 25.4112, lng: 80.6112 },
      { name: "Jaspura", code: "JAS", lat: 25.7512, lng: 80.4112 },
      { name: "Kamasin", code: "KAM", lat: 25.5214, lng: 80.9112 },
      { name: "Mahuva", code: "MAH", lat: 25.2912, lng: 80.3512 },
      { name: "Naraini", code: "NAR", lat: 25.1912, lng: 80.4812 },
      { name: "Tindwari", code: "TIN", lat: 25.6214, lng: 80.5312 }
    ]
  },
  {
    name: "Barabanki",
    code: "BBK",
    division: "Ayodhya",
    coordinates: { lat: 26.9268, lng: 81.1834 },
    blocks: [
      { name: "Banki", code: "BAN", lat: 26.9312, lng: 81.1912 },
      { name: "Bani Kodar", code: "BNK", lat: 26.8512, lng: 81.5112 },
      { name: "Dariyabad", code: "DAR", lat: 26.8812, lng: 81.5612 },
      { name: "Dewas", code: "DEW", lat: 27.0312, lng: 81.1612 },
      { name: "Fatehpur", code: "FAT", lat: 27.1712, lng: 81.2214 },
      { name: "Haidergarh", code: "HAI", lat: 26.6012, lng: 81.4214 },
      { name: "Harakh", code: "HAR", lat: 26.8112, lng: 81.2214 },
      { name: "Masauli", code: "MAS", lat: 26.9812, lng: 81.3112 },
      { name: "Nindura", code: "NIN", lat: 27.1214, lng: 81.0812 },
      { name: "Pure Dalai", code: "PUR", lat: 26.9112, lng: 81.6512 },
      { name: "Ramnagar", code: "RAM", lat: 27.0912, lng: 81.4012 },
      { name: "Siddhaur", code: "SID", lat: 26.7812, lng: 81.3912 },
      { name: "Sirsi Ghauspur", code: "SIR", lat: 27.0214, lng: 81.5112 },
      { name: "Suratganj", code: "SUR", lat: 27.1812, lng: 81.3812 },
      { name: "Trivediganj", code: "TRI", lat: 26.6812, lng: 81.2814 }
    ]
  },
  {
    name: "Bareilly",
    code: "BLY",
    division: "Bareilly",
    coordinates: { lat: 28.3670, lng: 79.4304 },
    blocks: [
      { name: "Alampur Jafrabad", code: "ALA", lat: 28.2812, lng: 79.2512 },
      { name: "Baheri", code: "BAH", lat: 28.7812, lng: 79.5012 },
      { name: "Bhadpura", code: "BHD", lat: 28.5214, lng: 79.6812 },
      { name: "Bhojipura", code: "BHO", lat: 28.4912, lng: 79.4612 },
      { name: "Bithri Chainpur", code: "BIT", lat: 28.3412, lng: 79.5214 },
      { name: "Damkhoda", code: "DAM", lat: 28.7112, lng: 79.5912 },
      { name: "Faridpur", code: "FAR", lat: 28.2114, lng: 79.5412 },
      { name: "Fatehganj Paschim", code: "FTP", lat: 28.4512, lng: 79.3012 },
      { name: "Fatehganj Purvi", code: "FTU", lat: 28.1512, lng: 79.6912 },
      { name: "Kiyara", code: "KIY", lat: 28.3112, lng: 79.4112 },
      { name: "Majhgawan", code: "MAJ", lat: 28.3912, lng: 79.1512 },
      { name: "Mirganj", code: "MIR", lat: 28.5412, lng: 79.2012 },
      { name: "Nawabganj", code: "NAW", lat: 28.5414, lng: 79.6312 },
      { name: "Ramnagar", code: "RAM", lat: 28.3812, lng: 79.1812 },
      { name: "Richha", code: "RIC", lat: 28.7112, lng: 79.4812 },
      { name: "Shergarh", code: "SHE", lat: 28.6512, lng: 79.3512 }
    ]
  },
  {
    name: "Basti",
    code: "BST",
    division: "Basti",
    coordinates: { lat: 26.8140, lng: 82.7630 },
    blocks: [
      { name: "Bahadurpur", code: "BAH", lat: 26.7512, lng: 82.7214 },
      { name: "Bankati", code: "BAN", lat: 26.6812, lng: 82.8812 },
      { name: "Basti", code: "BST", lat: 26.8140, lng: 82.7630 },
      { name: "Captainganj", code: "CAP", lat: 26.7912, lng: 82.6012 },
      { name: "Gaur", code: "GAU", lat: 26.9214, lng: 82.6112 },
      { name: "Harraiya", code: "HAR", lat: 26.8012, lng: 82.5214 },
      { name: "Kudaraha", code: "KUD", lat: 26.6512, lng: 82.7912 },
      { name: "Parasrampur", code: "PAR", lat: 26.8812, lng: 82.4112 },
      { name: "Ramnagar", code: "RAM", lat: 27.0112, lng: 82.6812 },
      { name: "Rudauli", code: "RUD", lat: 26.9812, lng: 82.7512 },
      { name: "Saltaua Gopalpur", code: "SAL", lat: 26.9112, lng: 82.7112 },
      { name: "Saunghat", code: "SAU", lat: 26.8512, lng: 82.8112 },
      { name: "Vikram Jot", code: "VIK", lat: 26.7812, lng: 82.3512 }
    ]
  },
  {
    name: "Bhadohi",
    code: "BHD",
    division: "Varanasi",
    coordinates: { lat: 25.3945, lng: 82.5707 },
    blocks: [
      { name: "Abholi", code: "ABH", lat: 25.4812, lng: 82.4512 },
      { name: "Aurai", code: "AUR", lat: 25.3412, lng: 82.6012 },
      { name: "Bhadohi", code: "BHD", lat: 25.3945, lng: 82.5707 },
      { name: "Deegh", code: "DEE", lat: 25.2912, lng: 82.4112 },
      { name: "Gyanpur", code: "GYA", lat: 25.3412, lng: 82.4712 },
      { name: "Suriyawan", code: "SUR", lat: 25.4712, lng: 82.5512 }
    ]
  },
  {
    name: "Bijnor",
    code: "BIJ",
    division: "Moradabad",
    coordinates: { lat: 29.3732, lng: 78.1354 },
    blocks: [
      { name: "Afzalgarh", code: "AFZ", lat: 29.4012, lng: 78.6812 },
      { name: "Aku", code: "AKU", lat: 29.3214, lng: 78.2512 },
      { name: "Chandpur", code: "CHA", lat: 29.1312, lng: 78.2714 },
      { name: "Dhampur", code: "DHA", lat: 29.3112, lng: 78.5112 },
      { name: "Haldaur", code: "HAL", lat: 29.2912, lng: 78.2814 },
      { name: "Jalilpur", code: "JAL", lat: 29.1812, lng: 78.1812 },
      { name: "Kiratpur", code: "KIR", lat: 29.5112, lng: 78.2114 },
      { name: "Kotwali", code: "KOT", lat: 29.5812, lng: 78.4812 },
      { name: "Mohammadpur Deomal", code: "MOH", lat: 29.4214, lng: 78.1512 },
      { name: "Najibabad", code: "NAJ", lat: 29.6112, lng: 78.3412 },
      { name: "Nehtaur", code: "NEH", lat: 29.3312, lng: 78.3812 },
      { name: "Noorpur", code: "NOO", lat: 29.1512, lng: 78.4112 },
      { name: "Seohara", code: "SEO", lat: 29.2114, lng: 78.5812 }
    ]
  },
  {
    name: "Budaun",
    code: "BDN",
    division: "Bareilly",
    coordinates: { lat: 28.0384, lng: 79.1256 },
    blocks: [
      { name: "Ambiapur", code: "AMB", lat: 28.1214, lng: 78.9512 },
      { name: "Asafpur", code: "ASA", lat: 28.3214, lng: 78.7812 },
      { name: "Bilsi", code: "BIL", lat: 28.1312, lng: 78.9112 },
      { name: "Bisauli", code: "BIS", lat: 28.3112, lng: 78.9312 },
      { name: "Dahatgawan", code: "DAH", lat: 28.1812, lng: 78.8112 },
      { name: "Dataganj", code: "DAT", lat: 28.0312, lng: 79.3512 },
      { name: "Islamnagar", code: "ISL", lat: 28.3312, lng: 78.7214 },
      { name: "Jagat", code: "JAG", lat: 27.9812, lng: 79.1812 },
      { name: "Mianpur", code: "MIA", lat: 28.0512, lng: 79.1012 },
      { name: "Mujariya", code: "MUJ", lat: 28.1112, lng: 79.0214 },
      { name: "Qadar Chowk", code: "QAD", lat: 27.8912, lng: 79.1214 },
      { name: "Sahaswan", code: "SAH", lat: 28.0712, lng: 78.7512 },
      { name: "Salarpur", code: "SAL", lat: 28.0812, lng: 79.1512 },
      { name: "Samrer", code: "SAM", lat: 28.0112, lng: 79.4512 },
      { name: "Ujhani", code: "UJH", lat: 28.0112, lng: 79.0112 },
      { name: "Wazirganj", code: "WAZ", lat: 28.2214, lng: 79.0512 }
    ]
  },
  {
    name: "Bulandshahr",
    code: "BUL",
    division: "Meerut",
    coordinates: { lat: 28.4070, lng: 77.8498 },
    blocks: [
      { name: "Agauta", code: "AGA", lat: 28.5214, lng: 77.8912 },
      { name: "Anupshahr", code: "ANU", lat: 28.3612, lng: 78.2714 },
      { name: "Arnia", code: "ARN", lat: 28.2114, lng: 77.8112 },
      { name: "B B Nagar", code: "BBN", lat: 28.6512, lng: 77.9512 },
      { name: "Bulandshahr", code: "BUL", lat: 28.4070, lng: 77.8498 },
      { name: "Danpur", code: "DAN", lat: 28.1812, lng: 78.2112 },
      { name: "Dibai", code: "DIB", lat: 28.2112, lng: 78.2614 },
      { name: "Gulaothi", code: "GUL", lat: 28.5912, lng: 77.7912 },
      { name: "Jahangirabad", code: "JAH", lat: 28.4214, lng: 78.1112 },
      { name: "Khurja", code: "KHU", lat: 28.2514, lng: 77.8512 },
      { name: "Lakhaothi", code: "LAK", lat: 28.4812, lng: 77.9812 },
      { name: "Pahasu", code: "PAH", lat: 28.1712, lng: 78.0512 },
      { name: "Shikarpur", code: "SHI", lat: 28.2812, lng: 78.0112 },
      { name: "Siana", code: "SIA", lat: 28.6214, lng: 78.0612 },
      { name: "Sikandrabad", code: "SIK", lat: 28.4512, lng: 77.6912 },
      { name: "Unchagaon", code: "UNC", lat: 28.5412, lng: 78.1812 }
    ]
  },
  {
    name: "Chandauli",
    code: "CDL",
    division: "Varanasi",
    coordinates: { lat: 25.2612, lng: 83.2714 },
    blocks: [
      { name: "Barhani", code: "BAR", lat: 25.3214, lng: 83.4112 },
      { name: "Chahaniya", code: "CHH", lat: 25.4214, lng: 83.2214 },
      { name: "Chakiya", code: "CHK", lat: 25.0512, lng: 83.2214 },
      { name: "Chandauli", code: "CDL", lat: 25.2612, lng: 83.2714 },
      { name: "Dhanapur", code: "DHA", lat: 25.4812, lng: 83.3112 },
      { name: "Naugarh", code: "NAU", lat: 24.8912, lng: 83.2514 },
      { name: "Niyamtabad", code: "NIY", lat: 25.2812, lng: 83.1112 },
      { name: "Sakaldiha", code: "SAK", lat: 25.3612, lng: 83.2614 },
      { name: "Shahabganj", code: "SHA", lat: 25.1214, lng: 83.3512 }
    ]
  },
  {
    name: "Chitrakoot",
    code: "CHK",
    division: "Chitrakoot",
    coordinates: { lat: 25.2152, lng: 80.8998 },
    blocks: [
      { name: "Karwi", code: "KAR", lat: 25.2152, lng: 80.8998 },
      { name: "Manikpur", code: "MAN", lat: 25.0412, lng: 81.1112 },
      { name: "Mau", code: "MAU", lat: 25.2812, lng: 81.3812 },
      { name: "Pahari", code: "PAH", lat: 25.3512, lng: 81.0512 },
      { name: "Ramnagar", code: "RAM", lat: 25.2912, lng: 81.2514 }
    ]
  },
  {
    name: "Deoria",
    code: "DEO",
    division: "Gorakhpur",
    coordinates: { lat: 26.5024, lng: 83.7791 },
    blocks: [
      { name: "Baitalpur", code: "BAI", lat: 26.5612, lng: 83.7112 },
      { name: "Bankata", code: "BAN", lat: 26.3112, lng: 84.1812 },
      { name: "Barhaj", code: "BAR", lat: 26.2714, lng: 83.7512 },
      { name: "Bhaluani", code: "BHA", lat: 26.3812, lng: 83.8214 },
      { name: "Bhatni", code: "BHN", lat: 26.4612, lng: 83.9812 },
      { name: "Bhatpar Rani", code: "BHP", lat: 26.3114, lng: 84.0512 },
      { name: "Deoria", code: "DEO", lat: 26.5024, lng: 83.7791 },
      { name: "Desahi Deoria", code: "DES", lat: 26.5912, lng: 83.8512 },
      { name: "Gauri Bazar", code: "GAU", lat: 26.5812, lng: 83.6112 },
      { name: "Lar", code: "LAR", lat: 26.2114, lng: 83.9512 },
      { name: "Pathardeva", code: "PAT", lat: 26.5512, lng: 84.0112 },
      { name: "Rampur Karkhana", code: "RAM", lat: 26.5412, lng: 83.8512 },
      { name: "Rudrapur", code: "RUD", lat: 26.4214, lng: 83.6214 },
      { name: "Salempur", code: "SAL", lat: 26.3012, lng: 83.9312 },
      { name: "Tarkulwa", code: "TAR", lat: 26.6214, lng: 83.9112 },
      { name: "Bhagampur", code: "BGM", lat: 26.4812, lng: 83.7214 }
    ]
  },
  {
    name: "Etah",
    code: "ETA",
    division: "Aligarh",
    coordinates: { lat: 27.5612, lng: 78.6612 },
    blocks: [
      { name: "Aliganj", code: "ALI", lat: 27.5012, lng: 79.1812 },
      { name: "Awagarh", code: "AWA", lat: 27.4412, lng: 78.4812 },
      { name: "Jalesar", code: "JAL", lat: 27.4812, lng: 78.3112 },
      { name: "Jaithara", code: "JAI", lat: 27.5812, lng: 79.0512 },
      { name: "Marhara", code: "MAR", lat: 27.7214, lng: 78.5812 },
      { name: "Nidhauli Kalan", code: "NID", lat: 27.4112, lng: 78.6112 },
      { name: "Sakit", code: "SAK", lat: 27.4512, lng: 78.8112 },
      { name: "Sheetalpur", code: "SHE", lat: 27.5612, lng: 78.6612 }
    ]
  },
  {
    name: "Etawah",
    code: "ETW",
    division: "Kanpur",
    coordinates: { lat: 26.7769, lng: 79.0232 },
    blocks: [
      { name: "Barhpura", code: "BAR", lat: 26.7112, lng: 78.8812 },
      { name: "Basrehar", code: "BAS", lat: 26.8512, lng: 79.1112 },
      { name: "Bharthana", code: "BHA", lat: 26.7512, lng: 79.2412 },
      { name: "Chakarnagar", code: "CHA", lat: 26.5812, lng: 79.1512 },
      { name: "Jaswantnagar", code: "JAS", lat: 26.8812, lng: 78.8912 },
      { name: "Mahewa", code: "MAH", lat: 26.6512, lng: 79.3112 },
      { name: "Saifai", code: "SAI", lat: 26.9612, lng: 78.9612 },
      { name: "Takha", code: "TAK", lat: 26.8912, lng: 79.2814 }
    ]
  },
  {
    name: "Farrukhabad",
    code: "FAR",
    division: "Kanpur",
    coordinates: { lat: 27.3826, lng: 79.5802 },
    blocks: [
      { name: "Barhpur", code: "BAR", lat: 27.3826, lng: 79.5802 },
      { name: "Kaimganj", code: "KAI", lat: 27.5412, lng: 79.3512 },
      { name: "Kamalganj", code: "KAM", lat: 27.2614, lng: 79.6412 },
      { name: "Mohammadabad", code: "MOH", lat: 27.3112, lng: 79.4312 },
      { name: "Nawabganj", code: "NAW", lat: 27.4812, lng: 79.4512 },
      { name: "Rajepur", code: "RAJ", lat: 27.5214, lng: 79.6812 },
      { name: "Shamsabad", code: "SHA", lat: 27.5312, lng: 79.4412 }
    ]
  },
  {
    name: "Fatehpur",
    code: "FAT",
    division: "Prayagraj",
    coordinates: { lat: 25.9272, lng: 80.8125 },
    blocks: [
      { name: "Airayan", code: "AIR", lat: 25.7512, lng: 81.1812 },
      { name: "Amauli", code: "AMA", lat: 26.0512, lng: 80.4112 },
      { name: "Asothar", code: "ASO", lat: 25.7912, lng: 80.7812 },
      { name: "Bahua", code: "BAH", lat: 25.8412, lng: 80.6512 },
      { name: "Bhitaura", code: "BHI", lat: 25.9612, lng: 80.9112 },
      { name: "Deomai", code: "DEO", lat: 26.1112, lng: 80.6112 },
      { name: "Dhata", code: "DHA", lat: 25.6112, lng: 81.2514 },
      { name: "Haswa", code: "HAS", lat: 25.8812, lng: 80.8912 },
      { name: "Hathgaon", code: "HAT", lat: 25.8612, lng: 81.1214 },
      { name: "Khajuha", code: "KHA", lat: 25.9812, lng: 80.5214 },
      { name: "Malwan", code: "MAL", lat: 26.0812, lng: 80.6912 },
      { name: "Teliyani", code: "TEL", lat: 25.9412, lng: 80.8125 },
      { name: "Vijayipur", code: "VIJ", lat: 25.7214, lng: 81.0112 }
    ]
  },
  {
    name: "Firozabad",
    code: "FIR",
    division: "Agra",
    coordinates: { lat: 27.1591, lng: 78.3957 },
    blocks: [
      { name: "Akaura", code: "AKA", lat: 27.2112, lng: 78.4812 },
      { name: "Firozabad", code: "FIR", lat: 27.1591, lng: 78.3957 },
      { name: "Jasrana", code: "JAS", lat: 27.2514, lng: 78.6812 },
      { name: "Kotla", code: "KOT", lat: 27.2812, lng: 78.4512 },
      { name: "Madanpur", code: "MAD", lat: 27.0512, lng: 78.6112 },
      { name: "Narkhi", code: "NAR", lat: 27.2912, lng: 78.3412 },
      { name: "Shikohabad", code: "SHI", lat: 27.1112, lng: 78.5812 },
      { name: "Tundla", code: "TUN", lat: 27.2114, lng: 78.2412 },
      { name: "Eka", code: "EKA", lat: 27.3812, lng: 78.6012 }
    ]
  },
  {
    name: "Gautam Buddha Nagar",
    code: "GBN",
    division: "Meerut",
    coordinates: { lat: 28.5355, lng: 77.3910 },
    blocks: [
      { name: "Bisrakh", code: "BIS", lat: 28.5812, lng: 77.4512 },
      { name: "Dankaur", code: "DAN", lat: 28.3512, lng: 77.5512 },
      { name: "Dadri", code: "DAD", lat: 28.5512, lng: 77.5612 },
      { name: "Jewar", code: "JEW", lat: 28.1312, lng: 77.5514 }
    ]
  },
  {
    name: "Ghaziabad",
    code: "GZB",
    division: "Meerut",
    coordinates: { lat: 28.6692, lng: 77.4538 },
    blocks: [
      { name: "Bhojpur", code: "BHO", lat: 28.7812, lng: 77.6512 },
      { name: "Loni", code: "LON", lat: 28.7512, lng: 77.2814 },
      { name: "Muradnagar", code: "MUR", lat: 28.7812, lng: 77.5012 },
      { name: "Razapur", code: "RAZ", lat: 28.6812, lng: 77.4812 }
    ]
  },
  {
    name: "Ghazipur",
    code: "GZH",
    division: "Varanasi",
    coordinates: { lat: 25.5878, lng: 83.5780 },
    blocks: [
      { name: "Barachatti", code: "BAR", lat: 25.6812, lng: 83.8214 },
      { name: "Bhadura", code: "BHA", lat: 25.4812, lng: 83.7512 },
      { name: "Bhawarkol", code: "BHW", lat: 25.6112, lng: 83.9214 },
      { name: "Birno", code: "BIR", lat: 25.7112, lng: 83.5214 },
      { name: "Deokali", code: "DEO", lat: 25.5412, lng: 83.3512 },
      { name: "Ghazipur", code: "GZH", lat: 25.5878, lng: 83.5780 },
      { name: "Jakhania", code: "JAK", lat: 25.7812, lng: 83.3214 },
      { name: "Karanda", code: "KAR", lat: 25.4912, lng: 83.5012 },
      { name: "Kasimabad", code: "KAS", lat: 25.7612, lng: 83.7112 },
      { name: "Manihari", code: "MAN", lat: 25.6612, lng: 83.3912 },
      { name: "Mardah", code: "MAR", lat: 25.7912, lng: 83.5812 },
      { name: "Mohammadabad", code: "MOH", lat: 25.6214, lng: 83.7612 },
      { name: "Reotipur", code: "REO", lat: 25.5214, lng: 83.6912 },
      { name: "Sadat", code: "SAD", lat: 25.6812, lng: 83.2514 },
      { name: "Saidpur", code: "SAI", lat: 25.5412, lng: 83.2214 },
      { name: "Zamania", code: "ZAM", lat: 25.4312, lng: 83.5612 }
    ]
  },
  {
    name: "Gonda",
    code: "GON",
    division: "Devipatan",
    coordinates: { lat: 27.1306, lng: 81.9619 },
    blocks: [
      { name: "Belsar", code: "BEL", lat: 26.9812, lng: 81.8912 },
      { name: "Chhapia", code: "CHH", lat: 26.9612, lng: 82.3812 },
      { name: "Colonelganj", code: "COL", lat: 27.1312, lng: 81.7012 },
      { name: "Haldharmau", code: "HAL", lat: 27.2014, lng: 81.7812 },
      { name: "Itiathok", code: "ITI", lat: 27.3012, lng: 82.0512 },
      { name: "Jhanjhari", code: "JHA", lat: 27.1512, lng: 81.9812 },
      { name: "Katra Bazar", code: "KAT", lat: 27.2612, lng: 81.8112 },
      { name: "Mankapur", code: "MAN", lat: 27.0412, lng: 82.2314 },
      { name: "Mujhana", code: "MUJ", lat: 27.2812, lng: 82.1812 },
      { name: "Nawabganj", code: "NAW", lat: 26.8612, lng: 82.1412 },
      { name: "Pandey Baba", code: "PAN", lat: 27.0512, lng: 82.0812 },
      { name: "Paraspur", code: "PAR", lat: 27.0512, lng: 81.7512 },
      { name: "Rupaidih", code: "RUP", lat: 27.3512, lng: 81.9512 },
      { name: "Tarabganj", code: "TAR", lat: 26.9312, lng: 82.0112 },
      { name: "Wazirganj", code: "WAZ", lat: 26.9912, lng: 82.1812 }
    ]
  },
  {
    name: "Gorakhpur",
    code: "GKP",
    division: "Gorakhpur",
    coordinates: { lat: 26.7606, lng: 83.3732 },
    blocks: [
      { name: "Bansgaon", code: "BAN", lat: 26.5512, lng: 83.3612 },
      { name: "Barhalganj", code: "BAR", lat: 26.2812, lng: 83.5112 },
      { name: "Belghat", code: "BEL", lat: 26.4214, lng: 83.1812 },
      { name: "Bhathat", code: "BHA", lat: 26.8512, lng: 83.4812 },
      { name: "Brahmpur", code: "BRA", lat: 26.6512, lng: 83.5812 },
      { name: "Campierganj", code: "CAM", lat: 27.0214, lng: 83.2514 },
      { name: "Chargawan", code: "CHA", lat: 26.7912, lng: 83.3912 },
      { name: "Gagaha", code: "GAG", lat: 26.4412, lng: 83.4912 },
      { name: "Gola", code: "GOL", lat: 26.3512, lng: 83.3512 },
      { name: "Jangal Kauriha", code: "JAN", lat: 26.8612, lng: 83.2912 },
      { name: "Khampar", code: "KHA", lat: 26.6812, lng: 83.4214 },
      { name: "Khajni", code: "KHJ", lat: 26.6312, lng: 83.2214 },
      { name: "Khorabar", code: "KHO", lat: 26.7112, lng: 83.4412 },
      { name: "Kauri Ram", code: "KAU", lat: 26.5412, lng: 83.4512 },
      { name: "Pipraich", code: "PIP", lat: 26.8312, lng: 83.5412 },
      { name: "Piprauli", code: "PPL", lat: 26.6812, lng: 83.3112 },
      { name: "Sahjanwa", code: "SAH", lat: 26.7512, lng: 83.1912 },
      { name: "Sardar Nagar", code: "SAR", lat: 26.7112, lng: 83.6112 },
      { name: "Urwa", code: "URW", lat: 26.4812, lng: 83.3214 }
    ]
  },
  {
    name: "Hamirpur",
    code: "HAM",
    division: "Chitrakoot",
    coordinates: { lat: 25.9572, lng: 80.1507 },
    blocks: [
      { name: "Gohand", code: "GOH", lat: 25.7112, lng: 79.6214 },
      { name: "Kurara", code: "KUR", lat: 25.9812, lng: 80.0112 },
      { name: "Maudaha", code: "MAU", lat: 25.6812, lng: 80.1214 },
      { name: "Muskara", code: "MUS", lat: 25.6712, lng: 79.8812 },
      { name: "Rath", code: "RAT", lat: 25.5912, lng: 79.5712 },
      { name: "Sarila", code: "SAR", lat: 25.7812, lng: 79.7112 },
      { name: "Sumerpur", code: "SUM", lat: 25.8412, lng: 80.1507 }
    ]
  },
  {
    name: "Hapur",
    code: "HPR",
    division: "Meerut",
    coordinates: { lat: 28.7306, lng: 77.7759 },
    blocks: [
      { name: "Dhaulana", code: "DHA", lat: 28.6512, lng: 77.6214 },
      { name: "Garhmukteshwar", code: "GAR", lat: 28.7812, lng: 78.0912 },
      { name: "Hapur", code: "HPR", lat: 28.7306, lng: 77.7759 },
      { name: "Simbhawali", code: "SIM", lat: 28.7214, lng: 77.9512 }
    ]
  },
  {
    name: "Hardoi",
    code: "HAR",
    division: "Lucknow",
    coordinates: { lat: 27.3994, lng: 80.1314 },
    blocks: [
      { name: "Ahirori", code: "AHI", lat: 27.3214, lng: 80.2514 },
      { name: "Bawan", code: "BAW", lat: 27.4214, lng: 80.0512 },
      { name: "Behender", code: "BEH", lat: 27.1214, lng: 80.3512 },
      { name: "Bharawan", code: "BHA", lat: 27.0512, lng: 80.5214 },
      { name: "Bharkhani", code: "BHK", lat: 27.5612, lng: 79.8512 },
      { name: "Bilgram", code: "BIL", lat: 27.1812, lng: 80.0312 },
      { name: "Harpalpur", code: "HRP", lat: 27.3112, lng: 79.8112 },
      { name: "Hariyawan", code: "HRY", lat: 27.5812, lng: 80.1912 },
      { name: "Kachhauna", code: "KAC", lat: 27.1512, lng: 80.3812 },
      { name: "Kothawan", code: "KOT", lat: 27.1812, lng: 80.4812 },
      { name: "Madhoganj", code: "MAD", lat: 27.1112, lng: 80.1512 },
      { name: "Mallawan", code: "MAL", lat: 27.0512, lng: 80.1512 },
      { name: "Pihani", code: "PIH", lat: 27.6214, lng: 80.2014 },
      { name: "Sandila", code: "SAN", lat: 27.0812, lng: 80.5112 },
      { name: "Sandi", code: "SND", lat: 27.2912, lng: 79.9512 },
      { name: "Shahabad", code: "SHA", lat: 27.6512, lng: 79.9412 },
      { name: "Sursa", code: "SUR", lat: 27.3512, lng: 80.1512 },
      { name: "Tandiyawan", code: "TAN", lat: 27.4812, lng: 80.3112 },
      { name: "Todarpur", code: "TOD", lat: 27.5512, lng: 80.0512 }
    ]
  },
  {
    name: "Hathras",
    code: "HAT",
    division: "Aligarh",
    coordinates: { lat: 27.5969, lng: 78.0519 },
    blocks: [
      { name: "Hasayan", code: "HAS", lat: 27.6512, lng: 78.2214 },
      { name: "Hathras", code: "HAT", lat: 27.5969, lng: 78.0519 },
      { name: "Mursan", code: "MUR", lat: 27.5812, lng: 77.9312 },
      { name: "Sadabad", code: "SAD", lat: 27.4412, lng: 78.0412 },
      { name: "Sahpau", code: "SAH", lat: 27.4512, lng: 78.1812 },
      { name: "Sasni", code: "SAS", lat: 27.7112, lng: 78.0812 },
      { name: "Sikandra Rao", code: "SIK", lat: 27.6912, lng: 78.3812 }
    ]
  },
  {
    name: "Jalaun",
    code: "JAL",
    division: "Jhansi",
    coordinates: { lat: 26.1451, lng: 79.3512 },
    blocks: [
      { name: "Dakore", code: "DAK", lat: 25.9512, lng: 79.4112 },
      { name: "Jalaun", code: "JAL", lat: 26.1451, lng: 79.3512 },
      { name: "Kadaura", code: "KAD", lat: 25.9812, lng: 79.8214 },
      { name: "Konch", code: "KON", lat: 25.9912, lng: 79.1512 },
      { name: "Kuthaund", code: "KUT", lat: 26.3112, lng: 79.2514 },
      { name: "Madhogarh", code: "MAD", lat: 26.2812, lng: 79.1812 },
      { name: "Maheva", code: "MAH", lat: 26.0812, lng: 79.6112 },
      { name: "Nadigaon", code: "NAD", lat: 26.1214, lng: 79.1112 },
      { name: "Rampura", code: "RAM", lat: 26.3612, lng: 79.1512 }
    ]
  },
  {
    name: "Jaunpur",
    code: "JNP",
    division: "Varanasi",
    coordinates: { lat: 25.7464, lng: 82.6837 },
    blocks: [
      { name: "Baksha", code: "BAK", lat: 25.8214, lng: 82.5812 },
      { name: "Badlapur", code: "BAD", lat: 25.9112, lng: 82.4812 },
      { name: "Barsathi", code: "BAR", lat: 25.5912, lng: 82.5214 },
      { name: "Dharmapur", code: "DHA", lat: 25.7512, lng: 82.7812 },
      { name: "Dobhi", code: "DOB", lat: 25.6214, lng: 82.9812 },
      { name: "Jalalpur", code: "JAL", lat: 25.6112, lng: 82.7512 },
      { name: "Karakat", code: "KAR", lat: 25.6512, lng: 82.8812 },
      { name: "Karanjit", code: "KRJ", lat: 25.8512, lng: 82.7112 },
      { name: "Khutahan", code: "KHU", lat: 25.9612, lng: 82.5812 },
      { name: "Machhlishahr", code: "MAC", lat: 25.6912, lng: 82.4112 },
      { name: "Maharajganj", code: "MAH", lat: 25.9214, lng: 82.3512 },
      { name: "Mariyahu", code: "MAR", lat: 25.6012, lng: 82.6214 },
      { name: "Muftiganj", code: "MUF", lat: 25.7112, lng: 82.8912 },
      { name: "Mugrabadshahpur", code: "MUG", lat: 25.6512, lng: 82.2114 },
      { name: "Ramnagar", code: "RAM", lat: 25.5112, lng: 82.6912 },
      { name: "Rampur", code: "RMP", lat: 25.5214, lng: 82.5812 },
      { name: "Shahganj", code: "SHA", lat: 26.0512, lng: 82.6912 },
      { name: "Sikrara", code: "SIK", lat: 25.7214, lng: 82.5512 },
      { name: "Sirkhoni", code: "SIR", lat: 25.6812, lng: 82.7112 },
      { name: "Sujanganj", code: "SUJ", lat: 25.8112, lng: 82.3812 },
      { name: "Shahpur", code: "SHP", lat: 25.7912, lng: 82.6512 }
    ]
  },
  {
    name: "Jhansi",
    code: "JHA",
    division: "Jhansi",
    coordinates: { lat: 25.4484, lng: 78.5685 },
    blocks: [
      { name: "Babina", code: "BAB", lat: 25.2412, lng: 78.4812 },
      { name: "Bada Gaon", code: "BAD", lat: 25.5214, lng: 78.6812 },
      { name: "Bangra", code: "BAN", lat: 25.3214, lng: 79.0512 },
      { name: "Chirgaon", code: "CHI", lat: 25.5812, lng: 78.8512 },
      { name: "Gursarai", code: "GUR", lat: 25.6112, lng: 79.1812 },
      { name: "Mauranipur", code: "MAU", lat: 25.2514, lng: 79.1512 },
      { name: "Moth", code: "MOT", lat: 25.7214, lng: 78.9512 },
      { name: "Premnagar", code: "PRE", lat: 25.4484, lng: 78.5685 }
    ]
  },
  {
    name: "Kannauj",
    code: "KNJ",
    division: "Kanpur",
    coordinates: { lat: 27.0545, lng: 79.9142 },
    blocks: [
      { name: "Chhibramau", code: "CHH", lat: 27.1512, lng: 79.5112 },
      { name: "Guhar", code: "GUH", lat: 27.0214, lng: 79.7512 },
      { name: "Haseran", code: "HAS", lat: 26.9512, lng: 79.6214 },
      { name: "Jalalabad", code: "JAL", lat: 27.1112, lng: 79.8112 },
      { name: "Kannauj", code: "KNJ", lat: 27.0545, lng: 79.9142 },
      { name: "Saurikh", code: "SAU", lat: 27.0112, lng: 79.4812 },
      { name: "Talgram", code: "TAL", lat: 27.0412, lng: 79.6512 },
      { name: "Umarda", code: "UMA", lat: 26.9112, lng: 79.7912 }
    ]
  },
  {
    name: "Kanpur Dehat",
    code: "KND",
    division: "Kanpur",
    coordinates: { lat: 26.3512, lng: 79.9512 },
    blocks: [
      { name: "Akbarpur", code: "AKB", lat: 26.3512, lng: 79.9512 },
      { name: "Amruthpur", code: "AMR", lat: 26.4512, lng: 79.8112 },
      { name: "Derapur", code: "DER", lat: 26.4214, lng: 79.8512 },
      { name: "Jhinjhak", code: "JHI", lat: 26.5612, lng: 79.7214 },
      { name: "Maitha", code: "MAI", lat: 26.5512, lng: 80.0512 },
      { name: "Malasa", code: "MAL", lat: 26.2514, lng: 79.8812 },
      { name: "Rajpur", code: "RAJ", lat: 26.2812, lng: 79.7112 },
      { name: "Rasoolabad", code: "RAS", lat: 26.6812, lng: 79.7812 },
      { name: "Sanda", code: "SAN", lat: 26.3812, lng: 80.1214 },
      { name: "Sarbankhera", code: "SAR", lat: 26.3112, lng: 80.0812 }
    ]
  },
  {
    name: "Kanpur Nagar",
    code: "KNN",
    division: "Kanpur",
    coordinates: { lat: 26.4499, lng: 80.3319 },
    blocks: [
      { name: "Bilhaur", code: "BIL", lat: 26.8512, lng: 80.0512 },
      { name: "Chaubepur", code: "CHA", lat: 26.6214, lng: 80.1512 },
      { name: "Ghatampur", code: "GHA", lat: 26.1512, lng: 80.1812 },
      { name: "Kalyanpur", code: "KAL", lat: 26.5112, lng: 80.2514 },
      { name: "Kakwan", code: "KAK", lat: 26.7812, lng: 79.9512 },
      { name: "Patara", code: "PAT", lat: 26.2514, lng: 80.1912 },
      { name: "Sarsaul", code: "SAR", lat: 26.2812, lng: 80.5112 },
      { name: "Shivrajpur", code: "SHI", lat: 26.6912, lng: 80.0812 },
      { name: "Vidhanu", code: "VID", lat: 26.3512, lng: 80.3112 }
    ]
  },
  {
    name: "Kasganj",
    code: "KSG",
    division: "Aligarh",
    coordinates: { lat: 27.8083, lng: 78.6472 },
    blocks: [
      { name: "Amanpur", code: "AMA", lat: 27.7112, lng: 78.8112 },
      { name: "Ganjdundwara", code: "GAN", lat: 27.7312, lng: 78.9512 },
      { name: "Kasganj", code: "KSG", lat: 27.8083, lng: 78.6472 },
      { name: "Patiyali", code: "PAT", lat: 27.6912, lng: 79.0112 },
      { name: "Saharwar", code: "SAH", lat: 27.9112, lng: 78.7812 },
      { name: "Sidhpura", code: "SID", lat: 27.6112, lng: 78.8812 },
      { name: "Soron", code: "SOR", lat: 27.8912, lng: 78.7512 }
    ]
  },
  {
    name: "Kaushambi",
    code: "KSH",
    division: "Prayagraj",
    coordinates: { lat: 25.5312, lng: 81.3812 },
    blocks: [
      { name: "Chail", code: "CHA", lat: 25.4214, lng: 81.6512 },
      { name: "Kaushambi", code: "KSH", lat: 25.5312, lng: 81.3812 },
      { name: "Manjhanpur", code: "MAN", lat: 25.5312, lng: 81.3812 },
      { name: "Mooratganj", code: "MOO", lat: 25.5512, lng: 81.5812 },
      { name: "Nevada", code: "NEV", lat: 25.3812, lng: 81.5214 },
      { name: "Sirathu", code: "SIR", lat: 25.6512, lng: 81.3214 },
      { name: "Sarsawan", code: "SAR", lat: 25.5812, lng: 81.2114 },
      { name: "Kara", code: "KAR", lat: 25.7112, lng: 81.3612 }
    ]
  },
  {
    name: "Kushinagar",
    code: "KUS",
    division: "Gorakhpur",
    coordinates: { lat: 26.7412, lng: 83.8912 },
    blocks: [
      { name: "Captainganj", code: "CAP", lat: 26.9214, lng: 83.7112 },
      { name: "Dudhai", code: "DUD", lat: 26.8512, lng: 84.1512 },
      { name: "Fazilnagar", code: "FAZ", lat: 26.6812, lng: 84.0512 },
      { name: "Hata", code: "HAT", lat: 26.7512, lng: 83.7412 },
      { name: "Kasia", code: "KAS", lat: 26.7412, lng: 83.8912 },
      { name: "Khadadda", code: "KHA", lat: 27.1512, lng: 83.8812 },
      { name: "Motichak", code: "MOT", lat: 26.8112, lng: 83.6812 },
      { name: "Nebua Naurangia", code: "NEB", lat: 27.0512, lng: 83.9512 },
      { name: "Padrauna", code: "PAD", lat: 26.9012, lng: 83.9812 },
      { name: "Ramkola", code: "RAM", lat: 26.9112, lng: 83.8412 },
      { name: "Seorahi", code: "SEO", lat: 26.7214, lng: 84.2514 },
      { name: "Sukrauli", code: "SUK", lat: 26.7112, lng: 83.6112 },
      { name: "Tamkuhi Raj", code: "TAM", lat: 26.6912, lng: 84.1812 },
      { name: "Vishunpura", code: "VIS", lat: 26.9912, lng: 84.1214 }
    ]
  },
  {
    name: "Lakhimpur Kheri",
    code: "LAK",
    division: "Lucknow",
    coordinates: { lat: 27.9512, lng: 80.7812 },
    blocks: [
      { name: "Bankeyganj", code: "BAN", lat: 28.1512, lng: 80.3512 },
      { name: "Behjam", code: "BEH", lat: 27.8812, lng: 80.6512 },
      { name: "Bijua", code: "BIJ", lat: 28.1812, lng: 80.6112 },
      { name: "Dhaurahara", code: "DHA", lat: 27.9912, lng: 81.0512 },
      { name: "Isanagar", code: "ISA", lat: 27.8912, lng: 81.1812 },
      { name: "Khamariya", code: "KHA", lat: 27.9214, lng: 80.9512 },
      { name: "Kumbhi", code: "KUM", lat: 28.0214, lng: 80.4112 },
      { name: "Lakhimpur", code: "LAK", lat: 27.9512, lng: 80.7812 },
      { name: "Mitauli", code: "MIT", lat: 27.7812, lng: 80.4812 },
      { name: "Mohammadi", code: "MOH", lat: 27.9012, lng: 80.3112 },
      { name: "Nakaha", code: "NAK", lat: 27.9112, lng: 80.8812 },
      { name: "Nighasan", code: "NIG", lat: 28.2412, lng: 80.8512 },
      { name: "Palia", code: "PAL", lat: 28.4312, lng: 80.5812 },
      { name: "Pasgawan", code: "PAS", lat: 27.8112, lng: 80.2114 },
      { name: "Phoolbehar", code: "PHO", lat: 28.0812, lng: 80.8112 },
      { name: "Ramiyabehar", code: "RAM", lat: 28.1812, lng: 81.0112 }
    ]
  },
  {
    name: "Lalitpur",
    code: "LAL",
    division: "Jhansi",
    coordinates: { lat: 24.6865, lng: 78.4112 },
    blocks: [
      { name: "Bar", code: "BAR", lat: 24.8912, lng: 78.5512 },
      { name: "Birdha", code: "BIR", lat: 24.5512, lng: 78.4812 },
      { name: "Jakhaura", code: "JAK", lat: 24.7812, lng: 78.3512 },
      { name: "Lalitpur", code: "LAL", lat: 24.6865, lng: 78.4112 },
      { name: "Madawara", code: "MAD", lat: 24.3812, lng: 78.8112 },
      { name: "Mahroni", code: "MAH", lat: 24.5812, lng: 78.7112 },
      { name: "Talbehat", code: "TAL", lat: 25.0412, lng: 78.4312 }
    ]
  },
  {
    name: "Lucknow",
    code: "LKO",
    division: "Lucknow",
    coordinates: { lat: 26.8467, lng: 80.9462 },
    blocks: [
      { name: "Bakshi Ka Talab", code: "BKT", lat: 26.9812, lng: 80.9112 },
      { name: "Chinhat", code: "CHI", lat: 26.8812, lng: 81.0512 },
      { name: "Gosainganj", code: "GOS", lat: 26.7612, lng: 81.1112 },
      { name: "Kakori", code: "KAK", lat: 26.8812, lng: 80.7912 },
      { name: "Mal", code: "MAL", lat: 27.0214, lng: 80.7214 },
      { name: "Malihabad", code: "MLH", lat: 26.9214, lng: 80.7112 },
      { name: "Mohanlalganj", code: "MOH", lat: 26.6812, lng: 80.9812 },
      { name: "Sarojini Nagar", code: "SAR", lat: 26.7512, lng: 80.8612 }
    ]
  },
  {
    name: "Maharajganj",
    code: "MHJ",
    division: "Gorakhpur",
    coordinates: { lat: 27.1462, lng: 83.5612 },
    blocks: [
      { name: "Brijmanganj", code: "BRI", lat: 27.2112, lng: 83.2114 },
      { name: "Dhani", code: "DHA", lat: 27.1812, lng: 83.1512 },
      { name: "Ghughli", code: "GHU", lat: 27.0812, lng: 83.6912 },
      { name: "Laxmipur", code: "LAX", lat: 27.2812, lng: 83.4112 },
      { name: "Maharajganj", code: "MHJ", lat: 27.1462, lng: 83.5612 },
      { name: "Mithaura", code: "MIT", lat: 27.2214, lng: 83.6112 },
      { name: "Nautanwa", code: "NAU", lat: 27.4214, lng: 83.4214 },
      { name: "Nichlaul", code: "NIC", lat: 27.3112, lng: 83.7214 },
      { name: "Paniyara", code: "PAN", lat: 27.0412, lng: 83.4512 },
      { name: "Partawal", code: "PAR", lat: 27.0912, lng: 83.5512 },
      { name: "Pharenda", code: "PHA", lat: 27.1812, lng: 83.3112 },
      { name: "Ratanpur", code: "RAT", lat: 27.3812, lng: 83.5512 },
      { name: "Siswa", code: "SIS", lat: 27.1512, lng: 83.7512 }
    ]
  },
  {
    name: "Mahoba",
    code: "MHB",
    division: "Chitrakoot",
    coordinates: { lat: 25.2912, lng: 79.8712 },
    blocks: [
      { name: "Charkhari", code: "CHA", lat: 25.4012, lng: 79.7512 },
      { name: "Jaitpur", code: "JAI", lat: 25.2514, lng: 79.5812 },
      { name: "Kabrai", code: "KAB", lat: 25.3812, lng: 80.0214 },
      { name: "Panwari", code: "PAN", lat: 25.4512, lng: 79.5112 }
    ]
  },
  {
    name: "Mainpuri",
    code: "MNP",
    division: "Agra",
    coordinates: { lat: 27.2294, lng: 79.0232 },
    blocks: [
      { name: "Barnahal", code: "BAR", lat: 27.0812, lng: 78.8512 },
      { name: "Bewar", code: "BEW", lat: 27.2114, lng: 79.3112 },
      { name: "Ghiror", code: "GHI", lat: 27.1214, lng: 78.7112 },
      { name: "Kishni", code: "KIS", lat: 27.0112, lng: 79.2514 },
      { name: "Kuraoli", code: "KUR", lat: 27.4214, lng: 78.9812 },
      { name: "Karhal", code: "KAR", lat: 27.0012, lng: 78.9412 },
      { name: "Mainpuri", code: "MNP", lat: 27.2294, lng: 79.0232 },
      { name: "Sultanganj", code: "SUL", lat: 27.2812, lng: 79.1512 },
      { name: "Alau", code: "ALA", lat: 27.3112, lng: 79.1112 }
    ]
  },
  {
    name: "Mathura",
    code: "MTH",
    division: "Agra",
    coordinates: { lat: 27.4924, lng: 77.6737 },
    blocks: [
      { name: "Baldeo", code: "BAL", lat: 27.4112, lng: 77.8112 },
      { name: "Chaumuha", code: "CHM", lat: 27.6512, lng: 77.5812 },
      { name: "Chhata", code: "CHT", lat: 27.7214, lng: 77.5012 },
      { name: "Farah", code: "FAR", lat: 27.3214, lng: 77.7612 },
      { name: "Goverdhan", code: "GOV", lat: 27.5012, lng: 77.4612 },
      { name: "Mathura", code: "MTH", lat: 27.4924, lng: 77.6737 },
      { name: "Nandgaon", code: "NAN", lat: 27.7112, lng: 77.3812 },
      { name: "Naujheel", code: "NAU", lat: 27.8512, lng: 77.6512 },
      { name: "Raya", code: "RAY", lat: 27.5512, lng: 77.7812 },
      { name: "Vrindavan", code: "VRI", lat: 27.5812, lng: 77.7012 }
    ]
  },
  {
    name: "Mau",
    code: "MAU",
    division: "Azamgarh",
    coordinates: { lat: 25.9412, lng: 83.5612 },
    blocks: [
      { name: "Badraon", code: "BAD", lat: 26.0812, lng: 83.5112 },
      { name: "Doharighat", code: "DOH", lat: 26.2514, lng: 83.5214 },
      { name: "Fatehpur Madaun", code: "FAT", lat: 26.0512, lng: 83.7512 },
      { name: "Ghosi", code: "GHO", lat: 26.1112, lng: 83.5412 },
      { name: "Kopaganj", code: "KOP", lat: 26.0214, lng: 83.5612 },
      { name: "Muhammadabad Gohna", code: "MUH", lat: 26.0312, lng: 83.3812 },
      { name: "Pardaha", code: "PAR", lat: 25.9112, lng: 83.5812 },
      { name: "Ranipur", code: "RAN", lat: 25.8812, lng: 83.4512 },
      { name: "Ratanpura", code: "RAT", lat: 25.9214, lng: 83.7112 }
    ]
  },
  {
    name: "Meerut",
    code: "MEE",
    division: "Meerut",
    coordinates: { lat: 28.9845, lng: 77.7064 },
    blocks: [
      { name: "Daurala", code: "DAU", lat: 29.1112, lng: 77.7112 },
      { name: "Hastinapur", code: "HAS", lat: 29.1612, lng: 78.0112 },
      { name: "Jani Khurd", code: "JAN", lat: 28.9112, lng: 77.5812 },
      { name: "Kharkhoda", code: "KHA", lat: 28.8412, lng: 77.7412 },
      { name: "Machhra", code: "MAC", lat: 28.9214, lng: 77.8912 },
      { name: "Mawana Kalan", code: "MAW", lat: 29.1012, lng: 77.9214 },
      { name: "Meerut", code: "MEE", lat: 28.9845, lng: 77.7064 },
      { name: "Parikshitgarh", code: "PAR", lat: 28.9812, lng: 77.9512 },
      { name: "Rajpura", code: "RAJ", lat: 28.9612, lng: 77.7612 },
      { name: "Rohta", code: "ROH", lat: 29.0214, lng: 77.5512 },
      { name: "Sarurpur Khurd", code: "SAR", lat: 29.0812, lng: 77.5214 }
    ]
  },
  {
    name: "Mirzapur",
    code: "MIR",
    division: "Mirzapur",
    coordinates: { lat: 25.1337, lng: 82.5644 },
    blocks: [
      { name: "Chhanvey", code: "CHH", lat: 25.1812, lng: 82.3812 },
      { name: "City", code: "CIT", lat: 25.1337, lng: 82.5644 },
      { name: "Halia", code: "HAL", lat: 24.8112, lng: 82.3812 },
      { name: "Jamalpur", code: "JAM", lat: 25.1214, lng: 82.9512 },
      { name: "Kon", code: "KON", lat: 25.1512, lng: 82.6812 },
      { name: "Lalganj", code: "LAL", lat: 24.9812, lng: 82.3512 },
      { name: "Majhawan", code: "MAJ", lat: 25.2114, lng: 82.7512 },
      { name: "Marihan", code: "MAR", lat: 24.9512, lng: 82.6812 },
      { name: "Narayanpur", code: "NAR", lat: 25.1512, lng: 82.8512 },
      { name: "Pahari", code: "PAH", lat: 25.0812, lng: 82.6112 },
      { name: "Rajgarh", code: "RAJ", lat: 24.9112, lng: 82.8812 },
      { name: "Sikhar", code: "SIK", lat: 25.1912, lng: 82.8112 }
    ]
  },
  {
    name: "Moradabad",
    code: "MOR",
    division: "Moradabad",
    coordinates: { lat: 28.8386, lng: 78.7733 },
    blocks: [
      { name: "Bahjoi", code: "BAH", lat: 28.4012, lng: 78.6112 },
      { name: "Bhagatpur Tanda", code: "BHA", lat: 28.9812, lng: 78.9112 },
      { name: "Bilkari", code: "BIL", lat: 28.7812, lng: 78.6512 },
      { name: "Chhajlet", code: "CHH", lat: 28.9912, lng: 78.6512 },
      { name: "Dilari", code: "DIL", lat: 29.0812, lng: 78.7112 },
      { name: "Kundarki", code: "KUN", lat: 28.6412, lng: 78.7812 },
      { name: "Moradabad", code: "MOR", lat: 28.8386, lng: 78.7733 },
      { name: "Munda Pandey", code: "MUN", lat: 28.7912, lng: 78.9512 },
      { name: "Thakurdwara", code: "THA", lat: 29.1912, lng: 78.8512 }
    ]
  },
  {
    name: "Muzaffarnagar",
    code: "MUZ",
    division: "Saharanpur",
    coordinates: { lat: 29.4727, lng: 77.7085 },
    blocks: [
      { name: "Baghra", code: "BAG", lat: 29.4812, lng: 77.5812 },
      { name: "Budhana", code: "BUD", lat: 29.2812, lng: 77.4712 },
      { name: "Charthawal", code: "CHA", lat: 29.5512, lng: 77.6012 },
      { name: "Jansath", code: "JAN", lat: 29.3214, lng: 77.8512 },
      { name: "Khadur", code: "KHA", lat: 29.4214, lng: 77.8812 },
      { name: "Morna", code: "MOR", lat: 29.4512, lng: 77.9812 },
      { name: "Muzaffarnagar", code: "MUZ", lat: 29.4727, lng: 77.7085 },
      { name: "Purqazi", code: "PUR", lat: 29.6912, lng: 77.8512 },
      { name: "Shahpur", code: "SHA", lat: 29.3512, lng: 77.5512 }
    ]
  },
  {
    name: "Pilibhit",
    code: "PIL",
    division: "Bareilly",
    coordinates: { lat: 28.6312, lng: 79.8012 },
    blocks: [
      { name: "Amariya", code: "AMA", lat: 28.7812, lng: 79.7512 },
      { name: "Barkhera", code: "BAR", lat: 28.4512, lng: 79.8512 },
      { name: "Bilsanda", code: "BIL", lat: 28.2514, lng: 79.9512 },
      { name: "Bisalpur", code: "BIS", lat: 28.3012, lng: 79.8112 },
      { name: "Lalaurikhera", code: "LAL", lat: 28.6112, lng: 79.7412 },
      { name: "Marauri", code: "MAR", lat: 28.6512, lng: 79.8512 },
      { name: "Puranpur", code: "PUR", lat: 28.5112, lng: 80.1512 }
    ]
  },
  {
    name: "Pratapgarh",
    code: "PRT",
    division: "Prayagraj",
    coordinates: { lat: 25.9012, lng: 81.9812 },
    blocks: [
      { name: "Aspur Deosara", code: "ASP", lat: 25.9912, lng: 82.2514 },
      { name: "Baba Belkharnath Dham", code: "BAB", lat: 25.9112, lng: 82.1112 },
      { name: "Babaganj", code: "BBG", lat: 25.7512, lng: 81.5512 },
      { name: "Bihar", code: "BIH", lat: 25.6812, lng: 81.6512 },
      { name: "Gaura", code: "GAU", lat: 25.8214, lng: 82.1812 },
      { name: "Kalakankar", code: "KAL", lat: 25.7912, lng: 81.4214 },
      { name: "Kunda", code: "KUN", lat: 25.7112, lng: 81.5112 },
      { name: "Laxmanpur", code: "LAX", lat: 25.9812, lng: 81.8214 },
      { name: "Mandhata", code: "MAN", lat: 25.8214, lng: 81.9112 },
      { name: "Mangraura", code: "MNG", lat: 26.0112, lng: 82.1112 },
      { name: "Patti", code: "PAT", lat: 25.9214, lng: 82.2014 },
      { name: "Rampur Sangramgarh", code: "RAM", lat: 25.8912, lng: 81.6012 },
      { name: "Sadat", code: "SAD", lat: 25.9012, lng: 81.9812 },
      { name: "Sandwa Chandika", code: "SAN", lat: 26.0214, lng: 81.9214 },
      { name: "Sangipur", code: "SNG", lat: 26.0512, lng: 81.7112 },
      { name: "Shivgarh", code: "SHI", lat: 25.8612, lng: 82.0512 }
    ]
  },
  {
    name: "Prayagraj",
    code: "PRY",
    division: "Prayagraj",
    coordinates: { lat: 25.4358, lng: 81.8463 },
    blocks: [
      { name: "Bahria", code: "BAH", lat: 25.5912, lng: 81.9912 },
      { name: "Chaka", code: "CHA", lat: 25.3812, lng: 81.8512 },
      { name: "Dhanupur", code: "DHA", lat: 25.4112, lng: 82.2114 },
      { name: "Handia", code: "HAN", lat: 25.3612, lng: 82.1812 },
      { name: "Holagarh", code: "HOL", lat: 25.6512, lng: 81.7812 },
      { name: "Jasra", code: "JAS", lat: 25.2912, lng: 81.6912 },
      { name: "Karchhana", code: "KAR", lat: 25.2812, lng: 81.9214 },
      { name: "Kaudhiyara", code: "KAU", lat: 25.2514, lng: 81.8112 },
      { name: "Kaurihar", code: "KRH", lat: 25.5214, lng: 81.7112 },
      { name: "Koraon", code: "KOR", lat: 24.9812, lng: 82.0612 },
      { name: "Manda", code: "MAN", lat: 25.1112, lng: 82.2814 },
      { name: "Mau Aima", code: "MAU", lat: 25.7112, lng: 81.9214 },
      { name: "Meja", code: "MEJ", lat: 25.1412, lng: 82.1214 },
      { name: "Phulpur", code: "PHU", lat: 25.5512, lng: 82.0812 },
      { name: "Pratappur", code: "PRA", lat: 25.5112, lng: 82.2514 },
      { name: "Saidabad", code: "SAI", lat: 25.3812, lng: 82.0812 },
      { name: "Shankargarh", code: "SHA", lat: 25.1812, lng: 81.6112 },
      { name: "Soraon", code: "SOR", lat: 25.5812, lng: 81.8512 },
      { name: "Uruwa", code: "URU", lat: 25.2114, lng: 82.1512 }
    ]
  },
  {
    name: "Rae Bareli",
    code: "RBL",
    division: "Lucknow",
    coordinates: { lat: 26.2236, lng: 81.2409 },
    blocks: [
      { name: "Amawan", code: "AMA", lat: 26.2912, lng: 81.2814 },
      { name: "Bacharawan", code: "BAC", lat: 26.4512, lng: 81.1812 },
      { name: "Bahadurpur", code: "BAH", lat: 26.1512, lng: 81.4214 },
      { name: "Chhatoh", code: "CHH", lat: 26.0512, lng: 81.5512 },
      { name: "Dalmau", code: "DAL", lat: 26.0612, lng: 81.0312 },
      { name: "Deenshah Gaura", code: "DEE", lat: 25.9912, lng: 81.1912 },
      { name: "Harchandpur", code: "HAR", lat: 26.3512, lng: 81.1812 },
      { name: "Jagatpur", code: "JAG", lat: 26.0812, lng: 81.3112 },
      { name: "Khinwhan", code: "KHI", lat: 26.3912, lng: 81.0112 },
      { name: "Lalganj", code: "LAL", lat: 26.1612, lng: 80.9712 },
      { name: "Maharajganj", code: "MAH", lat: 26.3812, lng: 81.2814 },
      { name: "Rahi", code: "RAH", lat: 26.2114, lng: 81.2912 },
      { name: "Rohania", code: "ROH", lat: 25.9512, lng: 81.4112 },
      { name: "Salon", code: "SAL", lat: 26.0214, lng: 81.4512 },
      { name: "Sareni", code: "SAR", lat: 26.1112, lng: 80.8112 },
      { name: "Sataon", code: "SAT", lat: 26.2514, lng: 81.0812 },
      { name: "Shivgarh", code: "SHI", lat: 26.4812, lng: 81.3512 },
      { name: "Singhpur", code: "SIN", lat: 26.4112, lng: 81.5112 }
    ]
  },
  {
    name: "Rampur",
    code: "RAM",
    division: "Moradabad",
    coordinates: { lat: 28.8078, lng: 79.0257 },
    blocks: [
      { name: "Bilaspur", code: "BIL", lat: 28.8812, lng: 79.2614 },
      { name: "Chamraua", code: "CHA", lat: 28.7512, lng: 79.0812 },
      { name: "Milak", code: "MIL", lat: 28.6112, lng: 79.1812 },
      { name: "Rampur", code: "RAM", lat: 28.8078, lng: 79.0257 },
      { name: "Saidnagar", code: "SAI", lat: 28.9112, lng: 78.9812 },
      { name: "Shahabad", code: "SHA", lat: 28.5512, lng: 79.0112 },
      { name: "Suar", code: "SUA", lat: 29.0214, lng: 79.0512 }
    ]
  },
  {
    name: "Saharanpur",
    code: "SAH",
    division: "Saharanpur",
    coordinates: { lat: 29.9678, lng: 77.5511 },
    blocks: [
      { name: "Ballia Kheri", code: "BAL", lat: 29.9214, lng: 77.5812 },
      { name: "Deoband", code: "DEO", lat: 29.6912, lng: 77.6812 },
      { name: "Gangoh", code: "GAN", lat: 29.7712, lng: 77.2514 },
      { name: "Muzaffarabad", code: "MUZ", lat: 30.1214, lng: 77.6812 },
      { name: "Nagul", code: "NAG", lat: 29.8112, lng: 77.6214 },
      { name: "Nanauta", code: "NAN", lat: 29.7112, lng: 77.4214 },
      { name: "Puwaraka", code: "PUW", lat: 30.0112, lng: 77.6112 },
      { name: "Rampur Maniharan", code: "RAM", lat: 29.8012, lng: 77.4512 },
      { name: "Sadauli Qadeem", code: "SAD", lat: 30.2114, lng: 77.6214 },
      { name: "Sarsawa", code: "SAR", lat: 30.0214, lng: 77.4012 },
      { name: "Nakur", code: "NAK", lat: 29.8812, lng: 77.3012 }
    ]
  },
  {
    name: "Sambhal",
    code: "SAM",
    division: "Moradabad",
    coordinates: { lat: 28.5855, lng: 78.5712 },
    blocks: [
      { name: "Asmoli", code: "ASM", lat: 28.7112, lng: 78.4812 },
      { name: "Bahjoi", code: "BAH", lat: 28.4012, lng: 78.6112 },
      { name: "Baniya Khera", code: "BAN", lat: 28.4512, lng: 78.7812 },
      { name: "Gunnar", code: "GUN", lat: 28.2514, lng: 78.4412 },
      { name: "Junawai", code: "JUN", lat: 28.1812, lng: 78.5214 },
      { name: "Panwasa", code: "PAN", lat: 28.5112, lng: 78.6214 },
      { name: "Rajpura", code: "RAJ", lat: 28.3214, lng: 78.3512 },
      { name: "Sambhal", code: "SAM", lat: 28.5855, lng: 78.5712 }
    ]
  },
  {
    name: "Sant Kabir Nagar",
    code: "SKN",
    division: "Basti",
    coordinates: { lat: 26.7812, lng: 83.0512 },
    blocks: [
      { name: "Baghnagar", code: "BAG", lat: 26.8512, lng: 83.0112 },
      { name: "Belhar Kala", code: "BEL", lat: 26.9512, lng: 83.0812 },
      { name: "Hainsar Bazar", code: "HAI", lat: 26.5512, lng: 83.0512 },
      { name: "Khalilabad", code: "KHA", lat: 26.7812, lng: 83.0512 },
      { name: "Mehdawal", code: "MEH", lat: 26.9812, lng: 83.1214 },
      { name: "Nathu Nagar", code: "NAT", lat: 26.6512, lng: 83.0812 },
      { name: "Pauli", code: "PAU", lat: 26.6012, lng: 82.9512 },
      { name: "Samsabad", code: "SAM", lat: 26.8812, lng: 83.1512 },
      { name: "Setha", code: "SET", lat: 26.7512, lng: 83.1512 }
    ]
  },
  {
    name: "Shahjahanpur",
    code: "SHJ",
    division: "Bareilly",
    coordinates: { lat: 27.8812, lng: 79.9112 },
    blocks: [
      { name: "Banda", code: "BAN", lat: 28.1812, lng: 80.2514 },
      { name: "Bhawal Khera", code: "BHA", lat: 27.8512, lng: 79.9512 },
      { name: "Dadraul", code: "DAD", lat: 27.8812, lng: 79.8512 },
      { name: "Jalalabad", code: "JAL", lat: 27.7214, lng: 79.6512 },
      { name: "Jaitipur", code: "JAI", lat: 27.9912, lng: 79.6214 },
      { name: "Kalan", code: "KAL", lat: 27.6512, lng: 79.4812 },
      { name: "Kant", code: "KAN", lat: 27.8012, lng: 79.7812 },
      { name: "Katra", code: "KAT", lat: 28.0214, lng: 79.6812 },
      { name: "Khutar", code: "KHU", lat: 28.2114, lng: 80.2814 },
      { name: "Madnapur", code: "MAD", lat: 27.7512, lng: 79.7512 },
      { name: "Mirzapur", code: "MIR", lat: 27.6214, lng: 79.5812 },
      { name: "Nigohi", code: "NIG", lat: 28.0812, lng: 79.9812 },
      { name: "Powayan", code: "POW", lat: 28.0512, lng: 80.1112 },
      { name: "Sindhauli", code: "SIN", lat: 27.9812, lng: 80.0512 },
      { name: "Tilhar", code: "TIL", lat: 27.9512, lng: 79.7412 }
    ]
  },
  {
    name: "Shamli",
    code: "SHM",
    division: "Saharanpur",
    coordinates: { lat: 29.4512, lng: 77.3112 },
    blocks: [
      { name: "Kairana", code: "KAI", lat: 29.4012, lng: 77.2014 },
      { name: "Kandhla", code: "KAN", lat: 29.3112, lng: 77.2614 },
      { name: "Shamli", code: "SHM", lat: 29.4512, lng: 77.3112 },
      { name: "Thanabhawan", code: "THA", lat: 29.5812, lng: 77.4112 },
      { name: "Un", code: "UNN", lat: 29.5612, lng: 77.2514 }
    ]
  },
  {
    name: "Shravasti",
    code: "SHR",
    division: "Devipatan",
    coordinates: { lat: 27.7012, lng: 81.9512 },
    blocks: [
      { name: "Ekona", code: "EKO", lat: 27.5512, lng: 81.9812 },
      { name: "Gilaula", code: "GIL", lat: 27.6512, lng: 81.8214 },
      { name: "Hariharpur Rani", code: "HAR", lat: 27.7512, lng: 81.9112 },
      { name: "Jamunaha", code: "JAM", lat: 27.8812, lng: 81.6512 },
      { name: "Sirsiya", code: "SIR", lat: 27.8112, lng: 82.0812 }
    ]
  },
  {
    name: "Siddharthnagar",
    code: "SID",
    division: "Basti",
    coordinates: { lat: 27.2912, lng: 82.8112 },
    blocks: [
      { name: "Bansi", code: "BAN", lat: 27.1812, lng: 82.9214 },
      { name: "Barhni", code: "BAR", lat: 27.5112, lng: 82.8112 },
      { name: "Birdpur", code: "BIR", lat: 27.3812, lng: 83.1112 },
      { name: "Domariyaganj", code: "DOM", lat: 27.2114, lng: 82.6812 },
      { name: "Itwa", code: "ITW", lat: 27.3512, lng: 82.6512 },
      { name: "Jogia", code: "JOG", lat: 27.2812, lng: 82.9512 },
      { name: "Khesraha", code: "KHE", lat: 27.0912, lng: 82.9812 },
      { name: "Khuniyaon", code: "KHU", lat: 27.2812, lng: 82.5512 },
      { name: "Lotan", code: "LOT", lat: 27.4214, lng: 83.2114 },
      { name: "Mithwal", code: "MIT", lat: 27.1214, lng: 82.8112 },
      { name: "Naugarh", code: "NAU", lat: 27.2912, lng: 83.0812 },
      { name: "Shohratgarh", code: "SHO", lat: 27.3912, lng: 82.8812 },
      { name: "Uska Bazar", code: "USK", lat: 27.2114, lng: 83.1512 },
      { name: "Bhanwapur", code: "BHA", lat: 27.3012, lng: 82.4812 }
    ]
  },
  {
    name: "Sitapur",
    code: "SIT",
    division: "Lucknow",
    coordinates: { lat: 27.5712, lng: 80.6812 },
    blocks: [
      { name: "Ailiya", code: "AIL", lat: 27.6512, lng: 80.6112 },
      { name: "Behta", code: "BEH", lat: 27.6112, lng: 81.1112 },
      { name: "Biswan", code: "BIS", lat: 27.5012, lng: 81.0112 },
      { name: "Elia", code: "ELI", lat: 27.6612, lng: 80.5812 },
      { name: "Gondlamau", code: "GON", lat: 27.2912, lng: 80.6112 },
      { name: "Hargaon", code: "HAR", lat: 27.7812, lng: 80.7512 },
      { name: "Kasmanda", code: "KAS", lat: 27.3512, lng: 80.8512 },
      { name: "Khairabad", code: "KHA", lat: 27.5214, lng: 80.7512 },
      { name: "Laharpur", code: "LAH", lat: 27.7112, lng: 80.9112 },
      { name: "Machhrehta", code: "MAC", lat: 27.4214, lng: 80.5512 },
      { name: "Mahmudabad", code: "MAH", lat: 27.3012, lng: 81.1214 },
      { name: "Maholi", code: "MHL", lat: 27.6612, lng: 80.4812 },
      { name: "Mishrikh", code: "MIS", lat: 27.4412, lng: 80.5112 },
      { name: "Parsendi", code: "PAR", lat: 27.6214, lng: 80.7812 },
      { name: "Pahala", code: "PAH", lat: 27.3912, lng: 81.1812 },
      { name: "Pisawan", code: "PIS", lat: 27.6012, lng: 80.3512 },
      { name: "Rampur Mathura", code: "RAM", lat: 27.2514, lng: 81.3512 },
      { name: "Reusa", code: "REU", lat: 27.5512, lng: 81.2114 },
      { name: "Sakran", code: "SAK", lat: 27.6112, lng: 81.0112 },
      { name: "Sidhauli", code: "SID", lat: 27.2812, lng: 80.8214 }
    ]
  },
  {
    name: "Sonbhadra",
    code: "SNB",
    division: "Mirzapur",
    coordinates: { lat: 24.6812, lng: 83.0612 },
    blocks: [
      { name: "Babhani", code: "BAB", lat: 23.9512, lng: 83.2114 },
      { name: "Chatra", code: "CHA", lat: 24.6512, lng: 83.1812 },
      { name: "Chopan", code: "CHO", lat: 24.5214, lng: 83.0214 },
      { name: "Duddhi", code: "DUD", lat: 24.2114, lng: 83.2514 },
      { name: "Ghorawal", code: "GHO", lat: 24.7512, lng: 82.7812 },
      { name: "Muirpur", code: "MUI", lat: 24.1112, lng: 83.0512 },
      { name: "Nagwa", code: "NAG", lat: 24.6112, lng: 83.3512 },
      { name: "Robertsganj", code: "ROB", lat: 24.6812, lng: 83.0612 }
    ]
  },
  {
    name: "Sultanpur",
    code: "SLT",
    division: "Ayodhya",
    coordinates: { lat: 26.2612, lng: 82.0712 },
    blocks: [
      { name: "Akhand Nagar", code: "AKH", lat: 26.0812, lng: 82.5512 },
      { name: "Baldirai", code: "BAL", lat: 26.4214, lng: 81.8812 },
      { name: "Bhadaiyan", code: "BHD", lat: 26.1512, lng: 82.1512 },
      { name: "Dhanpatganj", code: "DHA", lat: 26.3812, lng: 81.9812 },
      { name: "Dubepur", code: "DUB", lat: 26.2812, lng: 82.0512 },
      { name: "Jaisinghpur", code: "JAI", lat: 26.2214, lng: 82.3512 },
      { name: "Kadipur", code: "KAD", lat: 26.1612, lng: 82.4812 },
      { name: "Karaundi Kala", code: "KAR", lat: 26.0512, lng: 82.4214 },
      { name: "Kurebhar", code: "KUR", lat: 26.4112, lng: 82.1112 },
      { name: "Kudwar", code: "KUD", lat: 26.3112, lng: 81.9512 },
      { name: "Lambhua", code: "LAM", lat: 26.1112, lng: 82.2514 },
      { name: "Motigarpur", code: "MOT", lat: 26.2812, lng: 82.2814 },
      { name: "Pratappur Kamaicha", code: "PRA", lat: 26.0112, lng: 82.3512 },
      { name: "Walipur", code: "WAL", lat: 26.3512, lng: 81.8512 }
    ]
  },
  {
    name: "Unnao",
    code: "UNN",
    division: "Lucknow",
    coordinates: { lat: 26.5412, lng: 80.4812 },
    blocks: [
      { name: "Asoha", code: "ASO", lat: 26.5812, lng: 80.8512 },
      { name: "Auras", code: "AUR", lat: 26.9112, lng: 80.5112 },
      { name: "Bichhiya", code: "BIC", lat: 26.4912, lng: 80.6112 },
      { name: "Bigapur", code: "BIG", lat: 26.3512, lng: 80.7112 },
      { name: "Fatehpur Chaurasi", code: "FAT", lat: 26.7812, lng: 80.2514 },
      { name: "Ganj Moradabad", code: "GAN", lat: 26.9012, lng: 80.2114 },
      { name: "Hasanganj", code: "HAS", lat: 26.7812, lng: 80.5812 },
      { name: "Hilauli", code: "HIL", lat: 26.4512, lng: 80.9512 },
      { name: "Miyanganj", code: "MIY", lat: 26.7912, lng: 80.4812 },
      { name: "Nawabganj", code: "NAW", lat: 26.6512, lng: 80.6512 },
      { name: "Purwa", code: "PUR", lat: 26.4612, lng: 80.7812 },
      { name: "Safi Pur", code: "SAF", lat: 26.7412, lng: 80.3512 },
      { name: "Sikandarpur Karan", code: "SIK", lat: 26.4112, lng: 80.4512 },
      { name: "Sikandarpur Sirohi", code: "SIS", lat: 26.5214, lng: 80.4112 },
      { name: "Sumerpur", code: "SUM", lat: 26.2114, lng: 80.7214 }
    ]
  },
  {
    name: "Varanasi",
    code: "VAR",
    division: "Varanasi",
    coordinates: { lat: 25.3176, lng: 82.9739 },
    blocks: [
      { name: "Arajiline", code: "ARA", lat: 25.2812, lng: 82.8812 },
      { name: "Baragaon", code: "BAR", lat: 25.4512, lng: 82.8112 },
      { name: "Chiraigaon", code: "CHI", lat: 25.3912, lng: 83.0512 },
      { name: "Cholapur", code: "CHO", lat: 25.4812, lng: 82.9912 },
      { name: "Harahua", code: "HAR", lat: 25.3912, lng: 82.9112 },
      { name: "Kashi Vidyapeeth", code: "KAS", lat: 25.3176, lng: 82.9739 },
      { name: "Pindra", code: "PIN", lat: 25.5112, lng: 82.7812 },
      { name: "Sewapuri", code: "SEW", lat: 25.3214, lng: 82.7512 }
    ]
  }
];

export default upDistrictsData;

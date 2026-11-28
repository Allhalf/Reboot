/* Bemutató adatok. Ha az adatbázis-API elérhető (api/items.php), a boot.js ezek helyére tölti a valódi adatokat. */
const CATS = [
  { id: 'all', label: 'Minden' },
  { id: 'pc', label: 'Számítógépek' },
  { id: 'retro', label: 'Retro és játék' },
  { id: 'periph', label: 'Perifériák' }
];

const PRODUCTS = [
  {"id": "thinkpad-t14-g1", "name": "ThinkPad T14 Gen 1", "cat": "pc", "year": 2020, "spec": "14\" FHD · Ryzen 5 PRO 4650U · 16 GB · 512 GB SSD", "grade": "B", "price": 139900, "stock": 3, "icon": "laptop", "specs": [["Kijelző", "14\" Full HD (1920×1080) IPS"], ["Processzor", "AMD Ryzen 5 PRO 4650U (6 mag, 12 szál)"], ["Memória", "16 GB DDR4"], ["Tároló", "512 GB NVMe SSD"], ["Operációs rendszer", "Windows 11 Pro"]], "desc": "Strapabíró üzleti laptop irodai munkához, tanuláshoz és otthoni használatra."},
  {"id": "thinkpad-t14-g2", "name": "ThinkPad T14 Gen 2", "cat": "pc", "year": 2021, "spec": "14\" FHD · i5-1145G7 · 16 GB · 512 GB SSD", "grade": "A", "price": 189900, "stock": 2, "icon": "laptop", "specs": [["Kijelző", "14\" Full HD (1920×1080) IPS"], ["Processzor", "Intel Core i5-1145G7 (4 mag, 8 szál)"], ["Memória", "16 GB DDR4"], ["Tároló", "512 GB NVMe SSD"], ["Operációs rendszer", "Windows 11 Pro"]], "desc": "Gyors és könnyű üzleti laptop mindennapi munkához."},
  {"id": "latitude-5430", "name": "Dell Latitude 5430", "cat": "pc", "year": 2022, "spec": "14\" FHD · i5-1245U · 16 GB · 512 GB SSD", "grade": "A", "price": 199900, "stock": 2, "icon": "laptop", "specs": [["Kijelző", "14\" Full HD (1920×1080)"], ["Processzor", "Intel Core i5-1245U (10 mag)"], ["Memória", "16 GB DDR4"], ["Tároló", "512 GB NVMe SSD"], ["Operációs rendszer", "Windows 11 Pro"]], "desc": "Újabb generációs vállalati laptop, kevés használati nyommal."},
  {"id": "elitebook-840-g8", "name": "HP EliteBook 840 G8", "cat": "pc", "year": 2021, "spec": "14\" FHD · i5-1135G7 · 16 GB · 512 GB SSD", "grade": "B", "price": 169900, "stock": 2, "icon": "laptop", "specs": [["Kijelző", "14\" Full HD (1920×1080)"], ["Processzor", "Intel Core i5-1135G7 (4 mag, 8 szál)"], ["Memória", "16 GB DDR4"], ["Tároló", "512 GB NVMe SSD"], ["Operációs rendszer", "Windows 11 Pro"]], "desc": "Vékony, alumínium házas üzleti laptop."},
  {"id": "macbook-air-m1", "name": "MacBook Air 13\" (M1)", "cat": "pc", "year": 2020, "spec": "13,3\" Retina · Apple M1 · 8 GB · 256 GB SSD", "grade": "A", "price": 224900, "stock": 2, "icon": "laptop", "specs": [["Kijelző", "13,3\" Retina (2560×1600)"], ["Processzor", "Apple M1 (8 magos CPU)"], ["Memória", "8 GB egységes memória"], ["Tároló", "256 GB SSD"], ["Operációs rendszer", "macOS"]], "desc": "Ventilátor nélküli, csendes laptop hosszú üzemidővel."},
  {"id": "thinkcentre-m70q", "name": "Lenovo ThinkCentre M70q Gen 2 Tiny", "cat": "pc", "year": 2021, "spec": "i5-11400T · 16 GB · 512 GB SSD · 1 literes", "grade": "A", "price": 129900, "stock": 3, "icon": "tower", "specs": [["Processzor", "Intel Core i5-11400T (6 mag, 12 szál)"], ["Memória", "16 GB DDR4"], ["Tároló", "512 GB NVMe SSD"], ["Méret", "1 literes mini PC"], ["Operációs rendszer", "Windows 11 Pro"]], "desc": "Kicsi, csendes irodai gép, a monitor mögé is elfér."},
  {"id": "gamer-5600-3060", "name": "Gamer PC · Ryzen 5 5600 + RTX 3060", "cat": "pc", "year": 2026, "spec": "Ryzen 5 5600 · RTX 3060 12 GB · 16 GB · 1 TB SSD", "grade": "A", "price": 289900, "stock": 1, "icon": "tower", "specs": [["Processzor", "AMD Ryzen 5 5600 (6 mag, 12 szál)"], ["Videókártya", "NVIDIA GeForce RTX 3060 12 GB"], ["Memória", "16 GB DDR4 3200 MHz"], ["Tároló", "1 TB NVMe SSD"], ["Tápegység", "650 W 80+ Gold"], ["Operációs rendszer", "Windows 11 Home"]], "desc": "Saját összeállítású, 1080p-s játékra szánt gép, terhelésteszten átment."},
  {"id": "mini-n100", "name": "Mini PC · Intel N100", "cat": "pc", "year": 2024, "spec": "N100 · 16 GB · 512 GB SSD · Wi-Fi 6", "grade": "A", "price": 94900, "stock": 4, "icon": "tower", "specs": [["Processzor", "Intel N100 (4 mag)"], ["Memória", "16 GB"], ["Tároló", "512 GB SSD"], ["Vezeték nélküli", "Wi-Fi 6 és Bluetooth"], ["Operációs rendszer", "Windows 11 Pro"]], "desc": "Takarékos, kis fogyasztású gép irodába, médiaközpontnak vagy otthoni szervernek."},
  {"id": "steam-deck", "name": "Valve Steam Deck 256 GB", "cat": "retro", "year": 2022, "spec": "kézi PC-konzol · 7\" · 256 GB", "grade": "B", "price": 159900, "stock": 2, "icon": "gameboy", "specs": [["Kijelző", "7\" (1280×800)"], ["Processzor", "AMD Zen 2 APU"], ["Tároló", "256 GB"], ["Operációs rendszer", "SteamOS"]], "desc": "Kézi játékgép, a Steam-könyvtáradat viszi magával."},
  {"id": "switch-oled", "name": "Nintendo Switch OLED", "cat": "retro", "year": 2021, "spec": "7\" OLED · 64 GB · dokkal és Joy-Conokkal", "grade": "B", "price": 84900, "stock": 3, "icon": "gameboy", "specs": [["Kijelző", "7\" OLED"], ["Tároló", "64 GB (microSD-vel bővíthető)"], ["Tartozékok", "Dokk, két Joy-Con, töltő"]], "desc": "Dokkolva a tévére, kézben bárhol játszható."},
  {"id": "ps5-disc", "name": "PlayStation 5 (lemezes)", "cat": "retro", "year": 2020, "spec": "825 GB SSD · lemezes · 1 kontrollerrel", "grade": "B", "price": 129900, "stock": 2, "icon": "console", "specs": [["Tároló", "825 GB SSD"], ["Optikai meghajtó", "Ultra HD Blu-ray"], ["Tartozékok", "1 DualSense kontroller, tápkábel, HDMI-kábel"]], "desc": "Lemezes kiadás, a tesztelés során minden funkcióját átnéztük."},
  {"id": "xbox-series-s", "name": "Xbox Series S 512 GB", "cat": "retro", "year": 2020, "spec": "512 GB SSD · digitális · 1 kontrollerrel", "grade": "B", "price": 74900, "stock": 2, "icon": "console", "specs": [["Tároló", "512 GB SSD"], ["Kiadás", "Digitális (nincs lemezmeghajtó)"], ["Tartozékok", "1 vezeték nélküli kontroller, tápkábel, HDMI-kábel"]], "desc": "Kicsi, csendes, lemez nélküli konzol."},
  {"id": "monitor-27-144", "name": "27\" QHD 144 Hz IPS monitor", "cat": "periph", "year": 2022, "spec": "2560×1440 · 144 Hz · IPS · HDMI és DisplayPort", "grade": "A", "price": 64900, "stock": 2, "icon": "lcd", "specs": [["Méret", "27\""], ["Felbontás", "2560×1440 (QHD)"], ["Frissítés", "144 Hz"], ["Panel", "IPS"], ["Csatlakozók", "HDMI, DisplayPort"]], "desc": "Játékhoz és munkához is jó, éles és gyors kép."},
  {"id": "monitor-24", "name": "24\" Full HD IPS irodai monitor", "cat": "periph", "year": 2020, "spec": "1920×1080 · IPS · dönthető talp", "grade": "A", "price": 24900, "stock": 5, "icon": "lcd", "specs": [["Méret", "24\""], ["Felbontás", "1920×1080 (Full HD)"], ["Panel", "IPS"], ["Talp", "Dönthető"]], "desc": "Megbízható irodai monitor, jó betekintési szögekkel."},
  {"id": "kb-mech", "name": "Mechanikus billentyűzet, TKL", "cat": "periph", "year": 2023, "spec": "lineáris kapcsolók · magyar kiosztás · USB", "grade": "A", "price": 17900, "stock": 4, "icon": "keyboard", "specs": [["Kialakítás", "TKL (numerikus blokk nélkül)"], ["Kapcsolók", "Lineáris (piros)"], ["Kiosztás", "Magyar"], ["Csatlakozás", "USB"]], "desc": "Egyenletes gépelés játékhoz és íráshoz."},
  {"id": "dock-usbc", "name": "USB-C dokkoló, 8 az 1-ben", "cat": "periph", "year": 2023, "spec": "HDMI · Ethernet · 3× USB-A · 100 W PD", "grade": "A", "price": 21900, "stock": 4, "icon": "cable", "specs": [["Videokimenet", "HDMI 4K"], ["Hálózat", "Gigabit Ethernet"], ["USB", "3× USB-A"], ["Kártyaolvasó", "SD és microSD"], ["Töltés", "100 W átengedéses (PD)"]], "desc": "Egy kábellel kapcsolja a laptopot a monitorhoz és a perifériákhoz."},
  {"id": "thinkpad-t440", "name": "ThinkPad T440", "cat": "pc", "year": 2014, "spec": "14\" · i5-4300U · 8 GB · 256 GB SSD", "grade": "B", "price": 64900, "stock": 3, "icon": "laptop", "specs": [["Kijelző", "14\""], ["Processzor", "i5-4300U"], ["Memória", "8 GB"], ["Tároló", "256 GB SSD"]]},
  {"id": "latitude-e6430", "name": "Dell Latitude E6430", "cat": "pc", "year": 2012, "spec": "14\" · i5-3320M · 8 GB · 240 GB SSD", "grade": "C", "price": 39900, "stock": 2, "icon": "laptop", "specs": [["Kijelző", "14\""], ["Processzor", "i5-3320M"], ["Memória", "8 GB"], ["Tároló", "240 GB SSD"]]},
  {"id": "optiplex-7010", "name": "Dell OptiPlex 7010 SFF", "cat": "pc", "year": 2013, "spec": "i5-3470 · 8 GB · 240 GB SSD", "grade": "A", "price": 42900, "stock": 5, "icon": "tower", "specs": [["Processzor", "i5-3470"], ["Memória", "8 GB"], ["Tároló", "240 GB SSD"]]},
  {"id": "elitedesk-mini", "name": "HP EliteDesk 800 G1 Mini", "cat": "pc", "year": 2014, "spec": "i5-4590T · 8 GB · 128 GB SSD · 1,2 literes", "grade": "A", "price": 46900, "stock": 3, "icon": "tower", "specs": [["Processzor", "i5-4590T"], ["Memória", "8 GB"], ["Tároló", "128 GB SSD"], ["Egyéb", "1,2 literes"]]},
  {"id": "pentium3", "name": "Pentium III torony", "cat": "retro", "year": 2000, "spec": "PIII 800 MHz · 256 MB · Windows 98 SE", "grade": "C", "price": 44900, "stock": 1, "icon": "tower", "specs": [["Processzor", "PIII 800 MHz"], ["Memória", "256 MB"], ["Operációs rendszer", "Windows 98 SE"]]},
  {"id": "amiga500", "name": "Amiga 500", "cat": "retro", "year": 1987, "spec": "1 MB RAM · tápegység · egér · felújított", "grade": "B", "price": 79900, "stock": 1, "icon": "c64", "specs": [["Memória", "1 MB RAM"], ["Egyéb", "tápegység"], ["Egyéb", "egér"], ["Egyéb", "felújított"]]},
  {"id": "c64c", "name": "Commodore 64C", "cat": "retro", "year": 1986, "spec": "tápegységgel és TV-kábellel", "grade": "B", "price": 59900, "stock": 1, "icon": "c64", "specs": [["Egyéb", "tápegységgel és TV-kábellel"]]},
  {"id": "gbc", "name": "Game Boy Color", "cat": "retro", "year": 1998, "spec": "kijelző és gombok tesztelve", "grade": "B", "price": 29900, "stock": 2, "icon": "gameboy", "specs": [["Egyéb", "kijelző és gombok tesztelve"]]},
  {"id": "megadrive", "name": "Mega Drive + 2 kontroller", "cat": "retro", "year": 1990, "spec": "tápegység, AV-kábel, 2 pad", "grade": "B", "price": 34900, "stock": 2, "icon": "console", "specs": [["Egyéb", "tápegység, AV-kábel, 2 pad"]]},
  {"id": "ps2", "name": "PlayStation 2 Slim", "cat": "retro", "year": 2004, "spec": "tápegység, AV-kábel, 1 kontroller", "grade": "B", "price": 24900, "stock": 3, "icon": "console", "specs": [["Egyéb", "tápegység, AV-kábel, 1 kontroller"]]},
  {"id": "nokia3310", "name": "Nokia 3310", "cat": "retro", "year": 2000, "spec": "új akkuval és töltővel", "grade": "B", "price": 12900, "stock": 4, "icon": "phone", "specs": [["Egyéb", "új akkuval és töltővel"]]},
  {"id": "crt17", "name": "17\" CRT monitor", "cat": "periph", "year": 2003, "spec": "VGA · 1280×1024 · 85 Hz", "grade": "B", "price": 14900, "stock": 2, "icon": "crt", "specs": [["Egyéb", "VGA"], ["Egyéb", "1280×1024"], ["Egyéb", "85 Hz"]]},
  {"id": "modelm", "name": "Model M billentyűzet", "cat": "periph", "year": 1991, "spec": "buckling spring · PS/2 · USB átalakítóval", "grade": "A", "price": 34900, "stock": 2, "icon": "keyboard", "specs": [["Egyéb", "buckling spring"], ["Egyéb", "PS/2"], ["Egyéb", "USB átalakítóval"]]}
];

const PART_CATS = [
  { id: 'all', label: 'Minden' },
  { id: 'cpu', label: 'Processzor' },
  { id: 'mobo', label: 'Alaplap' },
  { id: 'ram', label: 'Memória' },
  { id: 'gpu', label: 'Videókártya' },
  { id: 'store', label: 'Tárhely' },
  { id: 'power', label: 'Tápegység és töltő' },
  { id: 'cool', label: 'Hűtés' },
  { id: 'lap', label: 'Laptop-alkatrész' },
  { id: 'cable', label: 'Kábel és csatlakozó' },
  { id: 'retro', label: 'Retro alkatrész' }
];

const PARTS = [
  {"id": "r5-5600", "name": "AMD Ryzen 5 5600", "cat": "cpu", "compat": "AM4 · 6 mag / 12 szál · 3,5 GHz · hűtővel", "grade": "B", "price": 31900, "stock": 4, "icon": "cpu", "specs": [["Foglalat", "AM4"], ["Magok", "6 mag, 12 szál"], ["Órajel", "3,5 GHz (turbó 4,4 GHz)"], ["Hűtő", "Hűtővel együtt"]], "desc": "Olcsó, erős processzor játékhoz és irodai munkához."},
  {"id": "i5-12400f", "name": "Intel Core i5-12400F", "cat": "cpu", "compat": "LGA1700 · 6 mag / 12 szál · 2,5 GHz · hűtő nélkül", "grade": "B", "price": 39900, "stock": 3, "icon": "cpu", "specs": [["Foglalat", "LGA1700"], ["Magok", "6 mag, 12 szál"], ["Órajel", "2,5 GHz (turbó 4,4 GHz)"], ["Grafika", "Nincs beépített (F-modell)"]]},
  {"id": "b550m", "name": "mATX alaplap, B550", "cat": "mobo", "compat": "AM4 · DDR4 · M.2 NVMe · PCIe 4.0", "grade": "B", "price": 27900, "stock": 3, "icon": "board", "specs": [["Foglalat", "AM4 (Ryzen 3000 és 5000)"], ["Memória", "DDR4"], ["Tároló", "M.2 NVMe és SATA"], ["Bővítés", "PCIe 4.0 x16"]]},
  {"id": "ddr4-32", "name": "2×16 GB DDR4 DIMM", "cat": "ram", "compat": "asztali · 3200 MHz · tesztelve", "grade": "A", "price": 69900, "stock": 3, "icon": "ram", "specs": [["Kapacitás", "32 GB (2×16 GB)"], ["Típus", "DDR4 DIMM"], ["Sebesség", "3200 MHz"], ["Teszt", "4 menet memóriateszt"]]},
  {"id": "rtx3060", "name": "GeForce RTX 3060 12 GB", "cat": "gpu", "compat": "PCIe 4.0 · 12 GB GDDR6 · terhelésteszten átment", "grade": "B", "price": 99900, "stock": 2, "icon": "gpu", "specs": [["Memória", "12 GB GDDR6"], ["Csatlakozó", "PCIe 4.0 x16"], ["Kimenetek", "HDMI, DisplayPort"], ["Teszt", "30 perces terhelésteszt"]], "desc": "A 12 GB memória miatt ma is népszerű középkategóriás kártya."},
  {"id": "nvme1t", "name": "1 TB NVMe SSD", "cat": "store", "compat": "M.2 2280 · PCIe 4.0 · SMART tiszta", "grade": "A", "price": 44900, "stock": 4, "icon": "ssd", "specs": [["Kapacitás", "1 TB"], ["Formátum", "M.2 2280"], ["Interfész", "PCIe 4.0 NVMe"], ["Állapot", "SMART tiszta, tesztelt"]]},
  {"id": "psu650", "name": "650 W ATX tápegység", "cat": "power", "compat": "80+ Gold · terhelésteszten átment", "grade": "B", "price": 22900, "stock": 3, "icon": "psu", "specs": [["Teljesítmény", "650 W"], ["Hatásfok", "80+ Gold"], ["Szabvány", "ATX"], ["Teszt", "Terhelésteszten átment"]]},
  {"id": "wifi6", "name": "Wi-Fi 6 + Bluetooth M.2 kártya", "cat": "lap", "compat": "M.2 E-key · Wi-Fi 6 · Bluetooth 5.2 · laptopba és PC-be", "grade": "A", "price": 6900, "stock": 6, "icon": "card", "specs": [["Szabvány", "Wi-Fi 6 (802.11ax)"], ["Bluetooth", "5.2"], ["Csatlakozó", "M.2 E-key (2230)"], ["Chip", "Intel AX200"]]},
  {"id": "i5-4590", "name": "Intel Core i5-4590", "cat": "cpu", "compat": "LGA1150 · 4 mag · 3,3 GHz", "grade": "B", "price": 11900, "stock": 4, "icon": "cpu", "specs": [["Jellemzők", "LGA1150 · 4 mag · 3,3 GHz"]]},
  {"id": "r5-2600", "name": "AMD Ryzen 5 2600", "cat": "cpu", "compat": "AM4 · 6 mag · hűtővel", "grade": "B", "price": 17900, "stock": 3, "icon": "cpu", "specs": [["Jellemzők", "AM4 · 6 mag · hűtővel"]]},
  {"id": "q9550", "name": "Core 2 Quad Q9550", "cat": "cpu", "compat": "LGA775 · retro és régi irodai gépekhez", "grade": "B", "price": 5900, "stock": 2, "icon": "cpu", "specs": [["Jellemzők", "LGA775 · retro és régi irodai gépekhez"]]},
  {"id": "b85m", "name": "mATX alaplap, B85", "cat": "mobo", "compat": "LGA1150 · 2× DDR3 · SATA3", "grade": "B", "price": 12900, "stock": 3, "icon": "board", "specs": [["Jellemzők", "LGA1150 · 2× DDR3 · SATA3"]]},
  {"id": "b350m", "name": "mATX alaplap, B350", "cat": "mobo", "compat": "AM4 · 2× DDR4 · M.2", "grade": "B", "price": 19900, "stock": 2, "icon": "board", "specs": [["Jellemzők", "AM4 · 2× DDR4 · M.2"]]},
  {"id": "p4-agp", "name": "Socket 478 alaplap", "cat": "mobo", "compat": "AGP · IDE · 2× DDR · retro gépekhez", "grade": "C", "price": 9900, "stock": 1, "icon": "board", "specs": [["Jellemzők", "AGP · IDE · 2× DDR · retro gépekhez"]]},
  {"id": "ddr3", "name": "8 GB DDR3 SO-DIMM", "cat": "ram", "compat": "laptopba · 1600 MHz · 4 menet tesztelve", "grade": "A", "price": 7900, "stock": 9, "icon": "ram", "specs": [["Jellemzők", "laptopba · 1600 MHz · 4 menet tesztelve"]]},
  {"id": "ddr4-16", "name": "2×8 GB DDR4 DIMM", "cat": "ram", "compat": "asztali · 3200 MHz · tesztelve", "grade": "A", "price": 34900, "stock": 5, "icon": "ram", "specs": [["Jellemzők", "asztali · 3200 MHz · tesztelve"]]},
  {"id": "sdram", "name": "2×128 MB SDRAM PC133", "cat": "ram", "compat": "retro asztali gépekhez", "grade": "B", "price": 3900, "stock": 6, "icon": "ram", "specs": [["Jellemzők", "retro asztali gépekhez"]]},
  {"id": "gtx960", "name": "GeForce GTX 960 2 GB", "cat": "gpu", "compat": "PCIe 3.0 · 30 perces terhelésteszt", "grade": "B", "price": 12900, "stock": 2, "icon": "gpu", "specs": [["Jellemzők", "PCIe 3.0 · 30 perces terhelésteszt"]]},
  {"id": "rx570", "name": "Radeon RX 570 4 GB", "cat": "gpu", "compat": "PCIe 3.0 · 8 tűs táp", "grade": "B", "price": 18900, "stock": 2, "icon": "gpu", "specs": [["Jellemzők", "PCIe 3.0 · 8 tűs táp"]]},
  {"id": "agp6600", "name": "GeForce 6600 AGP", "cat": "gpu", "compat": "AGP 8× · Windows 98 és XP alá", "grade": "C", "price": 9900, "stock": 1, "icon": "gpu", "specs": [["Jellemzők", "AGP 8× · Windows 98 és XP alá"]]},
  {"id": "ssd240", "name": "240 GB SATA SSD", "cat": "store", "compat": "2,5\" · SMART tiszta", "grade": "A", "price": 11900, "stock": 8, "icon": "ssd", "specs": [["Jellemzők", "2,5\" · SMART tiszta"]]},
  {"id": "nvme500", "name": "500 GB NVMe SSD", "cat": "store", "compat": "M.2 2280 · PCIe · SMART tiszta", "grade": "A", "price": 26900, "stock": 4, "icon": "ssd", "specs": [["Jellemzők", "M.2 2280 · PCIe · SMART tiszta"]]},
  {"id": "hdd500", "name": "500 GB 2,5\" HDD", "cat": "store", "compat": "SATA · 7 mm · SMART tiszta", "grade": "B", "price": 6900, "stock": 6, "icon": "hdd", "specs": [["Jellemzők", "SATA · 7 mm · SMART tiszta"]]},
  {"id": "hdd1t", "name": "1 TB 3,5\" HDD", "cat": "store", "compat": "SATA · asztali · SMART tiszta", "grade": "B", "price": 7900, "stock": 5, "icon": "hdd", "specs": [["Jellemzők", "SATA · asztali · SMART tiszta"]]},
  {"id": "psu500", "name": "500 W ATX tápegység", "cat": "power", "compat": "80+ Bronze · terhelésteszten átment", "grade": "B", "price": 12900, "stock": 3, "icon": "psu", "specs": [["Jellemzők", "80+ Bronze · terhelésteszten átment"]]},
  {"id": "chg65", "name": "65 W laptoptöltő", "cat": "power", "compat": "Lenovo laptopokhoz · szögletes csatlakozó", "grade": "A", "price": 7900, "stock": 6, "icon": "charger", "specs": [["Jellemzők", "Lenovo laptopokhoz · szögletes csatlakozó"]]},
  {"id": "chg90", "name": "90 W laptoptöltő", "cat": "power", "compat": "Dell laptopokhoz · kerek csatlakozó", "grade": "A", "price": 7900, "stock": 4, "icon": "charger", "specs": [["Jellemzők", "Dell laptopokhoz · kerek csatlakozó"]]},
  {"id": "cooler", "name": "Processzorhűtő", "cat": "cool", "compat": "LGA115x és LGA1200 · rézmagos", "grade": "B", "price": 2900, "stock": 6, "icon": "fan", "specs": [["Jellemzők", "LGA115x és LGA1200 · rézmagos"]]},
  {"id": "fan120", "name": "120 mm házventilátor", "cat": "cool", "compat": "3 tűs · csendes", "grade": "A", "price": 1900, "stock": 10, "icon": "fan", "specs": [["Jellemzők", "3 tűs · csendes"]]},
  {"id": "paste", "name": "Hőpaszta, 4 g", "cat": "cool", "compat": "processzorhoz és videókártyához", "grade": "A", "price": 1500, "stock": 20, "icon": "fan", "specs": [["Jellemzők", "processzorhoz és videókártyához"]]},
  {"id": "lcd14", "name": "14\" HD laptopkijelző", "cat": "lap", "compat": "1366×768 · 40 tűs · ThinkPad T-sorozat", "grade": "A", "price": 12900, "stock": 3, "icon": "lcd", "specs": [["Jellemzők", "1366×768 · 40 tűs · ThinkPad T-sorozat"]]},
  {"id": "bat-t440", "name": "Akkumulátor ThinkPad T440 és T450", "cat": "lap", "compat": "új cellák · 6 hónap garancia", "grade": "A", "price": 10900, "stock": 4, "icon": "battery", "specs": [["Jellemzők", "új cellák · 6 hónap garancia"]]},
  {"id": "kb-t", "name": "Laptop-billentyűzet, magyar kiosztás", "cat": "lap", "compat": "ThinkPad T-sorozat", "grade": "A", "price": 8900, "stock": 2, "icon": "keyboard", "specs": [["Jellemzők", "ThinkPad T-sorozat"]]},
  {"id": "serial", "name": "Soros–USB átalakító", "cat": "cable", "compat": "DB9 · 1,8 m · Windows és Linux", "grade": "A", "price": 3400, "stock": 7, "icon": "cable", "specs": [["Jellemzők", "DB9 · 1,8 m · Windows és Linux"]]},
  {"id": "sata2", "name": "SATA-kábel, 2 db", "cat": "cable", "compat": "zárral · 50 cm", "grade": "A", "price": 900, "stock": 20, "icon": "cable", "specs": [["Jellemzők", "zárral · 50 cm"]]},
  {"id": "vga18", "name": "VGA-kábel, 1,8 m", "cat": "cable", "compat": "árnyékolt · ferritgyűrűs", "grade": "A", "price": 1500, "stock": 8, "icon": "cable", "specs": [["Jellemzők", "árnyékolt · ferritgyűrűs"]]},
  {"id": "isa-snd", "name": "ISA hangkártya, 16 bites", "cat": "retro", "compat": "DOS és Windows 98 alatt", "grade": "C", "price": 8900, "stock": 2, "icon": "card", "specs": [["Jellemzők", "DOS és Windows 98 alatt"]]},
  {"id": "ide80", "name": "IDE szalagkábel, 80 eres", "cat": "retro", "compat": "3 csatlakozó · 45 cm", "grade": "A", "price": 1200, "stock": 9, "icon": "ribbon", "specs": [["Jellemzők", "3 csatlakozó · 45 cm"]]},
  {"id": "fdd", "name": "3,5\" floppy meghajtó", "cat": "retro", "compat": "1,44 MB · tesztelt", "grade": "B", "price": 6900, "stock": 5, "icon": "floppy", "specs": [["Jellemzők", "1,44 MB · tesztelt"]]},
  {"id": "floppy10", "name": "3,5\" floppy, 10 db", "cat": "retro", "compat": "formázott · olvasási teszten átment", "grade": "A", "price": 3900, "stock": 12, "icon": "floppy", "specs": [["Jellemzők", "formázott · olvasási teszten átment"]]},
  {"id": "c64psu", "name": "Commodore 64 tápegység", "cat": "retro", "compat": "felújított · új kondenzátorok", "grade": "B", "price": 14900, "stock": 2, "icon": "psu", "specs": [["Jellemzők", "felújított · új kondenzátorok"]]}
];

/* szerviz: a típusazonosítók megegyeznek a beszámítás-kalkulátoréval */
/* példa-javítások a követő bemutatásához */
const TICKETS = {
  'RB-2041': {
    device: 'Lenovo ThinkPad T460', issue: 'Nem tölt, az akku gyorsan lemerül', stage: 3,
    quote: '24 900 Ft (akku és tisztítás)', eta: 'holnap 16:00-ig',
    log: [['11.07. 10:12', 'Beérkezett, átvételi lap kiállítva'], ['11.07. 14:40', 'Diagnosztika kész: akku 22 % kapacitás, a töltőport rendben'], ['11.08. 09:05', 'Árajánlatot elfogadta telefonon'], ['11.10. 08:30', 'Akkumulátor-csere folyamatban']]
  },
  'RB-2042': {
    device: 'Dell OptiPlex 3020', issue: 'Nem indul, bekapcsoláskor sípol', stage: 1,
    quote: 'diagnosztika után', eta: 'ma 18:00-ig árajánlat',
    log: [['11.10. 09:20', 'Beérkezett, átvételi lap kiállítva'], ['11.10. 11:05', 'Memóriateszt fut, az első modul hibás lehet']]
  },
  'RB-2043': {
    device: 'Commodore 64C', issue: 'Nincs kép, a tápegység melegszik', stage: 5,
    quote: '16 900 Ft (tápegység és kondenzátorok)', eta: 'átvehető nyitvatartási időben',
    log: [['11.03. 13:30', 'Beérkezett, átvételi lap kiállítva'], ['11.04. 10:00', 'Diagnosztika kész: a tápegység 5 V sínje ingadozik'], ['11.05. 15:20', 'Árajánlatot elfogadta e-mailben'], ['11.09. 12:10', 'Új kondenzátorok beforrasztva, 6 órás próba lefutott'], ['11.09. 16:45', 'Kész, átvehető']]
  }
};


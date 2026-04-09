export interface Flashcard {
  id: string;
  hungarian: string;
  english: string;
  pronunciation?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  cards: Flashcard[];
}

export const categories: Category[] = [
  {
    id: "basics",
    name: "Basics",
    icon: "📚",
    cards: [
      { id: "b1", hungarian: "Igen", english: "Yes", pronunciation: "EE-gen" },
      { id: "b2", hungarian: "Nem", english: "No", pronunciation: "nem" },
      { id: "b3", hungarian: "Szia", english: "Hi / Bye", pronunciation: "SEE-ya" },
      { id: "b4", hungarian: "Köszönöm", english: "Thank you", pronunciation: "KØ-sø-nøm" },
      { id: "b5", hungarian: "Kérem", english: "Please", pronunciation: "KAY-rem" },
      { id: "b6", hungarian: "Elnézést", english: "Excuse me", pronunciation: "EL-nay-zasht" },
      { id: "b7", hungarian: "Jó reggelt", english: "Good morning", pronunciation: "YO REG-gelt" },
      { id: "b8", hungarian: "Jó estét", english: "Good evening", pronunciation: "YO ESH-tayt" },
      { id: "b9", hungarian: "Viszlát", english: "Goodbye", pronunciation: "VIS-lat" },
      { id: "b10", hungarian: "Bocsánat", english: "Sorry", pronunciation: "BO-cha-not" },
    ],
  },
  {
    id: "food",
    name: "Food",
    icon: "🍽️",
    cards: [
      { id: "f1", hungarian: "Víz", english: "Water", pronunciation: "veez" },
      { id: "f2", hungarian: "Kávé", english: "Coffee", pronunciation: "KA-vay" },
      { id: "f3", hungarian: "Sör", english: "Beer", pronunciation: "shør" },
      { id: "f4", hungarian: "Kenyér", english: "Bread", pronunciation: "KE-nyayr" },
      { id: "f5", hungarian: "Gulyás", english: "Goulash", pronunciation: "GOO-yash" },
      { id: "f6", hungarian: "Étlap", english: "Menu", pronunciation: "AYT-lop" },
      { id: "f7", hungarian: "Számla", english: "Bill / Check", pronunciation: "SAM-la" },
      { id: "f8", hungarian: "Finom", english: "Delicious", pronunciation: "FEE-nom" },
      { id: "f9", hungarian: "Tej", english: "Milk", pronunciation: "tey" },
      { id: "f10", hungarian: "Hús", english: "Meat", pronunciation: "hoosh" },
    ],
  },
  {
    id: "transport",
    name: "Transportation",
    icon: "🚋",
    cards: [
      { id: "t1", hungarian: "Villamos", english: "Tram", pronunciation: "VIL-lo-mosh" },
      { id: "t2", hungarian: "Metró", english: "Metro", pronunciation: "MET-ro" },
      { id: "t3", hungarian: "Busz", english: "Bus", pronunciation: "boos" },
      { id: "t4", hungarian: "Megálló", english: "Stop", pronunciation: "MEG-al-lo" },
      { id: "t5", hungarian: "Jegy", english: "Ticket", pronunciation: "yej" },
      { id: "t6", hungarian: "Bérlet", english: "Pass", pronunciation: "BAYR-let" },
      { id: "t7", hungarian: "Merre van…?", english: "Where is…?", pronunciation: "MER-re von" },
      { id: "t8", hungarian: "Balra", english: "Left", pronunciation: "BOL-ra" },
      { id: "t9", hungarian: "Jobbra", english: "Right", pronunciation: "YOB-ra" },
      { id: "t10", hungarian: "Egyenesen", english: "Straight", pronunciation: "E-dye-ne-shen" },
    ],
  },
  {
    id: "daily",
    name: "Daily Phrases",
    icon: "💬",
    cards: [
      { id: "d1", hungarian: "Hogy vagy?", english: "How are you?", pronunciation: "HOJ voj" },
      { id: "d2", hungarian: "Jól vagyok", english: "I'm fine", pronunciation: "YOHL VO-dyok" },
      { id: "d3", hungarian: "Nem értem", english: "I don't understand", pronunciation: "nem AYR-tem" },
      { id: "d4", hungarian: "Beszélsz angolul?", english: "Do you speak English?", pronunciation: "BE-sayls ON-go-lool" },
      { id: "d5", hungarian: "Mennyibe kerül?", english: "How much does it cost?", pronunciation: "MEN-nyi-be KE-rewl" },
      { id: "d6", hungarian: "Segítség!", english: "Help!", pronunciation: "SHE-geet-shayg" },
      { id: "d7", hungarian: "Hol van a mosdó?", english: "Where is the bathroom?", pronunciation: "hol von a MOSH-do" },
      { id: "d8", hungarian: "Szeretném…", english: "I would like…", pronunciation: "SE-ret-naym" },
      { id: "d9", hungarian: "Ma", english: "Today", pronunciation: "ma" },
      { id: "d10", hungarian: "Holnap", english: "Tomorrow", pronunciation: "HOL-nop" },
    ],
  },
];

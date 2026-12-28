// What to do when a value is outside the crop's range. No doses on purpose:
// amounts depend on crop, soil and a lab test.
export const ADVICE: Record<string, { low: [string, string]; high: [string, string] }> = {
  N: { low: ["Add urea or compost in split doses.", "ইউরিয়া বা কম্পোস্ট ভাগে ভাগে দিন।"],
       high: ["Stop nitrogen fertiliser for now.", "আপাতত নাইট্রোজেন সার বন্ধ রাখুন।"] },
  P: { low: ["Apply TSP before planting.", "রোপণের আগে টিএসপি দিন।"],
       high: ["Skip phosphate fertiliser.", "ফসফেট সার দেবেন না।"] },
  K: { low: ["Apply MoP (potash).", "এমওপি (পটাশ) সার দিন।"],
       high: ["Skip potash fertiliser.", "পটাশ সার দেবেন না।"] },
  ph: { low: ["Add agricultural lime to reduce acidity.", "অম্লতা কমাতে কৃষি চুন দিন।"],
        high: ["Add compost or gypsum to reduce alkalinity.", "ক্ষারত্ব কমাতে কম্পোস্ট বা জিপসাম দিন।"] },
  EC: { low: ["Add organic matter.", "জৈব সার দিন।"],
        high: ["Flush with good water and improve drainage.", "ভালো পানি দিয়ে ধুয়ে নিষ্কাশন করুন।"] },
  temperature: { low: ["Mulch, or plant later in the season.", "মালচিং দিন বা পরে রোপণ করুন।"],
                 high: ["Mulch and irrigate in the evening.", "মালচিং দিন ও সন্ধ্যায় সেচ দিন।"] },
  humidity: { low: ["Irrigate.", "সেচ দিন।"], high: ["Improve drainage.", "পানি নিষ্কাশন করুন।"] },
};

export const AMOUNT_NOTE: [string, string] = [
  "For amounts, use the BARC Fertilizer Recommendation Guide or ask your agriculture officer.",
  "পরিমাণের জন্য BARC সার সুপারিশ গাইড দেখুন বা কৃষি কর্মকর্তার পরামর্শ নিন।",
];
export const RANGE_NOTE: [string, string] = [
  "Ideal ranges are the values seen in the training dataset, not an official recommendation.",
  "আদর্শ সীমা প্রশিক্ষণ ডেটাসেট থেকে নেওয়া, এটি সরকারি সুপারিশ নয়।",
];
export const SENSOR_NOTE: [string, string] = [
  "N, P and K are sensor estimates, not lab measurements.",
  "N, P ও K সেন্সরের আনুমানিক মান, ল্যাব পরীক্ষার ফল নয়।",
];
export const SAMPLING_NOTE: [string, string] = [
  "A probe reads only the soil around it. Read 5–10 random spots in each uniform part of the field and average them.",
  "প্রোব শুধু চারপাশের মাটি মাপে। জমির প্রতিটি একই রকম অংশে ৫–১০টি জায়গায় মেপে গড় করুন।",
];

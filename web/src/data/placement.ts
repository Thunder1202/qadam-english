/* Level test questions: 8 per part, parts A1 → B2, each matched to what that level on this site teaches.
   Part 3 tests built-B1 points A2 doesn't (used to, 2nd conditional, passive, reported speech, articles, since);
   part 4 tests built-B2 points (3rd and mixed conditionals, past deduction, reporting verbs, participle clauses, wish). */
import type { Question } from "@/lib/types";

export type PlacementQuestion = Question & { part: 1 | 2 | 3 | 4; text?: string };

const h = ["Read the sentence again.", "Gapni yana oʻqing."] as [string, string];
const q = (part: 1 | 2 | 3 | 4, id: string, x: Omit<PlacementQuestion, "id" | "part" | "hint" | "why">): PlacementQuestion =>
  ({ id: `pl-${id}`, part, hint: h, why: h, ...x });

const A1_TEXT = "Hi! I'm Malika. I'm 13 and I live in Bukhara with my mum, my dad and my brother Aziz. Aziz is 9. Every morning I walk to school. After school I play the piano.";
const A2_TEXT = "Last summer Bobur visited his grandparents in a small village near Samarkand. He had no internet there! At first he was bored, but soon he started helping his grandfather with the animals. Now he says it was the best summer of his life, and he wants to go back next year.";
const B1_TEXT = "Many teenagers say they cannot imagine life without their phones. However, a recent study suggests that students who leave their phones outside the classroom get better marks. The researchers believe this is not because phones are bad in themselves, but because notifications constantly interrupt concentration.";
const B2_TEXT = "Although the town council insisted that the new shopping centre would bring jobs, local shop owners remained sceptical. Several of them argued that, far from helping the community, the centre would draw customers away from the old market, which has been the heart of the town for centuries.";

export const PLACEMENT: PlacementQuestion[] = [
  // Part 1 · A1
  q(1, "1-1", { kind: "choose", prompt: "My sister ___ twelve years old.", options: ["is", "are", "am"], accepted: ["is"], tr: "Singlim oʻn ikki yoshda." }),
  q(1, "1-2", { kind: "type", prompt: "We ___ like fish. (not)", accepted: ["don't", "do not"], tr: "Biz baliqni yoqtirmaymiz." }),
  q(1, "1-3", { kind: "choose", prompt: "There ___ two windows in my room.", options: ["are", "is", "be"], accepted: ["are"], tr: "Xonamda ikkita deraza bor." }),
  q(1, "1-4", { kind: "type", prompt: "He ___ football every Saturday. (play)", accepted: ["plays"], tr: "U har shanba futbol oʻynaydi." }),
  q(1, "1-5", { kind: "choose", prompt: "Look! The children ___ in the park.", options: ["are running", "run", "runs"], accepted: ["are running"], tr: "Qara! Bolalar parkda yugurishyapti." }),
  q(1, "1-6", { kind: "type", prompt: "Yesterday I ___ to the market. (go)", accepted: ["went"], tr: "Kecha bozorga bordim." }),
  q(1, "1-7", { kind: "choose", text: A1_TEXT, prompt: "Where does Malika live?", options: ["In Bukhara", "In Tashkent", "In Samarkand"], accepted: ["In Bukhara"], tr: "Malika qayerda yashaydi? – Buxoroda." }),
  q(1, "1-8", { kind: "rightwrong", text: A1_TEXT, prompt: "Malika goes to school by bus.", accepted: ["wrong"], tr: "Malika maktabga avtobusda boradi. (Yoʻq, piyoda boradi.)" }),
  // Part 2 · A2
  q(2, "2-1", { kind: "type", prompt: "Tashkent is ___ than Khiva. (big)", accepted: ["bigger"], tr: "Toshkent Xivadan kattaroq." }),
  q(2, "2-2", { kind: "choose", prompt: "It's the ___ film I have ever seen.", options: ["best", "better", "good"], accepted: ["best"], tr: "Bu men koʻrgan eng yaxshi film." }),
  q(2, "2-3", { kind: "type", prompt: "I ___ TV when my dad came home. (watch)", accepted: ["was watching"], tr: "Dadam uyga kelganda men televizor koʻrayotgan edim." }),
  q(2, "2-4", { kind: "choose", prompt: "Have you ever ___ to Turkey?", options: ["been", "went", "go"], accepted: ["been"], tr: "Hech Turkiyada boʻlganmisiz?" }),
  q(2, "2-5", { kind: "type", prompt: "If it rains tomorrow, we ___ at home. (stay)", accepted: ["will stay", "'ll stay"], tr: "Agar ertaga yomgʻir yogʻsa, uyda qolamiz." }),
  q(2, "2-6", { kind: "choose", prompt: "How ___ water do you drink every day?", options: ["much", "many", "a few"], accepted: ["much"], tr: "Har kuni qancha suv ichasiz?" }),
  q(2, "2-7", { kind: "choose", text: A2_TEXT, prompt: "How did Bobur feel at first?", options: ["bored", "excited", "angry"], accepted: ["bored"], tr: "Bobur avvaliga oʻzini qanday his qildi? – Zerikdi." }),
  q(2, "2-8", { kind: "choose", text: A2_TEXT, prompt: "What does Bobur want to do next year?", options: ["Go back to the village", "Stay at home", "Visit Tashkent"], accepted: ["Go back to the village"], tr: "Bobur kelasi yili nima qilmoqchi? – Qishloqqa qaytib bormoqchi." }),
  // Part 3 · B1
  q(3, "3-1", { kind: "type", prompt: "When I was little, I ___ play outside every day, but now I don't.", accepted: ["used to"], tr: "Kichikligimda har kuni tashqarida oʻynardim, lekin hozir oʻynamayman." }),
  q(3, "3-2", { kind: "choose", prompt: "If I ___ a lot of money, I would travel around the world.", options: ["had", "have", "will have"], accepted: ["had"], tr: "Agar pulim koʻp boʻlganida, butun dunyo boʻylab sayohat qilardim." }),
  q(3, "3-3", { kind: "type", prompt: "This bridge ___ in 1965. (build)", accepted: ["was built"], tr: "Bu koʻprik 1965-yilda qurilgan." }),
  q(3, "3-4", { kind: "choose", prompt: "Yesterday she told me that she ___ tired.", options: ["was", "is", "be"], accepted: ["was"], tr: "Kecha u menga charchaganini aytdi." }),
  q(3, "3-5", { kind: "type", prompt: "I have lived here ___ 2019.", accepted: ["since"], tr: "Men bu yerda 2019-yildan beri yashayman." }),
  q(3, "3-6", { kind: "choose", prompt: "___ Amu Darya is a long river in Central Asia.", options: ["The", "A", "An"], accepted: ["The"], tr: "Amudaryo – Markaziy Osiyodagi uzun daryo." }),
  q(3, "3-7", { kind: "choose", text: B1_TEXT, prompt: "Why, according to the researchers, do phones hurt marks?", options: ["Notifications interrupt concentration", "Phones are bad in themselves", "Students can't read on phones"], accepted: ["Notifications interrupt concentration"], tr: "Tadqiqotchilar fikricha, telefonlar nega baholarga zarar beradi? – Bildirishnomalar diqqatni boʻladi." }),
  q(3, "3-8", { kind: "rightwrong", text: B1_TEXT, prompt: "The study says students should not have phones at all.", accepted: ["wrong"], tr: "Tadqiqotda oʻquvchilarda umuman telefon boʻlmasligi kerak deyilgan. (Yoʻq.)" }),
  // Part 4 · B2
  q(4, "4-1", { kind: "type", prompt: "If I had studied harder, I ___ the exam. (pass)", accepted: ["would have passed", "'d have passed"], tr: "Agar qattiqroq oʻqiganimda, imtihondan oʻtgan boʻlardim." }),
  q(4, "4-2", { kind: "choose", prompt: "He ___ have taken the bus – his car is still here.", options: ["must", "can't", "shouldn't"], accepted: ["must"], tr: "U avtobusda ketgan boʻlsa kerak – mashinasi hali shu yerda." }),
  q(4, "4-3", { kind: "type", prompt: "She denied ___ the money. (take)", accepted: ["taking", "having taken"], tr: "U pulni olganini rad etdi." }),
  q(4, "4-4", { kind: "choose", prompt: "___ the letter, she started to cry.", options: ["Having read", "Read", "Having reading"], accepted: ["Having read"], tr: "Xatni oʻqib boʻlib, u yigʻlay boshladi." }),
  q(4, "4-5", { kind: "type", prompt: "I wish I ___ that to her yesterday. (not / say)", accepted: ["hadn't said", "had not said"], tr: "Kecha unga buni aytmaganimda edi." }),
  q(4, "4-6", { kind: "choose", prompt: "If she had taken that job in London, she ___ in England now.", options: ["would be living", "would have lived", "will live"], accepted: ["would be living"], tr: "Agar u Londondagi oʻsha ishni olganida, hozir Angliyada yashayotgan boʻlardi." }),
  q(4, "4-7", { kind: "choose", text: B2_TEXT, prompt: "What did the shop owners think?", options: ["The centre would take customers from the market", "The centre would bring many jobs", "The old market should close"], accepted: ["The centre would take customers from the market"], tr: "Doʻkon egalari nima deb oʻylashdi? – Markaz bozordan xaridorlarni olib ketadi." }),
  q(4, "4-8", { kind: "choose", text: B2_TEXT, prompt: "In the text, \"sceptical\" means…", options: ["not believing it", "very happy", "angry and loud"], accepted: ["not believing it"], tr: "Matnda «sceptical» – ishonmaydigan, shubhali degani." }),
];

/**
 * Sample texts for the spam checker. They were written for this page, so nobody's real
 * messages are on it. The model in src/lib/spam.js learns from these lists when the page loads:
 * add a line to either list and the checker changes.
 */
export const spam = [
  'Congratulations! You have won a cash prize of ₹50,000. Claim now',
  'You are the lucky winner of our weekly draw. Call now to claim your prize',
  'Winner! Your number was selected for a free phone. Reply YES to claim',
  'Claim your free gift voucher before midnight. Limited offer',
  'You have been selected for a £1000 shopping voucher. Click the link',
  'Free entry in our weekly competition. Text WIN to enter now',
  'Your account is blocked. Update your KYC now at this link',
  'Dear customer, your bank account will be suspended today. Verify your details',
  'Urgent: your KYC has expired. Click to update or your SIM will be blocked',
  'Your card has been blocked. Call this number to verify your PIN',
  'Your parcel is held at customs. Pay a small fee of ₹25 to release it',
  'Delivery failed. Pay the pending fee here to get your package',
  'Final notice: pay the customs fee within 24 hours or your parcel is returned',
  'Get an instant loan of ₹5,00,000 with no documents. Apply now',
  'Pre-approved personal loan at low interest. Click to apply today',
  'Earn ₹5,000 daily from home. No experience needed. Join on WhatsApp',
  'Part time job offer: earn money online, work from home, register now',
  'Double your money in 7 days with our crypto plan. Guaranteed returns',
  'Invest today and get guaranteed profit. Limited seats, join now',
  'Exclusive offer! 80% off on all brands today only. Shop now at this link',
  'Flat ₹200 cashback waiting in your wallet. Claim within 24 hours',
  'Your reward points expire today. Redeem now for cash',
  'Hot deals just for you. Buy one get one free. Order now',
  'Your electricity will be disconnected tonight. Call the officer immediately',
  'You have a pending tax refund of ₹15,490. Submit your bank details here',
  'Play rummy online and win real cash. Get a ₹500 bonus on sign up',
  'Unlock free premium access now. Click the link and enter your card number',
  'Your lottery ticket won £2,000. Send your bank details to receive the cash',
  'Last chance to win a new car. Text now, offer ends today',
  'Dear user, your free trial prize is waiting. Verify your number to claim it',
]

export const real = [
  'Call me when your class ends',
  'I will be home by seven, please keep dinner for me',
  'Did you eat? Amma is asking about you',
  'The demo is moved to 3 pm tomorrow, tell the others',
  'Can you send me the notes from the database class?',
  'Your interview is on Thursday at 10 am in the seminar hall',
  'Interview slots are open for Thursday. Choose one from the sheet',
  'The library book is due back on Friday',
  'I pushed the fix, can you review the code tonight?',
  'Bus is late again, start the meeting without me',
  'Happy birthday! See you in the evening',
  'Are we still meeting at the canteen after lab?',
  'Please bring your record book to the lab tomorrow',
  'Reached the station, where are you?',
  'Thanks for your help with the project yesterday',
  'The placement cell has shared the list of students for the test',
  'Your appointment with the doctor is on Monday at 9 am',
  'Dad will pick you up from the station on Friday evening',
  'Can we talk later? I am in a meeting',
  'Our train leaves at 6, please pack your bag tonight',
  'The server is down again, I am checking the logs',
  'Good morning, the class is cancelled today',
  'I have shared the report with sir, he will check it on Monday',
  'Let me know when you reach home',
  'We need two more people for the football match on Sunday',
  'Sorry, I missed your call. I was in the lab',
  'What time does the exam start tomorrow?',
  'Please buy milk and bread on your way home',
  'The team liked your presentation, well done',
  'Your order from the canteen is ready to pick up',
]

/** The checker's starting message. */
export const example = 'Congratulations, you have won a £500 voucher. Claim it within 24 hours.'

/** One click fills the checker with one of these. */
export const samples = [
  { name: 'Prize', text: example },
  { name: 'Parcel fee', text: 'Your parcel is waiting. Pay the ₹25 delivery fee today to release it.' },
  { name: 'Interview', text: 'Hi Joe, can you come for an interview on Thursday at 10 am?' },
  { name: 'From home', text: 'Call me when you reach the station. Dinner is ready at home.' },
]

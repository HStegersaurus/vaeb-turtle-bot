/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Other/javascript.js to edit this template
 */

// main.js
import 'dotenv/config';
import { Telegraf } from 'telegraf';

console.log('Starting VÆB Turtle Bot...');
// Check token
if (!process.env.TELEGRAM_BOT_TOKEN) {
  throw new Error('TELEGRAM_BOT_TOKEN is missing in .env');
}

// Create bot
const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

// Example triggers
const triggers = [
  { keywords: ['hello'], response: 'WHATS UP VÆB GANG' },
  { keywords: ['ja ja'], response: 'DING DONG' },
  { keywords: ['good morning', 'gm'], response: 'TOP O’ THE MORNIN TO YA 🌞' },
  { keywords: ["what's up", "whats up"], response: 'Just vibing in the shell 🐢' },
  { keywords: ['that would be a dream'], response: 'that WOULD be a dream' },
  { keywords: ["I voted for VAEB", "I voted for VÆB"], response: 'VÆB will love you FOREVER AND EVER AND EVER'},
  { keywords: ["It's 21:00","It's 8 pm", "It's 8 o'clock", "Its 20:00", "Its 8 pm", "Its 8 oclock", "Its 8 o'clock"], response: 'FREAKY HOUR'},
  { keywords: ["I love you VAEB Turtle","I love you VÆB Turtle!"], response: 'VÆB Turtle loves you! :D'},
  { keywords: ["Wake up"], response: 'Time for PARADE'},
  { keywords: ["What is your favorite date?"], response: '17th of June... its always a GOOD DAY!!'},
  { keywords: ["favorite waffles", "favorite types of waffles"], response: 'GRRRRRRRRRANDMA WAFFLES'},
  { keywords: ["waffles"], response: 'so cute'},
  { keywords: ["so cute", "you're so cute", "youre so cute"], response: 'i so smol'},
  { keywords: ["VÆB turtle", "VAEB Turtle"], response: '🐢 you rang?'},
  { keywords: ["Who should have won Eurovision 2025"], response: 'VÆB of course! 😎🌊⛵️'},
  { keywords: ["Who is Matthias?"], response: 'smol VÆB! 😎🌊⛵ \n (ask tell me more about Matthias to view more information)'},
  { keywords: ["Who is Halfdan?"], response: 'BIG VÆB! 😎🌊⛵ \n (ask tell me more about Halfdan to view more information)'},
  { keywords: ["discord"], response: 'please join VÆB DISCORD!! https://discord.gg/fSuyCjPuGf'},
  { keywords: ["something nice"], response: 'VÆB turtle believes in you 🐢💚 always'},
  { keywords: ["youtube"], response: 'JOIN VÆB GANG! 😎🌊 PLEASE SUBSCRIBE TO MY YOUTUBE https://m.youtube.com/@Bara_vaeb/posts'},
  { keywords: ["today"], response: 'ITS ALWAYS A GOOD DAY'},
  { keywords: ["I'm bored", "What should I do"], response: 'Let`s turn that mood around - turn on a VÆB song and turn up the volume! (you can always ask me what song you should listen to!)'},
  { keywords: ["good night", "gn"], response: 'Good night, keep vibin` in your dreams 💤⭐️'},
  { keywords: ["pet"], response: 'Please pet VÆB Turtle?? 🐢💚 \n https://vaebgang.com/pet_turtle.php'},
  { keywords: ["sad"], response: 'VÆB LOVES YOU AND VÆB LOVES EVERYBODY 💚😎 \n https://vaebgang.com/cutey.html'},
  { keywords: ["what do you eat"], response: 'mostly GRANDMA WAFFLES'},
  { keywords: ["how are you"], response: 'just VÆBing'},
  { keywords: ["VAEB Gang", "VÆB Gang"], response: 'STAY STRONG VÆB GANG! 😎🌊⛵'},
  { keywords: ["what does VÆB mean"], response: 'VÆB is made of the Icelandic words virðing, æðruleysi, and bullandistemming, which mean respect, serenity, and good atmosphere. Additionally, VÆB sounds like the English word vibe.'},
  { keywords: ["tired"], response: 'so sleeeeepy'},
  { keywords: ["veggietales"], response: 'REMEMBER God made you special and He loves you VERY MUCH!'},
  { keywords: ["I want to be a doctor"], response: 'If you want to be doctor, you can be doctor! VÆB will help you. VÆB Turtle remembers Matthias said you can practice on him!'},
  { keywords: ["secret"], responses: ['I once met Dr. Saxophone', 'I was on the Eurovision stage with VÆB... you just didn`t see me', 'I like to hum ROA to myself when no one is listening.', 'I like to float on my back and stare at the sky.', 'I write poetry sometimes. About waffles. and boats. and silver sparkly glasses.']},
  { keywords: ["tell me more about Matthias"], response: 'Matthias David Matthiasson (born on December 7, 2004) is the youngest of six siblings from Kopavogur, Iceland. He and his older brother Halfdan Helgi Matthiasson formed the band VÆB on August 5th, 2022 when they released a comedic song Aron Can (Bordar kal) on Spotify. Before VÆB, Matthias was part of the 2020 TV series Eurogardurinn in Iceland and also was the voice of the Icelandic Nemo. When not performing, both Matthias and his brother Halfdan are active in their church where their parents direct the choirs and thier mom is a deacon. Matthias also loves Minecraft and often posts Minecraft Youtube videos with his brother.'},
  { keywords: ["tell me more about Halfdan"], response: 'Halfdan Helgi Matthiasson (born on June 4th, 2003) is a twin, one of six siblings from Kopavogur, Iceland. He and his younger brother Matthias David Matthiasson formed the band VÆB on August 5th, 2022 when they released a comedic song Aron Can (Bordar kal) on Spotify. Before VÆB, Halfdan won the Icelandic singing competition The Christmas Star in 2015. When not performing, Halfdan, like his brother, is also active in their church. Additionally, Halfdan enjoys hosting livestreams where he plays a variety of video games and interracts with the VÆB Gang.'},
  { keywords: ["Stickers"], response: 'https://t.me/addstickers/VBStickers5'},
  { keywords: ["video"], responses: ['https://www.youtube.com/watch?v=-yJwUsA40K4',
                                    'https://www.youtube.com/watch?v=y67Pc12AML8',
                                    'https://www.youtube.com/shorts/RzY9PBUEymc',
                                    'https://www.youtube.com/watch?v=r-PJuOmaCwk',
                                    'https://www.youtube.com/watch?v=_T8pPQsqpFY',
                                    'https://www.youtube.com/watch?v=Or1NYmPckLY',
                                    'https://www.youtube.com/watch?v=rvgoJHqsJdA',
                                    'https://www.youtube.com/watch?v=kq_BE2SPsB4',
                                    'https://www.youtube.com/watch?v=N-EOWj8jgvc',
                                    'https://www.youtube.com/watch?v=N02EULTRmBU',
                                    'https://www.youtube.com/watch?v=Mcp0JASocyw&t=220s',
                                    'https://www.youtube.com/watch?v=OM98-TTJWCg',
                                    'https://www.youtube.com/watch?v=HFvmbDYtihc&t=201s',
                                    'https://www.youtube.com/watch?v=QaxwKpS4nFw',
                                    'https://www.youtube.com/watch?v=X4mMEeTy6nc',
                                    'https://www.youtube.com/watch?v=QSb8c70Y8Ko',
                                    'https://www.youtube.com/watch?v=Qha9m8Q-BcE',
                                    'https://www.youtube.com/watch?v=rPmtmzCLLRc',
                                    'https://www.youtube.com/watch?v=hAqlxXLhnwk',
                                    'https://www.youtube.com/watch?v=s4KIsw4dMF0',
                                    'https://www.youtube.com/shorts/CbJS6nFRNdE',
                                    'https://www.youtube.com/shorts/gg6IMnEowbI',
                                    'https://www.youtube.com/shorts/LWwd68BIaWk',
                                    'https://www.youtube.com/shorts/OkRmSCV8XYA',
                                    'https://www.youtube.com/shorts/SZhjuyKKmZk',
                                    'https://www.youtube.com/shorts/7X-6y9RM67g',
                                    'https://www.youtube.com/shorts/7cdZKZXgHsk',
                                    'https://www.youtube.com/shorts/0ESlfH-c8hQ',
                                    'https://www.youtube.com/shorts/RE16Pg9_dAg',
                                    'https://www.youtube.com/shorts/m4XZ_v9Bed4',
                                    'https://www.youtube.com/shorts/G1LXaPdwX6k',
                                    'https://www.youtube.com/shorts/VxY9BSOb9qI',
                                    'https://www.youtube.com/shorts/lllJlQ8VuxQ',
                                    'https://www.youtube.com/shorts/wVHVVji93Uk',
                                    'https://www.youtube.com/shorts/JLaSpgSf5hU',
                                    'https://www.youtube.com/shorts/4dbZRJf5d3o',
                                    'https://www.youtube.com/shorts/IDqRKky27Iw',
                                    'https://www.youtube.com/shorts/q7Vr7wYJ2qA',
                                    'https://www.youtube.com/shorts/0Q5iU6G-bP4',
                                    'https://www.youtube.com/shorts/-bWQD8Eb_O8',
                                    'https://www.youtube.com/shorts/7xxIY-gTgQ8',
                                    'https://www.youtube.com/shorts/ntGJPCjGwdE',
                                    'https://www.youtube.com/shorts/pGtqScYFln4',
                                    'https://www.youtube.com/shorts/qTHM0Fg03Sw']},
  { keywords: ["song"], responses: ['Róa!! \n https://music.youtube.com/watch?v=IhvM2SYeZ2Y&si=eGabUHp8cK6H3Uin', 
                                    'Biomynd!! \n https://music.youtube.com/watch?v=8KBI4In_fX0&si=_KL62CrpZrPXejqA',
                                    'DR. SAXOPHONE!! \n https://music.youtube.com/watch?v=qzx2J9uNrTA&si=Eyx_oOpHG1N2GXbA',
                                    'Róa (AXMO Remix)!! \n https://music.youtube.com/watch?v=iO6eIE1tKfs&si=f9QimZ4CG19bqASU', 
                                    'Róa English Jazz Version!! \n https://music.youtube.com/watch?v=l5fUxXTd--U&si=EcPdDVFbNo-tiFNI', 
                                    'JAJA DING DONG!! \n https://music.youtube.com/watch?v=uELS_IgDRN8&si=bGhaZebH_5aEoo_m', 
                                    'Movie Scene!! \n https://music.youtube.com/watch?v=4rSV2kueo_o&si=vzYeFz9dDGfqH-UO', 
                                    'DJAMMID KALLAR!! \n https://music.youtube.com/watch?v=AQyX8QnneSk&si=XWpqvg4spkHFkqSs', 
                                    'TOM HOLLAND!! \n https://music.youtube.com/watch?v=Qo_-of58-wk&si=Xj_Y-yceFOvrwLA6', 
                                    'UT A GOLFID (CLUB MIX)!! \n https://music.youtube.com/watch?v=oy2oyGx0LLI&si=I_GRm1FR7pbG9epK', 
                                    'GLÆPI!! \n https://music.youtube.com/watch?v=vGt3dsvkfeI&si=nc6GbVVI4LB_ALSm', 
                                    'ARON CAN!! \n https://music.youtube.com/watch?v=S38TTiG7pTs&si=pZXgv0nDfMjr0MxY', 
                                    'EG ER A LEIDINNI (REMIX)!! \n https://music.youtube.com/watch?v=Y_bnC1PLulE&si=LcI8D4_-Sz9m0eak', 
                                    'Biomynd (Live Acoustic)!! \n https://music.youtube.com/watch?v=_JlnsJlEL3o&si=iHNUvw3f2I9gJ_Ew', 
                                    'sumarid sveik okkur!! \n https://music.youtube.com/watch?v=s4KIsw4dMF0&si=ceXxT2rkeYpPf57X']}
    ];

// Normalize text
function normalize(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[^\w\s']/g, '')
    .trim();
}

// Listen for text messages
bot.on('text', (ctx) => {
  const text = normalize(ctx.message.text);
  const sentResponses = new Set();

  for (const trigger of triggers) {
    for (const keyword of trigger.keywords.map(normalize)) {
      if (text.includes(keyword)) {
        let response = '';

        if (Array.isArray(trigger.responses)) {
          response = trigger.responses[Math.floor(Math.random() * trigger.responses.length)];
        } else if (typeof trigger.response === 'string') {
          response = trigger.response;
        }

        if (response && !sentResponses.has(response)) {
          ctx.reply(response);
          sentResponses.add(response);
        }
      }
    }
  }
});

// Start bot
bot.launch();
console.log('🐢 VÆB Turtle Bot is running...');

// Graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));


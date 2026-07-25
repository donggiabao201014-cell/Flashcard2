// =========================================================================
// CONSOLIDATED ENGLISH FLASHCARDS DATASET (100 Irregular Verbs)
// =========================================================================
const elements = [
    {n: 1, s: "Be - Was/Were", name: "be - was/were /biː/ - /wɒz/, /wɜː(r)/", w: "", c: "reactive-nonmetal", catName: "VERB", config: "Thì, là, ở", state: "Irregular", disc: ""},
    {n: 2, s: "Become - Became", name: "become - became /bɪˈkʌm/ - /bɪˈkeɪm/", w: "", c: "noble-gas", catName: "VERB", config: "Trở nên, trở thành", state: "Irregular", disc: ""},
    {n: 3, s: "Begin - Began", name: "begin - began /bɪˈɡɪn/ - /bɪˈɡæn/", w: "", c: "alkali-metal", catName: "VERB", config: "Bắt đầu", state: "Irregular", disc: ""},
    {n: 4, s: "Bite - Bit", name: "bite - bit /baɪt/ - /bɪt/", w: "", c: "alkaline-earth", catName: "VERB", config: "Cắn", state: "Irregular", disc: ""},
    {n: 5, s: "Bleed - Bled", name: "bleed - bled /bliːd/ - /bled/", w: "", c: "metalloid", catName: "VERB", config: "Chảy máu", state: "Irregular", disc: ""},
    {n: 6, s: "Blow - Blew", name: "blow - blew /bloʊ/ - /bluː/", w: "", c: "reactive-nonmetal", catName: "VERB", config: "Thổi", state: "Irregular", disc: ""},
    {n: 7, s: "Break - Broke", name: "break - broke /breɪk/ - /broʊk/", w: "", c: "reactive-nonmetal", catName: "VERB", config: "Làm vỡ, bẻ gãy", state: "Irregular", disc: ""},
    {n: 8, s: "Bring - Brought", name: "bring - brought /brɪŋ/ - /brɔːt/", w: "", c: "reactive-nonmetal", catName: "VERB", config: "Mang đến", state: "Irregular", disc: ""},
    {n: 9, s: "Build - Built", name: "build - built /bɪld/ - /bɪlt/", w: "", c: "reactive-nonmetal", catName: "VERB", config: "Xây dựng", state: "Irregular", disc: ""},
    {n: 10, s: "Burn - Burnt", name: "burn - burnt /bɜːrn/ - /bɜːrnt/", w: "", c: "noble-gas", catName: "VERB", config: "Đốt cháy, bỏng", state: "Irregular", disc: ""},
    {n: 11, s: "Buy - Bought", name: "buy - bought /baɪ/ - /bɔːt/", w: "", c: "alkali-metal", catName: "VERB", config: "Mua, mua sắm", state: "Irregular", disc: ""},
    {n: 12, s: "Catch - Caught", name: "catch - caught /kætʃ/ - /kɔːt/", w: "", c: "alkaline-earth", catName: "VERB", config: "Bắt, chụp được", state: "Irregular", disc: ""},
    {n: 13, s: "Choose - Chose", name: "choose - chose /tʃuːz/ - /tʃoʊz/", w: "", c: "post-transition", catName: "VERB", config: "Lựa chọn, chọn lựa", state: "Irregular", disc: ""},
    {n: 14, s: "Come - Came", name: "come - came /kʌm/ - /keɪm/", w: "", c: "metalloid", catName: "VERB", config: "Đến, đi đến", state: "Irregular", disc: ""},
    {n: 15, s: "Cost - Cost", name: "cost - cost /kɔːst/ - /kɔːst/", w: "", c: "reactive-nonmetal", catName: "VERB", config: "Có giá là", state: "Irregular", disc: ""},
    {n: 16, s: "Cut - Cut", name: "cut - cut /kʌt/ - /kʌt/", w: "", c: "reactive-nonmetal", catName: "VERB", config: "Cắt, chặt", state: "Irregular", disc: ""},
    {n: 17, s: "Dig - Dug", name: "dig - dug /dɪɡ/ - /dʌɡ/", w: "", c: "reactive-nonmetal", catName: "VERB", config: "Đào đất", state: "Irregular", disc: ""},
    {n: 18, s: "Do - Did", name: "do - did /duː/ - /dɪd/", w: "", c: "noble-gas", catName: "VERB", config: "Làm", state: "Irregular", disc: ""},
    {n: 19, s: "Draw - Drew", name: "draw - drew /drɔː/ - /druː/", w: "", c: "alkali-metal", catName: "VERB", config: "Vẽ, kéo", state: "Irregular", disc: ""},
    {n: 20, s: "Dream - Dreamt", name: "dream - dreamt /driːm/ - /dremt/", w: "", c: "alkaline-earth", catName: "VERB", config: "Mơ thấy", state: "Irregular", disc: ""},
    {n: 21, s: "Drink - Drank", name: "drink - drank /drɪŋk/ - /dræŋk/", w: "", c: "transition-metal", catName: "VERB", config: "Uống", state: "Irregular", disc: ""},
    {n: 22, s: "Drive - Drove", name: "drive - drove /draɪv/ - /droʊv/", w: "", c: "transition-metal", catName: "VERB", config: "Lái xe, điều khiển xe", state: "Irregular", disc: ""},
    {n: 23, s: "Eat - Ate", name: "eat - ate /iːt/ - /eɪt/", w: "", c: "transition-metal", catName: "VERB", config: "Ăn", state: "Irregular", disc: ""},
    {n: 24, s: "Fall - Fell", name: "fall - fell /fɔːl/ - /fel/", w: "", c: "transition-metal", catName: "VERB", config: "Ngã, rơi", state: "Irregular", disc: ""},
    {n: 25, s: "Feed - Fed", name: "feed - fed /fiːd/ - /fed/", w: "", c: "transition-metal", catName: "VERB", config: "Cho ăn", state: "Irregular", disc: ""},
    {n: 26, s: "Feel - Felt", name: "feel - felt /fiːl/ - /felt/", w: "", c: "transition-metal", catName: "VERB", config: "Cảm thấy, cảm giác", state: "Irregular", disc: ""},
    {n: 27, s: "Fight - Fought", name: "fight - fought /faɪt/ - /fɔːt/", w: "", c: "transition-metal", catName: "VERB", config: "Chiến đấu, đánh nhau", state: "Irregular", disc: ""},
    {n: 28, s: "Find - Found", name: "find - found /faɪnd/ - /faʊnd/", w: "", c: "transition-metal", catName: "VERB", config: "Tìm thấy", state: "Irregular", disc: ""},
    {n: 29, s: "Fly - Flew", name: "fly - flew /flaɪ/ - /fluː/", w: "", c: "transition-metal", catName: "VERB", config: "Bay", state: "Irregular", disc: ""},
    {n: 30, s: "Forget - Forgot", name: "forget - forgot /fərˈɡet/ - /fərˈɡɑːt/", w: "", c: "transition-metal", catName: "VERB", config: "Quên", state: "Irregular", disc: ""},
    {n: 31, s: "Forgive - Forgave", name: "forgive - forgave /fərˈɡɪv/ - /fərˈɡeɪv/", w: "", c: "post-transition", catName: "VERB", config: "Tha thứ", state: "Irregular", disc: ""},
    {n: 32, s: "Freeze - Froze", name: "freeze - froze /friːz/ - /froʊz/", w: "", c: "metalloid", catName: "VERB", config: "Đóng băng, đông cứng", state: "Irregular", disc: ""},
    {n: 33, s: "Get - Got", name: "get - got /ɡet/ - /ɡɑːt/", w: "", c: "metalloid", catName: "VERB", config: "Có được, lấy được", state: "Irregular", disc: ""},
    {n: 34, s: "Give - Gave", name: "give - gave /ɡɪv/ - /ɡeɪv/", w: "", c: "reactive-nonmetal", catName: "VERB", config: "Cho, tặng", state: "Irregular", disc: ""},
    {n: 35, s: "Go - Went", name: "go - went /ɡoʊ/ - /went/", w: "", c: "reactive-nonmetal", catName: "VERB", config: "Đi", state: "Irregular", disc: ""},
    {n: 36, s: "Grow - Grew", name: "grow - grew /ɡroʊ/ - /ɡruː/", w: "", c: "noble-gas", catName: "VERB", config: "Lớn lên, mọc", state: "Irregular", disc: ""},
    {n: 37, s: "Hang - Hung", name: "hang - hung /hæŋ/ - /hʌŋ/", w: "", c: "alkali-metal", catName: "VERB", config: "Treo lên", state: "Irregular", disc: ""},
    {n: 38, s: "Have - Had", name: "have - had /hæv/ - /hæd/", w: "", c: "alkaline-earth", catName: "VERB", config: "Có", state: "Irregular", disc: ""},
    {n: 39, s: "Hear - Heard", name: "hear - heard /hɪr/ - /hɜːrd/", w: "", c: "transition-metal", catName: "VERB", config: "Nghe thấy", state: "Irregular", disc: ""},
    {n: 40, s: "Hide - Hid", name: "hide - hid /haɪd/ - /hɪd/", w: "", c: "transition-metal", catName: "VERB", config: "Trốn, giấu", state: "Irregular", disc: ""},
    {n: 41, s: "Hit - Hit", name: "hit - hit /hɪt/ - /hɪt/", w: "", c: "transition-metal", catName: "VERB", config: "Đụng, đập, đánh", state: "Irregular", disc: ""},
    {n: 42, s: "Hold - Held", name: "hold - held /hoʊld/ - /held/", w: "", c: "transition-metal", catName: "VERB", config: "Cầm, nắm, giữ", state: "Irregular", disc: ""},
    {n: 43, s: "Hurt - Hurt", name: "hurt - hurt /hɜːrt/ - /hɜːrt/", w: "", c: "transition-metal", catName: "VERB", config: "Làm đau, bị đau", state: "Irregular", disc: ""},
    {n: 44, s: "Keep - Kept", name: "keep - kept /kiːp/ - /kept/", w: "", c: "transition-metal", catName: "VERB", config: "Giữ", state: "Irregular", disc: ""},
    {n: 45, s: "Know - Knew", name: "know - knew /noʊ/ - /nuː/", w: "", c: "transition-metal", catName: "VERB", config: "Biết, hiểu biết", state: "Irregular", disc: ""},
    {n: 46, s: "Lay - Laid", name: "lay - laid /leɪ/ - /leɪd/", w: "", c: "transition-metal", catName: "VERB", config: "Đặt, để, đẻ trứng", state: "Irregular", disc: ""},
    {n: 47, s: "Lead - Led", name: "lead - led /liːd/ - /led/", w: "", c: "transition-metal", catName: "VERB", config: "Dẫn dắt, lãnh đạo", state: "Irregular", disc: ""},
    {n: 48, s: "Lean - Leant", name: "lean - leant /liːn/ - /lent/", w: "", c: "transition-metal", catName: "VERB", config: "Dựa vào, nghiêng", state: "Irregular", disc: ""},
    {n: 49, s: "Learn - Learnt", name: "learn - learnt /lɜːrn/ - /lɜːrnt/", w: "", c: "post-transition", catName: "VERB", config: "Học, học tập", state: "Irregular", disc: ""},
    {n: 50, s: "Leave - Left", name: "leave - left /liːv/ - /left/", w: "", c: "post-transition", catName: "VERB", config: "Rời đi, để lại", state: "Irregular", disc: ""},
    {n: 51, s: "Lend - Lent", name: "lend - lent /lend/ - /lent/", w: "", c: "metalloid", catName: "VERB", config: "Cho vay, cho mượn", state: "Irregular", disc: ""},
    {n: 52, s: "Let - Let", name: "let - let /let/ - /let/", w: "", c: "metalloid", catName: "VERB", config: "Cho phép, để cho", state: "Irregular", disc: ""},
    {n: 53, s: "Lie - Lay", name: "lie - lay /laɪ/ - /leɪ/", w: "", c: "reactive-nonmetal", catName: "VERB", config: "Nằm", state: "Irregular", disc: ""},
    {n: 54, s: "Light - Lit", name: "light - lit /laɪt/ - /lɪt/", w: "", c: "noble-gas", catName: "VERB", config: "Thắp sáng, đốt đèn", state: "Irregular", disc: ""},
    {n: 55, s: "Lose - Lost", name: "lose - lost /luːz/ - /lɔːst/", w: "", c: "alkali-metal", catName: "VERB", config: "Mất, đánh mất, thua", state: "Irregular", disc: ""},
    {n: 56, s: "Make - Made", name: "make - made /meɪk/ - /meɪd/", w: "", c: "alkaline-earth", catName: "VERB", config: "Chế tạo, làm ra", state: "Irregular", disc: ""},
    {n: 57, s: "Mean - Meant", name: "mean - meant /miːn/ - /ment/", w: "", c: "lanthanide", catName: "VERB", config: "Có nghĩa là", state: "Irregular", disc: ""},
    {n: 58, s: "Meet - Met", name: "meet - met /miːt/ - /met/", w: "", c: "lanthanide", catName: "VERB", config: "Gặp gỡ, đón gặp", state: "Irregular", disc: ""},
    {n: 59, s: "Pay - Paid", name: "pay - paid /peɪ/ - /peɪd/", w: "", c: "lanthanide", catName: "VERB", config: "Trả tiền", state: "Irregular", disc: ""},
    {n: 60, s: "Put - Put", name: "put - put /pʊt/ - /pʊt/", w: "", c: "lanthanide", catName: "VERB", config: "Đặt, để", state: "Irregular", disc: ""},
    {n: 61, s: "Read - Read", name: "read - read /riːd/ - /red/", w: "", c: "lanthanide", catName: "VERB", config: "Đọc (quá khứ phát âm giống red)", state: "Irregular", disc: ""},
    {n: 62, s: "Ride - Rode", name: "ride - rode /raɪd/ - /roʊd/", w: "", c: "lanthanide", catName: "VERB", config: "Đi xe, cưỡi ngựa", state: "Irregular", disc: ""},
    {n: 63, s: "Ring - Rang", name: "ring - rang /rɪŋ/ - /ræŋ/", w: "", c: "lanthanide", catName: "VERB", config: "Reo chuông, gọi điện", state: "Irregular", disc: ""},
    {n: 64, s: "Rise - Rose", name: "rise - rose /raɪz/ - /roʊz/", w: "", c: "lanthanide", catName: "VERB", config: "Mọc lên, gia tăng", state: "Irregular", disc: ""},
    {n: 65, s: "Run - Ran", name: "run - ran /rʌn/ - /ræn/", w: "", c: "lanthanide", catName: "VERB", config: "Chạy", state: "Irregular", disc: ""},
    {n: 66, s: "Say - Said", name: "say - said /seɪ/ - /sed/", w: "", c: "lanthanide", catName: "VERB", config: "Nói", state: "Irregular", disc: ""},
    {n: 67, s: "See - Saw", name: "see - saw /siː/ - /sɔː/", w: "", c: "lanthanide", catName: "VERB", config: "Nhìn thấy", state: "Irregular", disc: ""},
    {n: 68, s: "Seek - Sought", name: "seek - sought /siːk/ - /sɔːt/", w: "", c: "lanthanide", catName: "VERB", config: "Tìm kiếm", state: "Irregular", disc: ""},
    {n: 69, s: "Sell - Sold", name: "sell - sold /sel/ - /soʊld/", w: "", c: "lanthanide", catName: "VERB", config: "Bán hàng", state: "Irregular", disc: ""},
    {n: 70, s: "Send - Sent", name: "send - sent /send/ - /sent/", w: "", c: "lanthanide", catName: "VERB", config: "Gửi đi", state: "Irregular", disc: ""},
    {n: 71, s: "Set - Set", name: "set - set /set/ - /set/", w: "", c: "transition-metal", catName: "VERB", config: "Cài đặt, thiết lập", state: "Irregular", disc: ""},
    {n: 72, s: "Shake - Shook", name: "shake - shook /ʃeɪk/ - /ʃʊk/", w: "", c: "transition-metal", catName: "VERB", config: "Bắt tay, rung lắc", state: "Irregular", disc: ""},
    {n: 73, s: "Shine - Shone", name: "shine - shone /ʃaɪn/ - /ʃɒn/", w: "", c: "transition-metal", catName: "VERB", config: "Chiếu sáng", state: "Irregular", disc: ""},
    {n: 74, s: "Shoot - Shot", name: "shoot - shot /ʃuːt/ - /ʃɒt/", w: "", c: "transition-metal", catName: "VERB", config: "Bắn súng", state: "Irregular", disc: ""},
    {n: 75, s: "Show - Showed", name: "show - showed /ʃoʊ/ - /ʃoʊd/", w: "", c: "transition-metal", catName: "VERB", config: "Chỉ ra, cho xem, trình diễn", state: "Irregular", disc: ""},
    {n: 76, s: "Shut - Shut", name: "shut - shut /ʃʌt/ - /ʃʌt/", w: "", c: "transition-metal", catName: "VERB", config: "Đóng lại", state: "Irregular", disc: ""},
    {n: 77, s: "Sing - Sang", name: "sing - sang /sɪŋ/ - /sæŋ/", w: "", c: "transition-metal", catName: "VERB", config: "Hát, ca hát", state: "Irregular", disc: ""},
    {n: 78, s: "Sink - Sank", name: "sink - sank /sɪŋk/ - /sæŋk/", w: "", c: "transition-metal", catName: "VERB", config: "Chìm, đắm tàu", state: "Irregular", disc: ""},
    {n: 79, s: "Sit - Sat", name: "sit - sat /sɪt/ - /sæt/", w: "", c: "transition-metal", catName: "VERB", config: "Ngồi", state: "Irregular", disc: ""},
    {n: 80, s: "Sleep - Slept", name: "sleep - slept /sliːp/ - /slept/", w: "", c: "transition-metal", catName: "VERB", config: "Ngủ", state: "Irregular", disc: ""},
    {n: 81, s: "Smell - Smelt", name: "smell - smelt /smel/ - /smelt/", w: "", c: "post-transition", catName: "VERB", config: "Ngửi thấy, có mùi", state: "Irregular", disc: ""},
    {n: 82, s: "Speak - Spoke", name: "speak - spoke /spiːk/ - /spoʊk/", w: "", c: "post-transition", catName: "VERB", config: "Nói (ngôn ngữ)", state: "Irregular", disc: ""},
    {n: 83, s: "Spell - Spelt", name: "spell - spelt /spel/ - /spelt/", w: "", c: "post-transition", catName: "VERB", config: "Đánh vần", state: "Irregular", disc: ""},
    {n: 84, s: "Spend - Spent", name: "spend - spent /spend/ - /spent/", w: "", c: "metalloid", catName: "VERB", config: "Tiêu tiền, dành thời gian", state: "Irregular", disc: ""},
    {n: 85, s: "Spill - Spilt", name: "spill - spilt /spɪl/ - /spɪlt/", w: "", c: "metalloid", catName: "VERB", config: "Làm đổ, tràn ra", state: "Irregular", disc: ""},
    {n: 86, s: "Split - Split", name: "split - split /splɪt/ - /splɪt/", w: "", c: "noble-gas", catName: "VERB", config: "Chia tách, chẻ đôi", state: "Irregular", disc: ""},
    {n: 87, s: "Spoil - Spoilt", name: "spoil - spoilt /spɔɪl/ - /spɔɪlt/", w: "", c: "alkali-metal", catName: "VERB", config: "Làm hư, chiều hư", state: "Irregular", disc: ""},
    {n: 88, s: "Stand - Stood", name: "stand - stood /stænd/ - /stʊd/", w: "", c: "alkaline-earth", catName: "VERB", config: "Đứng", state: "Irregular", disc: ""},
    {n: 89, s: "Steal - Stole", name: "steal - stole /stiːl/ - /stoʊl/", w: "", c: "actinide", catName: "VERB", config: "Ăn trộm, ăn cắp", state: "Irregular", disc: ""},
    {n: 90, s: "Stick - Stuck", name: "stick - stuck /stɪk/ - /stʌk/", w: "", c: "actinide", catName: "VERB", config: "Dán, dính, kẹt lại", state: "Irregular", disc: ""},
    {n: 91, s: "Swim - Swam", name: "swim - swam /swɪm/ - /swæm/", w: "", c: "actinide", catName: "VERB", config: "Bơi lội", state: "Irregular", disc: ""},
    {n: 92, s: "Take - Took", name: "take - took /teɪk/ - /tʊk/", w: "", c: "actinide", catName: "VERB", config: "Cầm, lấy, dẫn đi", state: "Irregular", disc: ""},
    {n: 93, s: "Teach - Taught", name: "teach - taught /tiːtʃ/ - /tɔːt/", w: "", c: "actinide", catName: "VERB", config: "Dạy học", state: "Irregular", disc: ""},
    {n: 94, s: "Tear - Tore", name: "tear - tore /ter/ - /tɔːr/", w: "", c: "actinide", catName: "VERB", config: "Xé rách", state: "Irregular", disc: ""},
    {n: 95, s: "Tell - Told", name: "tell - told /tel/ - /toʊld/", w: "", c: "actinide", catName: "VERB", config: "Kể, bảo, nói với ai", state: "Irregular", disc: ""},
    {n: 96, s: "Think - Thought", name: "think - thought /θɪŋk/ - /θɔːt/", w: "", c: "actinide", catName: "VERB", config: "Suy nghĩ", state: "Irregular", disc: ""},
    {n: 97, s: "Throw - Threw", name: "throw - threw /θroʊ/ - /θruː/", w: "", c: "actinide", catName: "VERB", config: "Ném, quăng", state: "Irregular", disc: ""},
    {n: 98, s: "Understand - Understood", name: "understand - understood /ˌʌndərˈstænd/ - /ˌʌndərˈstʊd/", w: "", c: "actinide", catName: "VERB", config: "Hiểu, thấu hiểu", state: "Irregular", disc: ""},
    {n: 99, s: "Wear - Wore", name: "wear - wore /wer/ - /wɔːr/", w: "", c: "actinide", catName: "VERB", config: "Mặc áo, đeo kính", state: "Irregular", disc: ""},
    {n: 100, s: "Write - Wrote", name: "write - wrote /raɪt/ - /roʊt/", w: "", c: "actinide", catName: "VERB", config: "Viết", state: "Irregular", disc: ""}
];

let currentIndex = 0;
const total = elements.length;
let autoPlayTimer = null;
let currentSpeed = 2000; 

// DOM Element Registry 
const cardContainer = document.getElementById('card-container');
const card = document.getElementById('card');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const playHub = document.getElementById('play-hub');
const mainPlayBtn = document.getElementById('main-play-btn');
const speedButtons = document.querySelectorAll('.speed-options button');
const searchInput = document.getElementById('search-input');

const fNumber = document.getElementById('f-number');
const fSymbol = document.getElementById('f-symbol');
const fName = document.getElementById('f-name');
const fWeight = document.getElementById('f-weight');

const bCategory = document.getElementById('b-category');
const bConfig = document.getElementById('b-config');
const bState = document.getElementById('b-state');
const bDiscoverer = document.getElementById('b-discoverer');
const progressText = document.getElementById('progress-text');

// Text to Speech Engine Controller 
function speakElement(item) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); 
        
        // Formats string to pronounce both words with a natural delay/pause
        const textToRead = item.s
            .replace(/\//g, ' or ')  // Converts "Was/Were" -> "Was or Were"
            .replace(' - ', ', ');   // Replaces hyphen with a pause between V1 and V2
            
        const utterance = new SpeechSynthesisUtterance(textToRead);
        utterance.lang = 'en-US'; 
        utterance.rate = 0.9; 
        window.speechSynthesis.speak(utterance);
    }
}

// Active Interface Component Builder
function updateCard(index, triggerVoice = false) {
    const item = elements[index];
    
    // Dynamic Translation Locale Catch
    const currentLang = localStorage.getItem("pageLang") || "en";
    if(currentLang === "vi") {
         progressText.innerText = `Từ ${item.n} trên ${total}`;
    } else {
         progressText.innerText = `Word ${item.n} of ${total}`;
    }

    // Front View updates
    fNumber.innerText = item.n;
    fSymbol.innerText = item.s;
    fName.innerText = item.name;
    fWeight.innerText = item.w;

    // Back View updates
    bCategory.innerText = item.catName;
    bConfig.innerText = item.config;
    bState.innerText = item.state;
    bDiscoverer.innerText = item.disc;

    // Execute speech synthesis audio
    if (triggerVoice) {
        speakElement(item);
    }
}

// Tính năng Tìm kiếm Flashcard (Thời gian thực)
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (!query) return;

    // Tìm kiếm trong mảng dựa vào V1, V2, Phiên âm, hoặc Nghĩa tiếng Việt
    const foundIndex = elements.findIndex(item => 
        item.s.toLowerCase().includes(query) || 
        item.name.toLowerCase().includes(query) || 
        item.config.toLowerCase().includes(query)
    );

    // Nếu tìm thấy, lập tức chuyển card về mặt trước và cập nhật dữ liệu từ đó
    if (foundIndex !== -1) {
        currentIndex = foundIndex;
        card.classList.remove('flipped'); 
        updateCard(currentIndex, false); 
    }
});

// Ngăn hành động lật thẻ khi người dùng đang click chọn/gõ ô tìm kiếm
searchInput.addEventListener('click', (e) => {
    e.stopPropagation();
});

// Flashcard 3D Perspective Flip Toggle 
cardContainer.addEventListener('click', () => {
    card.classList.toggle('flipped');
});

// Autoplay Loop Sequence Task
function startAutoPlay() {
    autoPlayTimer = setInterval(() => {
        if (card.classList.contains('flipped')) {
            card.classList.remove('flipped');
            setTimeout(() => {
                currentIndex = (currentIndex + 1) % total;
                updateCard(currentIndex, true);
            }, 250);
        } else {
            currentIndex = (currentIndex + 1) % total;
            updateCard(currentIndex, true);
        }
    }, currentSpeed);
}

// Play Hub Button Action Handling
mainPlayBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
        playHub.classList.remove('expanded');
        mainPlayBtn.innerText = "Play";
        speedButtons.forEach(btn => btn.classList.remove('active-speed'));
    } else {
        playHub.classList.add('expanded');
        mainPlayBtn.innerText = "Pause";
        const defaultSpeedBtn = document.querySelector('.speed-options button[data-speed="2000"]');
        if (defaultSpeedBtn) defaultSpeedBtn.classList.add('active-speed');
        currentSpeed = 2000;
        startAutoPlay();
        speakElement(elements[currentIndex]);
    }
});

// Play Hub Speed Choice Switch Hooks
speedButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        speedButtons.forEach(btn => btn.classList.remove('active-speed'));
        button.classList.add('active-speed');
        currentSpeed = parseInt(button.getAttribute('data-speed'));
        
        if (autoPlayTimer) {
            clearInterval(autoPlayTimer);
            startAutoPlay();
        }
    });
});

// Next Navigation Controller
nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (autoPlayTimer) { clearInterval(autoPlayTimer); autoPlayTimer = null; }
    playHub.classList.remove('expanded');
    mainPlayBtn.innerText = "Play";
    speedButtons.forEach(btn => btn.classList.remove('active-speed'));

    if (card.classList.contains('flipped')) {
        card.classList.remove('flipped');
        setTimeout(() => { 
            currentIndex = (currentIndex + 1) % total; 
            updateCard(currentIndex, true); 
        }, 250);
    } else {
        currentIndex = (currentIndex + 1) % total;
        updateCard(currentIndex, true);
    }
});

// Previous Navigation Controller
prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (autoPlayTimer) { clearInterval(autoPlayTimer); autoPlayTimer = null; }
    playHub.classList.remove('expanded');
    mainPlayBtn.innerText = "Play";
    speedButtons.forEach(btn => btn.classList.remove('active-speed'));

    if (card.classList.contains('flipped')) {
        card.classList.remove('flipped');
        setTimeout(() => { 
            currentIndex = (currentIndex - 1 + total) % total; 
            updateCard(currentIndex, true); 
        }, 250);
    } else {
        currentIndex = (currentIndex - 1 + total) % total;
        updateCard(currentIndex, true);
    }
});

// Global user out-of-bounds reset catch
document.addEventListener('click', (e) => {
    if (!e.target.closest('.controls') && !e.target.closest('#card-container') && !e.target.closest('.search-container')) {
        if (autoPlayTimer) {
            clearInterval(autoPlayTimer);
            autoPlayTimer = null;
            playHub.classList.remove('expanded');
            mainPlayBtn.innerText = "Play";
            speedButtons.forEach(btn => btn.classList.remove('active-speed'));
        }
    }
});

// Initial Setup Launch View Call 
updateCard(currentIndex, false);

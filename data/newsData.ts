import { NewsItem, WeatherInfo, Category } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'home', label: 'முகப்பு' },
  { id: 'latest', label: 'முக்கிய செய்திகள்' },
  { id: 'politics', label: 'அரசியல்' },
  { id: 'districts', label: 'மாவட்ட செய்திகள்' },
  { id: 'cinema', label: 'சினிமா' },
  { id: 'spiritual', label: 'ஆன்மீகம்' },
  { id: 'sports', label: 'விளையாட்டு' },
  { id: 'business', label: 'வணிகம்' },
];

export const BREAKING_NEWS: string[] = [
  "சென்னை மெட்ரோ 2-ம் கட்ட பணிகள்: 2025-ல் முதல் வழித்தடம் திறப்பு - முதல்வர் தகவல்",
  "தங்கம் விலை சவரனுக்கு ரூ.320 குறைந்தது - இன்றைய நிலவரம்",
  "தமிழகத்தில் அடுத்த 3 நாட்களுக்கு மிதமான மழைக்கு வாய்ப்பு - வானிலை மையம்",
  "விஜய்யின் தமிழக வெற்றிக் கழகம்: முதல் மாநாடு திருச்சியில்?",
  "இஸ்ரோவின் ககன்யான் திட்டம்: விண்வெளி வீரர்களின் பெயர்கள் அறிவிப்பு"
];

export const WEATHER_DATA: WeatherInfo[] = [
  { city: 'சென்னை', temp: '31°C', condition: 'Sunny' },
  { city: 'மதுரை', temp: '34°C', condition: 'Sunny' },
  { city: 'கோவை', temp: '29°C', condition: 'Cloudy' },
  { city: 'திருச்சி', temp: '33°C', condition: 'Sunny' },
];

export const NEWS_DATA: { [key: string]: NewsItem[] } = {
  hero: [
    {
      id: 'h1',
      headline: 'கிளாம்பாக்கம் பேருந்து நிலையம்: பயணிகளுக்கு புதிய வசதிகள் - முதல்வர் ஆய்வு',
      summary: 'சென்னை கிளாம்பாக்கத்தில் அமைந்துள்ள கலைஞர் நூற்றாண்டு பேருந்து முனையத்தில் பயணிகளுக்கு தேவையான கூடுதல் வசதிகள் மற்றும் இணைப்பு பேருந்து சேவைகளை முதல்வர் மு.க.ஸ்டாலின் இன்று ஆய்வு செய்தார். பயணிகளின் குறைகளை கேட்டறிந்தார்.',
      image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=1000&auto=format&fit=crop', // Chennai/Bus stand generic
      source: 'செய்திப் பிரிவு: Amazetimes',
      timeAgo: '1 மணி நேரம் முன்பு',
      category: 'Tamilnadu'
    }
  ],
  latest: [
    {
      id: 'l1',
      headline: 'சென்னை மெரினாவில் விமான சாகச நிகழ்ச்சி: போக்குவரத்து மாற்றம் அறிவிப்பு',
      summary: 'இந்திய விமானப்படையின் 92-வது ஆண்டு தினத்தை முன்னிட்டு சென்னை மெரினா கடற்கரையில் பிரம்மாண்ட விமான சாகச நிகழ்ச்சி நடைபெறவுள்ளது. இதையொட்டி போக்குவரத்தில் முக்கிய மாற்றங்கள் செய்யப்பட்டுள்ளன.',
      image: 'https://images.unsplash.com/photo-1621831526432-84381831876e?q=80&w=800&auto=format&fit=crop', // Marina Beach
      source: 'Source: Dinamalar',
      timeAgo: '30 நிமிடம் முன்பு',
      category: 'Chennai'
    },
    {
      id: 'l2',
      headline: 'தமிழக பட்ஜெட் 2024-25: மகளிருக்கு கூடுதல் சலுகைகள்?',
      summary: 'விரைவில் தாக்கல் செய்யப்படவுள்ள தமிழக பட்ஜெட்டில் மகளிருக்கான உரிமைத்தொகை திட்டம் விரிவுபடுத்தப்படலாம் என்றும், கல்வித் துறைக்கு அதிக நிதி ஒதுக்கீடு செய்யப்படலாம் என்றும் எதிர்பார்க்கப்படுகிறது.',
      image: 'https://images.unsplash.com/photo-1596541530321-7d12d09df881?q=80&w=800&auto=format&fit=crop', // Tamilnadu Assembly generic/Symbol
      source: 'Source: Dinamani',
      timeAgo: '1 மணி நேரம் முன்பு',
      category: 'Politics'
    },
    {
      id: 'l3',
      headline: 'மேட்டூர் அணை நீர்மட்டம் சரிவு: டெல்டா விவசாயிகள் கவலை',
      summary: 'கர்நாடக அணைகளில் இருந்து தண்ணீர் திறப்பு குறைந்ததால் மேட்டூர் அணையின் நீர்மட்டம் வேகமாக சரிந்து வருகிறது. இதனால் குறுவை சாகுபடி பாதிக்கும் அபாயம் ஏற்பட்டுள்ளது.',
      image: 'https://images.unsplash.com/photo-1565610669299-6e32d3999901?q=80&w=800&auto=format&fit=crop', // Dam/Water
      source: 'Source: Maalai Malar',
      timeAgo: '2 மணி நேரம் முன்பு',
      category: 'Agriculture'
    },
    {
      id: 'l4',
      headline: 'பள்ளி மாணவர்களுக்கு காலை உணவு திட்டம்: விரிவுபடுத்த அரசு முடிவு',
      summary: 'அரசுப் பள்ளிகளில் செயல்படுத்தப்பட்டு வரும் முதலமைச்சரின் காலை உணவுத் திட்டம், அரசு உதவி பெறும் பள்ளிகளுக்கும் விரிவுபடுத்தப்படும் என பள்ளிக் கல்வித்துறை அமைச்சர் அன்பில் மகேஷ் தகவல்.',
      image: 'https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?q=80&w=800&auto=format&fit=crop', // School/Kids
      source: 'Source: The Hindu Tamil',
      timeAgo: '3 மணி நேரம் முன்பு',
      category: 'Education'
    }
  ],
  politics: [
    {
      id: 'p1',
      headline: '"பாஜகவுடன் கூட்டணி இல்லை" - எடப்பாடி பழனிசாமி திட்டவட்டம்',
      summary: 'சேலத்தில் நடைபெற்ற அதிமுக பொதுக்கூட்டத்தில் பேசிய எடப்பாடி பழனிசாமி, வரும் நாடாளுமன்றத் தேர்தலில் பாஜகவுடன் எந்த விதமான கூட்டணியும் இல்லை என்று மீண்டும் உறுதிபடத் தெரிவித்தார்.',
      image: 'https://images.unsplash.com/photo-1455587734955-081b22074882?q=80&w=800&auto=format&fit=crop', // Political Crowd/Speech
      source: 'Source: Polimer News',
      timeAgo: '45 நிமிடம் முன்பு',
      category: 'ADMK'
    },
    {
      id: 'p2',
      headline: 'விஜய்யின் அரசியல் பிரவேசம்: டெல்லியில் எதிரொலிக்கும் அதிர்வுகள்',
      summary: 'நடிகர் விஜய் அரசியல் கட்சி தொடங்கியுள்ள நிலையில், தேசிய கட்சிகள் தமிழக அரசியல் களத்தை உன்னிப்பாக கவனித்து வருகின்றன. 2026 சட்டமன்றத் தேர்தலில் இது பெரும் தாக்கத்தை ஏற்படுத்தும் என கணிப்பு.',
      image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&auto=format&fit=crop', // Cinema/Politics mix
      source: 'Source: Thanthi TV',
      timeAgo: '2 மணி நேரம் முன்பு',
      category: 'TVK'
    },
    {
      id: 'p3',
      headline: 'அண்ணாமலை நடைபயணம் நிறைவு: பிரதமர் மோடி பங்கேற்பு',
      summary: 'தமிழக பாஜக தலைவர் அண்ணாமலையின் "என் மண் என் மக்கள்" நடைபயண நிறைவு விழாவில் பிரதமர் நரேந்திர மோடி பங்கேற்று சிறப்புரையாற்றுகிறார்.',
      image: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?q=80&w=800&auto=format&fit=crop', // BJP/Modi generic
      source: 'Source: Dinamalar',
      timeAgo: '3 மணி நேரம் முன்பு',
      category: 'BJP'
    }
  ],
  districts: [
    {
      id: 'd1',
      headline: 'மதுரை மீனாட்சி அம்மன் கோவில்: சித்திரை திருவிழா ஏற்பாடுகள் தீவிரம்',
      summary: 'உலகப் புகழ்பெற்ற மதுரை மீனாட்சி அம்மன் கோவில் சித்திரை திருவிழா கொடியேற்றத்துடன் தொடங்கவுள்ளது. இதற்கான பந்தல்கால் நடும் விழா இன்று நடைபெற்றது.',
      image: 'https://images.unsplash.com/photo-1582510003544-bea4e1e9d571?q=80&w=800&auto=format&fit=crop', // Madurai Temple
      source: 'Source: Dinakaran',
      timeAgo: '1 மணி நேரம் முன்பு',
      category: 'Madurai'
    },
    {
      id: 'd2',
      headline: 'கோவை: சிறுவாணி அணை நீர்மட்டம் உயர்வு - குடிநீர் தட்டுப்பாடு நீங்கும்',
      summary: 'மேற்கு தொடர்ச்சி மலைப்பகுதிகளில் பெய்து வரும் தொடர் மழை காரணமாக கோவையின் முக்கிய குடிநீர் ஆதாரமான சிறுவாணி அணையின் நீர்மட்டம் உயர்ந்துள்ளது.',
      image: 'https://images.unsplash.com/photo-1627918392570-07ae431cb7ce?q=80&w=800&auto=format&fit=crop', // Coimbatore Nature
      source: 'Source: Covai Post',
      timeAgo: '2 மணி நேரம் முன்பு',
      category: 'Coimbatore'
    },
    {
      id: 'd3',
      headline: 'திருநெல்வேலி: தாமிரபரணி ஆற்றில் வெள்ளப்பெருக்கு எச்சரிக்கை',
      summary: 'பாபநாசம் அணையில் இருந்து உபரி நீர் திறக்கப்பட்டுள்ளதால், தாமிரபரணி கரையோர மக்களுக்கு மாவட்ட நிர்வாகம் வெள்ள அபாய எச்சரிக்கை விடுத்துள்ளது.',
      image: 'https://images.unsplash.com/photo-1534354311099-23157e87eb2c?q=80&w=800&auto=format&fit=crop', // River generic
      source: 'Source: Puthiya Thalaimurai',
      timeAgo: '3 மணி நேரம் முன்பு',
      category: 'Tirunelveli'
    }
  ],
  spiritual: [
    {
      id: 'sp1',
      headline: 'இன்றைய ராசிபலன்: மேஷம் முதல் மீனம் வரை (08-03-2024)',
      summary: 'இன்று உங்கள் ராசிக்கு சந்திராஷ்டமம் உள்ளதா? தொழில், வியாபாரம் எப்படி இருக்கும்? முழுமையான ஜோதிட கணிப்புகள்.',
      image: 'https://images.unsplash.com/photo-1507692049790-de58293a469d?q=80&w=800&auto=format&fit=crop', // Spiritual/Astrology
      source: 'Source: Astrologer',
      timeAgo: 'காலை 6:00',
      category: 'Astrology'
    },
    {
      id: 'sp2',
      headline: 'பழனி முருகன் கோவில்: பங்குனி உத்திரம் விழா கோலாகலம்',
      summary: 'அறுபடை வீடுகளில் 3-ம் படை வீடான பழனி தண்டாயுதபாணி சுவாமி கோவிலில் பங்குனி உத்திரத் திருவிழா லட்சக்கணக்கான பக்தர்கள் முன்னிலையில் தேரோட்டத்துடன் நடைபெற்றது.',
      image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?q=80&w=800&auto=format&fit=crop', // Temple generic
      source: 'Source: Dinamalar',
      timeAgo: '4 மணி நேரம் முன்பு',
      category: 'Temple'
    }
  ],
  business: [
    {
      id: 'b1',
      headline: 'தங்கம் விலை மீண்டும் சரிவு: சவரன் ரூ.45,000-க்கு கீழ் வந்தது',
      summary: 'சர்வதேச சந்தையில் தங்கம் விலை குறைந்ததையடுத்து, சென்னையிலும் ஆபரணத் தங்கத்தின் விலை சவரனுக்கு ரூ.320 குறைந்து விற்பனையாகிறது.',
      image: 'https://images.unsplash.com/photo-1610375461490-6d6153902705?q=80&w=800&auto=format&fit=crop', // Gold jewellery
      source: 'Source: Business Standard Tamil',
      timeAgo: 'காலை 10:00',
      category: 'Gold Rate'
    },
    {
      id: 'b2',
      headline: 'சென்செக்ஸ் 74,000 புள்ளிகளை கடந்து சாதனை',
      summary: 'மும்பை பங்குச்சந்தை குறியீட்டு எண் சென்செக்ஸ் இன்று வரலாற்றிலேயே முதல்முறையாக 74,000 புள்ளிகளை கடந்து வர்த்தகமாகிறது.',
      image: 'https://images.unsplash.com/photo-1611974765270-ca1258634369?q=80&w=800&auto=format&fit=crop', // Stock Market
      source: 'Source: LiveMint',
      timeAgo: '11:30 AM',
      category: 'Market'
    }
  ],
  sports: [
    {
      id: 's1',
      headline: 'ஐபிஎல் 2024: சேப்பாக்கத்தில் சிஎஸ்கே பயிற்சி - ரசிகர்கள் உற்சாகம்',
      summary: 'சென்னை சூப்பர் கிங்ஸ் அணி வீரர்கள் சேப்பாக்கம் மைதானத்தில் பயிற்சியைத் தொடங்கியுள்ளனர். தோனியை காண ரசிகர்கள் கூட்டம் அலைமோதுகிறது.',
      image: 'https://images.unsplash.com/photo-1631194758628-71ec7c35137e?q=80&w=800&auto=format&fit=crop', // Cricket Stadium
      source: 'Source: Cricbuzz',
      timeAgo: '1 மணி நேரம் முன்பு',
      category: 'Cricket'
    },
    {
      id: 's2',
      headline: 'அஸ்வின் 100-வது டெஸ்ட்: கௌரவிக்க முடிவு செய்த பிசிசிஐ',
      summary: 'தரம்சாலா டெஸ்ட் போட்டியில் 100-வது டெஸ்ட் போட்டியில் விளையாடும் தமிழக வீரர் ரவிச்சந்திரன் அஸ்வினுக்கு சிறப்பு பாராட்டு விழா நடைபெறவுள்ளது.',
      image: 'https://images.unsplash.com/photo-1531415074984-618025b5a640?q=80&w=800&auto=format&fit=crop', // Cricket Ball/Generic
      source: 'Source: SportsStar',
      timeAgo: '2 மணி நேரம் முன்பு',
      category: 'Cricket'
    }
  ],
  cinema: [
    {
      id: 'c1',
      headline: 'வெங்கட் பிரபுவின் \'GOAT\': விஜய்யின் புதிய லுக் வைரல்',
      summary: 'விஜய் நடிக்கும் \'தி கிரேட்டஸ்ட் ஆஃப் ஆல் டைம்\' (GOAT) படத்தின் படப்பிடிப்பு கேரளாவில் நடைபெற்று வருகிறது. அங்கு எடுக்கப்பட்ட வீடியோக்கள் இணையத்தில் வைரல்.',
      image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=800&auto=format&fit=crop', // Cinema Camera
      source: 'Source: Behindwoods',
      timeAgo: '30 நிமிடம் முன்பு',
      category: 'Kollywood'
    },
    {
      id: 'c2',
      headline: 'ரஜினி - லோகேஷ் இணையும் \'தலைவர் 171\': டைட்டில் டீசர் ரிலீஸ் தேதி!',
      summary: 'சூப்பர் ஸ்டார் ரஜினிகாந்த் நடிக்கும் 171-வது படத்தின் டைட்டில் டீசர் வரும் ஏப்ரல் மாதம் வெளியாகும் என லோகேஷ் கனகராஜ் அறிவித்துள்ளார்.',
      image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop', // Movie theater
      source: 'Source: Indiaglitz',
      timeAgo: '2 மணி நேரம் முன்பு',
      category: 'Cinema'
    }
  ],
  trending: [
    { id: 't1', headline: 'இன்று பள்ளி, கல்லூரிகளுக்கு விடுமுறையா? ஆட்சியர் விளக்கம்', summary: '', image: '', source: '', timeAgo: '' },
    { id: 't2', headline: 'டாஸ்மாக் நேரம் மாற்றம்: உயர்நீதிமன்றம் முக்கிய கேள்வி', summary: '', image: '', source: '', timeAgo: '' },
    { id: 't3', headline: 'சிஎஸ்கே டிக்கெட் விற்பனை: ஆன்லைனில் முடங்கிய சர்வர்', summary: '', image: '', source: '', timeAgo: '' },
    { id: 't4', headline: 'விஜய் கட்சியின் கொடி அறிமுகம் எப்போது?', summary: '', image: '', source: '', timeAgo: '' },
    { id: 't5', headline: 'பழைய ஓய்வூதிய திட்டம்: அரசு ஊழியர்கள் போராட்டம் அறிவிப்பு', summary: '', image: '', source: '', timeAgo: '' }
  ]
};
# UP CM कमल योजना गाइड

CM कमल योजना के बारे में जानकारी देने वाली React और Vite वेबसाइट। यह एक स्वतंत्र जानकारी गाइड है, सरकारी पोर्टल नहीं। फिलहाल इसमें backend, आवेदन सुविधा या MongoDB database शामिल नहीं है।

## जरूरी चीजें

- Node.js 20.19+ या 22.12+
- npm

## Windows पर चलाएं

PowerShell में प्रोजेक्ट फ़ोल्डर खोलें:

```powershell
cd C:\Users\ASUS\Desktop\sandeep\development-sandeep\kamal-yojana-guide
```

Dependencies install करें:

```powershell
npm install
```

Development server शुरू करें:

```powershell
npm run dev
```

टर्मिनल में दिखाए गए local URL को browser में खोलें। आम तौर पर यह `http://localhost:5173/` होता है। Server बंद करने के लिए `Ctrl+C` दबाएं।

## Production build

Production files बनाने के लिए:

```powershell
npm run build
```

Build को local preview में देखने के लिए:

```powershell
npm run preview
```

## Render पर deploy करें

यह frontend-only वेबसाइट है, इसलिए Render में **Static Site** के रूप में deploy करें—**Web Service** के रूप में नहीं। Vite का `npm run dev` development server है; वह production web server नहीं है और Render के लिए `localhost` पर port खोलता है, जिससे “No open ports detected” त्रुटि आती है।

Render Dashboard में **New > Static Site** चुनें और Git repository connect करें। अगर प्रोजेक्ट repository के root में नहीं है, तो **Root Directory** में इसका path दें। Build settings:

- **Build Command:** `npm ci && npm run build`
- **Publish Directory:** `dist`

इस repository में `render.yaml` भी है। यदि यह फ़ोल्डर repository root है, तो Render में **New > Blueprint** चुनकर इसे use किया जा सकता है। पहले से बने Web Service की जगह Static Site deploy करें; Static Site को खुले port या Start Command की जरूरत नहीं होती।

## प्रोजेक्ट फ़ोल्डर

- `src\App.jsx` — वेबसाइट के React components और सामग्री
- `src\styles.css` — responsive styling
- `src\main.jsx` — React entry point
- `index.html` — HTML shell और page metadata
- `vite.config.js` — Vite configuration
- `render.yaml` — Render Static Site deployment settings
- `package.json` — scripts और dependencies

## जानकारी और फोटो

योजना की पात्रता, लाभ और आवेदन प्रक्रिया को आधिकारिक अधिसूचना आने तक रिपोर्टेड जानकारी के रूप में दिखाया गया है। आवेदन फॉर्म या दस्तावेज़ इस साइट पर जमा नहीं होते। मुख्यमंत्री की तस्वीर का स्रोत और संदर्भ वेबसाइट पर दिया गया है।

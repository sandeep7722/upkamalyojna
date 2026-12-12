import { useState } from 'react';

const sources = [
  {
    name: 'उत्तर प्रदेश सरकार — सूचना एवं जनसम्पर्क विभाग',
    detail: 'आधिकारिक घोषणाओं और शासनादेशों के लिए',
    href: 'https://information.up.gov.in/',
    tag: 'आधिकारिक स्रोत',
  },
  {
    name: 'आज तक — योजना और पात्रता पर रिपोर्ट',
    detail: '11 दिसंबर 2026; रिपोर्ट में आवेदन विवरण को अभी स्पष्ट नहीं बताया गया',
    href: 'https://www.aajtak.in/uttar-pradesh/story/cm-kamal-yojana-online-apply-eligibility-age-limit-payment-date-documents-up-women-scheme-2027-cm-yogi-lclg-rpti-2719595-2026-12-11',
    tag: 'समाचार रिपोर्ट',
  },
  {
    name: 'प्रभात खबर — योजना FAQ रिपोर्ट',
    detail: '11 दिसंबर 2026; कुछ तारीखें रिपोर्ट में अनुमान/तैयारी के तौर पर दी गई हैं',
    href: 'https://www.prabhatkhabar.com/business/up-cm-kamal-scheme-rs-20000-aid-interest-free-loans-for-women-10-question-answer-faq',
    tag: 'समाचार रिपोर्ट',
  },
  {
    name: 'उत्तर प्रदेश सूचना विभाग — फोटो स्रोत',
    detail: 'जनता दर्शन, 7 दिसंबर 2026; यह फोटो कमल योजना के कार्यक्रम की नहीं है',
    href: 'https://information.up.gov.in/',
    tag: 'फोटो स्रोत',
  },
];

const faqs = [
  {
    question: 'क्या CM कमल योजना का आवेदन अभी शुरू हो गया है?',
    answer:
      'इस जानकारी को 12 दिसंबर 2026 तक तैयार करते समय कोई सत्यापित सरकारी आवेदन पोर्टल या आधिकारिक फॉर्म लिंक नहीं मिला। कुछ समाचार रिपोर्टों में 14–15 दिसंबर की संभावित शुरुआत का उल्लेख है, लेकिन इसे सरकारी अधिसूचना से पुष्टि किए बिना पक्की तारीख न मानें।',
  },
  {
    question: 'योजना का आधिकारिक नाम क्या है?',
    answer:
      'समाचार रिपोर्टों में इसका विस्तृत नाम “मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना” और संक्षिप्त नाम “CM कमल / KAMAL” बताया गया है। अंतिम नाम और नियम सरकारी आदेश से ही तय माने जाने चाहिए।',
  },
  {
    question: 'कितनी आर्थिक सहायता मिलने की बात कही गई है?',
    answer:
      'रिपोर्टों के अनुसार शुरुआती सहायता ₹10,000 की पहली किस्त और शर्तें पूरी होने पर ₹10,000 की दूसरी किस्त के रूप में प्रस्तावित है। कौशल प्रशिक्षण और आगे के ऋण की शर्तें तथा राशि अंतिम नियमों में देखना जरूरी है।',
  },
  {
    question: 'क्या बिना ब्याज का ऋण पक्का मिलेगा?',
    answer:
      'ब्याजमुक्त और गारंटीमुक्त ऋण योजना के प्रस्ताव में बताया गया है। इसकी अधिकतम राशि पर प्रकाशित रिपोर्टों में अंतर है; इसलिए ऋण की सीमा, पात्रता और बैंक प्रक्रिया को सरकारी दिशानिर्देश आने तक निश्चित न मानें।',
  },
  {
    question: 'कौन-कौन से दस्तावेज जमा करने होंगे?',
    answer:
      'अभी कोई अंतिम सरकारी दस्तावेज़-सूची सत्यापित नहीं है। पहचान, उत्तर प्रदेश निवास, मतदाता सूची और बैंक खाते से जुड़े कागज़ पास रख सकते हैं, लेकिन उन्हें केवल आधिकारिक अधिसूचना में दिए निर्देशों के अनुसार जमा करें।',
  },
  {
    question: 'क्या इस वेबसाइट से आवेदन या पात्रता की पुष्टि हो सकती है?',
    answer:
      'नहीं। यह केवल जानकारी देने वाली स्वतंत्र वेबसाइट है—सरकारी पोर्टल नहीं। यहां आवेदन, पंजीकरण, दस्तावेज़ अपलोड या पात्रता की आधिकारिक पुष्टि नहीं होती।',
  },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? 'icon icon-diagonal' : 'icon'}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M4.2 10h11.3M10.3 4.8l5.2 5.2-5.2 5.2" />
    </svg>
  );
}

function LotusMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 42 42" className="lotus-mark">
      <path d="M21 33c-7.4-3.1-9.2-8.1-5.6-15.1 3.7 2.4 5.6 6 5.6 10.8 0-4.8 1.9-8.4 5.6-10.8C30.2 24.9 28.4 29.9 21 33Z" />
      <path d="M21 28.6c-8.4-.2-12.5-3.6-12.4-10.2 5.4.4 9.5 3.2 12.4 8.4 2.9-5.2 7-8 12.4-8.4.1 6.6-4 10-12.4 10.2Z" />
      <path d="M8.2 31.7c4.1 2.1 8.4 3.1 12.8 3.1s8.7-1 12.8-3.1" />
    </svg>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-art" aria-label="उत्तर प्रदेश के मुख्यमंत्री योगी आदित्यनाथ की तस्वीर">
      <div className="art-sun" />
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="cm-photo-frame">
        <img
          className="cm-portrait"
          src="https://information.up.gov.in/admin/UploadDocument/Otherpress/071220261101161.jpg"
          alt="मुख्यमंत्री योगी आदित्यनाथ 7 दिसंबर 2026 को जनता दर्शन में लोगों की समस्याएं सुनते हुए"
          loading="eager"
        />
        <div className="cm-photo-caption">
          <strong>योगी आदित्यनाथ</strong>
          <span>जनता दर्शन · 7 दिसंबर 2026</span>
          <a href="https://information.up.gov.in/" target="_blank" rel="noreferrer">फोटो: यूपी सूचना विभाग ↗</a>
        </div>
      </div>
      <div className="art-note">
        <span className="note-icon">✳</span>
        <span><strong>UP CM की पहल</strong><small>महिला स्वावलंबन की योजना</small></span>
      </div>
      <div className="art-stamp">UP<br />CM</div>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="topline">
        <div className="container topline-inner">
          <span><span className="live-dot" /> 12 दिसंबर 2026 तक उपलब्ध जानकारी</span>
          <a href="#sources">जानकारी के स्रोत <ArrowIcon diagonal /></a>
        </div>
      </div>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="UP CM कमल योजना गाइड, होम">
            <span className="brand-mark"><LotusMark /></span>
            <span className="brand-copy"><strong>UP CM<span>.</span></strong><small>कमल योजना गाइड</small></span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'मेन्यू बंद करें' : 'मेन्यू खोलें'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span />
          </button>
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="मुख्य नेविगेशन">
            <a href="#about" onClick={closeMenu}>योजना</a>
            <a href="#benefits" onClick={closeMenu}>लाभ</a>
            <a href="#eligibility" onClick={closeMenu}>पात्रता</a>
            <a href="#apply" onClick={closeMenu}>कैसे आगे बढ़ें</a>
            <a href="#faq" onClick={closeMenu}>सवाल-जवाब</a>
            <a href="#apply" className="nav-cta" onClick={closeMenu}>आवेदन स्थिति <ArrowIcon /></a>
          </nav>
        </div>
      </header>
    </>
  );
}

function EligibilityChecker() {
  const [answers, setAnswers] = useState({
    age: false,
    resident: false,
    voter: false,
    household: false,
    tax: false,
  });
  const [checked, setChecked] = useState(false);
  const criteria = [
    { key: 'age', label: '1 जनवरी 2027 को मेरी उम्र 18 से 60 वर्ष के बीच होगी।' },
    { key: 'resident', label: 'मैं उत्तर प्रदेश की स्थायी निवासी हूं।' },
    { key: 'voter', label: 'मेरा नाम उत्तर प्रदेश की मतदाता सूची में दर्ज है।' },
    { key: 'household', label: 'मेरे परिवार से किसी अन्य महिला ने इस प्रस्तावित लाभ के लिए दावा नहीं किया है।' },
    { key: 'tax', label: 'मेरे परिवार में मैं या मेरे पति आयकरदाता नहीं हैं।' },
  ];
  const allMatch = Object.values(answers).every(Boolean);

  function updateAnswer(key) {
    setAnswers((current) => ({ ...current, [key]: !current[key] }));
    setChecked(false);
  }

  return (
    <div className="eligibility-tool">
      <div className="tool-heading">
        <div>
          <span className="eyebrow">त्वरित स्व-जांच</span>
          <h3>क्या आप बताई गई शर्तों से मेल खाती हैं?</h3>
        </div>
        <span className="tool-spark">✳</span>
      </div>
      <p className="tool-intro">नीचे दी गई बातें समाचार रिपोर्टों में बताई गई हैं—यह आधिकारिक पात्रता जांच नहीं है।</p>
      <div className="criteria-list">
        {criteria.map((criterion) => (
          <label className="criterion" key={criterion.key}>
            <input
              type="checkbox"
              checked={answers[criterion.key]}
              onChange={() => updateAnswer(criterion.key)}
            />
            <span className="custom-check" aria-hidden="true"><span>✓</span></span>
            <span>{criterion.label}</span>
          </label>
        ))}
      </div>
      <button className="button button-dark check-button" type="button" onClick={() => setChecked(true)}>
        मेरा मिलान देखें <ArrowIcon />
      </button>
      {checked && (
        <div className={allMatch ? 'check-result result-positive' : 'check-result'}>
          <strong>{allMatch ? 'रिपोर्ट की शर्तों से आपका मिलान दिखता है।' : 'कुछ बताई गई शर्तें अभी पूरी नहीं हैं।'}</strong>
          <span>यह केवल शुरुआती संकेत है—अंतिम निर्णय और नियम सरकार की अधिसूचना से ही तय होंगे।</span>
        </div>
      )}
      <p className="privacy-note"><span>⌑</span> आपके जवाब इसी डिवाइस पर रहते हैं; कहीं भेजे या सेव नहीं किए जाते।</p>
    </div>
  );
}

function App() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <Header />
      <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="hero-kicker"><span /> UP CM · महिला उद्यमिता</span>
              <h1>UP CM की<br /><em>कमल योजना।</em></h1>
              <p className="hero-lede">
                CM कमल योजना के बारे में सरल जानकारी—क्या प्रस्ताव है, किसे लाभ मिल सकता है और आवेदन से पहले किन बातों की पुष्टि जरूरी है।
              </p>
              <div className="hero-actions">
                <a className="button button-dark" href="#about">योजना को समझें <ArrowIcon /></a>
                <a className="text-link" href="#apply">आवेदन की स्थिति देखें <ArrowIcon /></a>
              </div>
              <div className="hero-assurance">
                <span className="assurance-icon">i</span>
                <span>स्वतंत्र जानकारी गाइड <b>·</b> सरकारी पोर्टल नहीं</span>
              </div>
            </div>
            <HeroArtwork />
          </div>
          <div className="hero-bottom container">
            <span>काम की जानकारी, बिना उलझन के</span>
            <a href="#about" aria-label="आगे पढ़ें"><span className="down-arrow">↓</span></a>
          </div>
        </section>

        <section className="notice-section" aria-label="महत्वपूर्ण सूचना">
          <div className="container">
            <div className="notice-card">
              <span className="notice-icon">!</span>
              <div>
                <strong>जरूरी: आवेदन की सरकारी पुष्टि अभी बाकी है</strong>
                <p>मीडिया रिपोर्टों में आवेदन शुरू होने की संभावित तारीखें आई हैं, लेकिन इस गाइड पर कोई आवेदन फॉर्म या आधिकारिक पोर्टल लिंक उपलब्ध नहीं है। पहले सरकारी सूचना से पुष्टि करें।</p>
              </div>
              <a href="https://information.up.gov.in/" target="_blank" rel="noreferrer">सरकारी अपडेट देखें <ArrowIcon diagonal /></a>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">01 / योजना को समझें</span>
              <h2>आर्थिक मदद से<br /><em>अपने कारोबार तक।</em></h2>
              <p>समाचार रिपोर्टों के मुताबिक, मुख्यमंत्री ने महिलाओं को स्वरोजगार और छोटे कारोबार से जोड़ने के लिए इस पहल की घोषणा की। अंतिम योजना-नियम सरकारी आदेश से ही तय होंगे।</p>
            </div>
            <div className="about-facts">
              <div className="fact-main">
                <span className="fact-icon">✳</span>
                <span className="fact-label">प्रस्तावित पहल</span>
                <h3>मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना</h3>
                <p>संक्षिप्त नाम: <strong>CM कमल / KAMAL</strong></p>
              </div>
              <div className="fact-stat">
                <span className="stat-number">~3<small> करोड़</small></span>
                <p>महिलाओं तक पहुंचने का लक्ष्य, जैसा मीडिया रिपोर्टों में बताया गया</p>
                <span className="stat-footnote">लक्ष्य संख्या अंतिम आदेश से सत्यापित करें</span>
              </div>
              <div className="fact-quote">
                <span className="quote-mark">“</span>
                <p>सहायता के साथ हुनर और स्वरोजगार को जोड़ने की बात कही गई है।</p>
                <span>योजना का रिपोर्टेड उद्देश्य</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section benefits-section" id="benefits">
          <div className="container">
            <div className="section-heading section-heading-row">
              <div>
                <span className="eyebrow">02 / क्या मिल सकता है</span>
                <h2>सहायता के <em>तीन पड़ाव।</em></h2>
              </div>
              <p>रकम और शर्तें समाचार रिपोर्टों पर आधारित शुरुआती जानकारी हैं—इन्हें सरकारी गारंटी न समझें।</p>
            </div>
            <div className="benefit-cards">
              <article className="benefit-card benefit-green">
                <span className="benefit-number">01</span>
                <span className="benefit-icon">₹</span>
                <span className="benefit-label">शुरुआती मदद</span>
                <h3>₹10,000</h3>
                <p>अपना काम शुरू करने के लिए पहली किस्त का प्रस्ताव बताया गया है।</p>
                <span className="benefit-status">रिपोर्टेड प्रस्ताव</span>
              </article>
              <article className="benefit-card benefit-yellow">
                <span className="benefit-number">02</span>
                <span className="benefit-icon">↗</span>
                <span className="benefit-label">हुनर के बाद</span>
                <h3>₹10,000 और</h3>
                <p>चुने हुए व्यवसाय से जुड़ा कौशल प्रशिक्षण पूरा करने के बाद दूसरी किस्त की बात।</p>
                <span className="benefit-status">शर्तें अधिसूचना में देखें</span>
              </article>
              <article className="benefit-card benefit-lilac">
                <span className="benefit-number">03</span>
                <span className="benefit-icon">↗</span>
                <span className="benefit-label">कारोबार बढ़ाने के लिए</span>
                <h3>ब्याजमुक्त ऋण?</h3>
                <p>बिना ब्याज / गारंटी ऋण का प्रस्ताव रिपोर्ट हुआ है; अधिकतम सीमा पर रिपोर्टों में अंतर है।</p>
                <span className="benefit-status">राशि की पुष्टि बाकी</span>
              </article>
            </div>
            <div className="benefit-caveat">
              <span>↳</span>
              <p><strong>ध्यान दें:</strong> ₹20,000 की कुल सहायता और ऋण की किसी अधिकतम सीमा को तभी निश्चित मानें जब आधिकारिक दिशानिर्देश प्रकाशित हों।</p>
            </div>
          </div>
        </section>

        <section className="section eligibility-section" id="eligibility">
          <div className="container eligibility-grid">
            <div className="eligibility-copy">
              <span className="eyebrow">03 / किसे मिल सकता है लाभ</span>
              <h2>पात्रता की<br /><em>बताई गई बातें।</em></h2>
              <p>नीचे की शर्तें समाचारों में मुख्यमंत्री के संबोधन के हवाले से आई हैं। सरकारी नियमों से इनकी पुष्टि करना जरूरी है।</p>
              <div className="eligibility-points">
                <div><span className="point-check">✓</span><p><strong>उम्र 18–60 वर्ष</strong><small>रिपोर्ट के मुताबिक, 1 जनवरी 2027 को</small></p></div>
                <div><span className="point-check">✓</span><p><strong>उत्तर प्रदेश की निवासी</strong><small>स्थायी निवास की शर्त रिपोर्ट की गई</small></p></div>
                <div><span className="point-check">✓</span><p><strong>मतदाता सूची में नाम</strong><small>यूपी की वोटर लिस्ट में दर्ज होना बताया गया</small></p></div>
                <div><span className="point-check">✓</span><p><strong>एक परिवार से एक महिला</strong><small>आयकरदाता परिवारों पर अपात्रता की रिपोर्ट भी है</small></p></div>
              </div>
              <p className="eligibility-disclaimer">कुछ रिपोर्टों में सरकारी कर्मचारियों और निर्वाचित जनप्रतिनिधियों से जुड़ी अतिरिक्त अपात्रता का भी उल्लेख है। अंतिम सूची आदेश में ही देखें।</p>
            </div>
            <EligibilityChecker />
          </div>
        </section>

        <section className="section apply-section" id="apply">
          <div className="container">
            <div className="apply-header">
              <span className="eyebrow">04 / आवेदन से पहले</span>
              <h2>सही समय पर, <em>सही जगह से।</em></h2>
              <p>अभी जल्दबाजी में फॉर्म न भरें। इस सुरक्षित क्रम से आगे बढ़ें:</p>
            </div>
            <div className="apply-layout">
              <div className="steps">
                <article className="step">
                  <span className="step-index">01</span>
                  <div><h3>सरकारी आदेश की पुष्टि करें</h3><p>योजना के नियम, लाभ और पात्रता के लिए UP सरकार के सूचना विभाग या आधिकारिक पोर्टल पर जारी सूचना देखें।</p></div>
                  <span className="step-state">अभी करें</span>
                </article>
                <article className="step">
                  <span className="step-index">02</span>
                  <div><h3>पोर्टल और तारीख सत्यापित करें</h3><p>केवल सरकारी वेबसाइट पर प्रकाशित लिंक से आवेदन शुरू करें। खबरों में बताई गई संभावित तारीख को अंतिम न मानें।</p></div>
                  <span className="step-state">लिंक की पुष्टि बाकी</span>
                </article>
                <article className="step">
                  <span className="step-index">03</span>
                  <div><h3>दस्तावेज़ तभी जमा करें</h3><p>आधिकारिक फॉर्म की चेकलिस्ट पढ़कर ही दस्तावेज़ दें। इस गाइड पर कोई व्यक्तिगत जानकारी अपलोड न करें।</p></div>
                  <span className="step-state">आधिकारिक सूची बाकी</span>
                </article>
                <article className="step">
                  <span className="step-index">04</span>
                  <div><h3>रसीद और आवेदन नंबर रखें</h3><p>आवेदन खुले तो जमा करने के बाद सरकारी रसीद / संदर्भ संख्या सुरक्षित रखें और उसी आधिकारिक माध्यम से स्थिति देखें।</p></div>
                  <span className="step-state">आवेदन के बाद</span>
                </article>
              </div>
              <aside className="safety-card">
                <div className="safety-emblem">!</div>
                <span className="eyebrow">धोखाधड़ी से बचें</span>
                <h3>आपकी जानकारी<br />आपकी सुरक्षा।</h3>
                <ul>
                  <li>फॉर्म भरने के नाम पर किसी को पैसे न दें।</li>
                  <li>OTP, PIN या बैंक पासवर्ड किसी से साझा न करें।</li>
                  <li>WhatsApp/सोशल पोस्ट के लिंक पर दस्तावेज़ अपलोड न करें।</li>
                </ul>
                <a href="https://information.up.gov.in/" target="_blank" rel="noreferrer">UP सरकार की साइट खोलें <ArrowIcon diagonal /></a>
              </aside>
            </div>
            <div className="document-note">
              <span className="document-icon">▤</span>
              <p><strong>दस्तावेज़ों पर:</strong> अंतिम चेकलिस्ट अभी सत्यापित नहीं है। पहचान, निवास, मतदाता सूची और बैंक खाते से जुड़े कागज़ पास रखना उपयोगी हो सकता है—इसे आधिकारिक सूची न समझें।</p>
            </div>
          </div>
        </section>

        <section className="faq-section section" id="faq">
          <div className="container faq-layout">
            <div className="faq-intro">
              <span className="eyebrow">05 / आपके सवाल</span>
              <h2>सीधे जवाब,<br /><em>बिना घुमाव।</em></h2>
              <p>किसी नियम को लेकर संदेह हो? अंतिम पुष्टि सरकारी अधिसूचना से करें।</p>
              <a className="text-link" href="#sources">हमारे स्रोत देखें <ArrowIcon /></a>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <article className={openFaq === index ? 'faq-item is-open' : 'faq-item'} key={faq.question}>
                  <button
                    className="faq-question"
                    type="button"
                    aria-expanded={openFaq === index}
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  >
                    <span><small>0{index + 1}</small>{faq.question}</span>
                    <span className="faq-toggle">{openFaq === index ? '−' : '+'}</span>
                  </button>
                  {openFaq === index && <p className="faq-answer">{faq.answer}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sources-section" id="sources">
          <div className="container">
            <div className="sources-heading">
              <div>
                <span className="eyebrow">06 / जांचे गए स्रोत</span>
                <h2>जानकारी कहां से आई?</h2>
              </div>
              <p>सरकारी नियम और मीडिया रिपोर्ट को अलग-अलग पहचानें।</p>
            </div>
            <div className="source-list">
              {sources.map((source, index) => (
                <a
                  className="source-item"
                  href={source.href}
                  key={source.name}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="source-index">0{index + 1}</span>
                  <span className="source-copy"><strong>{source.name}</strong><small>{source.detail}</small></span>
                  <span className={index === 0 ? 'source-tag official-tag' : 'source-tag'}>{source.tag}</span>
                  <ArrowIcon diagonal />
                </a>
              ))}
            </div>
            <p className="source-disclaimer">अंतिम समीक्षा: 12 दिसंबर 2026। आधिकारिक पोर्टल पर योजना-विशेष अधिसूचना/आवेदन लिंक की पुष्टि नहीं हुई। नई सरकारी सूचना आने पर विवरण बदल सकते हैं।</p>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-main">
          <a className="brand footer-brand" href="#home" aria-label="UP CM कमल योजना गाइड, होम">
            <span className="brand-mark"><LotusMark /></span>
            <span className="brand-copy"><strong>UP CM<span>.</span></strong><small>कमल योजना गाइड</small></span>
          </a>
          <p>साफ जानकारी। समझदारी भरा अगला कदम।</p>
          <a className="footer-top" href="#home">ऊपर जाएं ↑</a>
        </div>
        <div className="container footer-bottom">
          <span>यह एक स्वतंत्र सूचना गाइड है; उत्तर प्रदेश सरकार की आधिकारिक वेबसाइट नहीं।</span>
          <span>यहां कोई आवेदन या दस्तावेज़ जमा नहीं होता।</span>
        </div>
      </footer>
    </>
  );
}

export default App;

const storeName = "お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波";
const shortName = "お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波";
const address = "〒542-0075 大阪府大阪市中央区難波千日前5-8";
const phone = "06-6964-8085";
const official = "https://www.antique-dining.com/namba.html";
const reservation = "https://booking.resebook.jp/webrsv/vacant/s021137801/29935?isfixshop=true";
const maps = "https://goo.gl/maps/gVFddZSJ5iEBg2zd6";

const areas = ["難波千日前", "裏なんば", "南海なんば駅", "なんば駅", "日本橋駅", "近鉄日本橋駅", "千日前", "道具屋筋", "なんばCITY", "なんばパークス", "大阪難波", "日本橋", "道頓堀", "心斎橋", "大阪市中央区", "大阪市", "大阪"];
const jpTopics = ["お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波", "串かつ", "串揚げ", "釜めし", "お出汁", "和食", "ディナー", "夜ご飯", "予約", "アクセス", "営業時間", "水曜定休"];
const enAreas = ["Namba Sennichimae", "Ura Namba", "Nankai Namba Station", "Namba Station", "Nipponbashi Station", "Kintetsu Nipponbashi Station", "Sennichimae", "Doguyasuji", "Namba CITY", "Namba Parks", "Osaka Namba", "Nipponbashi", "Dotonbori", "Shinsaibashi", "Chuo Ward Osaka", "Osaka City", "Osaka Japan"];
const enTopics = ["Ginan Namba", "kushikatsu restaurant", "kushiage restaurant", "kamameshi restaurant", "dashi kushikatsu", "Japanese restaurant", "dinner restaurant", "Japanese dinner", "restaurant reservation", "restaurant access", "business hours", "Wednesday closed"];
const jpKeywords = areas.flatMap((area) => jpTopics.map((topic) => `${area} ${topic}`)).slice(0, 200);
const enKeywords = enAreas.flatMap((area) => enTopics.map((topic) => `${topic} near ${area}`)).slice(0, 200);

const menu = [
  ["串揚げ10本セット", "2,800円"],
  ["天使の海老", "1本 380円"],
  ["黒毛和牛", "1本 380円"],
  ["豚ヒレ肉・半熟うずら玉子・アスパラ肉巻きなど", "各1本 280円〜"],
  ["串揚げおまかせストップコース", "1本 280円"],
  ["ぎん庵・串揚げ釜めしコース", "1名 4,500円"],
  ["厳選食材・串揚げ釜めしコース", "1名 6,500円"],
  ["鯛・鶏・たこなどの釜めし", "2人前 1,500円〜"],
];

const faqs = [
  ["ぎん庵 難波はどこにありますか？", `${address}にあります。南海電鉄「なんば駅」から徒歩4分、大阪メトロ千日前線・近鉄線「日本橋駅」5番出口から徒歩5分です。`],
  ["営業時間と定休日は？", "月・火・木・金・日は17:00〜23:30、土曜は16:30〜23:30です。ラストオーダーは23:00、定休日は水曜日です。"],
  ["予約はできますか？", "公式WEB予約ページ、または電話（06-6964-8085）から予約できます。"],
  ["どのような料理を楽しめますか？", "吉野本葛でとろみをつけた特製出汁で味わう串かつと、注文後に炊き上げ、最後に出汁茶漬けとしても味わえる釜めしが中心です。"],
  ["席は何席ありますか？", "全30席で、テーブル22席、カウンター8席です。公式サイトでは7〜9名の予約時にテーブル席を半個室として利用できると案内されています。"],
  ["Where is Ginan Namba located?", "It is at 5-8 Namba Sennichimae, Chuo-ku, Osaka. It is about a 4-minute walk from Nankai Namba Station and a 5-minute walk from Nipponbashi Station Exit 5."],
  ["How can I reserve a table at Ginan Namba?", "Use the official online reservation page or call 06-6964-8085."],
  ["What type of restaurant is Ginan Namba?", "It is a Japanese restaurant specializing in kushikatsu served with dashi and freshly cooked kamameshi rice."],
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波",
  alternateName: ["お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波", "Ginan Namba", "Ginan Nanba"],
  url: "https://ginan-namba-osaka.vercel.app/",
  telephone: phone,
  address: { "@type": "PostalAddress", postalCode: "542-0075", addressRegion: "大阪府", addressLocality: "大阪市中央区", streetAddress: "難波千日前5-8", addressCountry: "JP" },
  servesCuisine: ["串かつ", "串揚げ", "釜めし", "和食"],
  hasMap: maps,
  acceptsReservations: reservation,
  sameAs: [official, maps],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Thursday", "Friday", "Sunday"], opens: "17:00", closes: "23:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "16:30", closes: "23:30" },
  ],
};

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="siteHeader">
        <a className="brand google-store-brand" href="#top" aria-label="ぎん庵 難波 トップ">{"お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波"}</a>
        <nav aria-label="ページ内ナビゲーション">
          <a href="#features">特徴</a><a href="#menu">お品書き</a><a href="#info">店舗情報</a><a href="#access">アクセス</a><a href="#faq">FAQ</a><a href="#english">English</a>
        </nav>
      </header>

      <section id="top" className="hero refreshHero"><img className="refreshHeroPhoto" src="/images/refresh-hero.jpg" alt="ぎん庵 難波の店舗写真" width="1567" height="1045" fetchPriority="high" />
        <div className="heroInner">
          <p className="eyebrow">KUSHIKATSU &amp; KAMAMESHI · NAMBA, OSAKA</p>
          <h1 className="google-store-title">{"お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波"}</h1>
          <p className="lead">北海道産真昆布とかつお節から引いた合わせ出汁に、吉野本葛でとろみを。軽やかな串かつと、炊きたての釜めしを大阪・難波千日前で。</p>
          <div className="actions"><a className="primary" href={reservation} target="_blank" rel="noreferrer">WEB予約</a><a className="secondary" href={`tel:${phone}`}>電話する</a></div>
          <dl className="quick"><div><dt>営業時間</dt><dd>17:00–23:30<br /><small>土曜 16:30–23:30</small></dd></div><div><dt>定休日</dt><dd>水曜日</dd></div><div><dt>最寄り</dt><dd>南海なんば駅<br /><small>徒歩4分</small></dd></div></dl>
        </div>
        <div className="heroMark" aria-hidden="true"><span>出</span><i>汁</i></div>
      </section>

      <section id="features" className="section intro">
        <p className="kicker">OUR SPECIALTIES</p><h2>特製出汁で味わう、<br />大阪の串かつ。</h2>
        <div className="featureGrid">
          <article><b>01</b><h3>吉野本葛の特製出汁</h3><p>北海道産の真昆布と血合い抜きのかつお節から取った合わせ出汁に吉野本葛を加え、とろみをつけています。魚介や野菜の串にたっぷり絡めて味わう、ぎん庵ならではのスタイルです。</p></article>
          <article><b>02</b><h3>軽い食感の串かつ</h3><p>生のまま仕入れた食材、きめ細かなパン粉、数種類を独自配合した植物油を使用。揚げた串を一本ずつ回して余分な油を切り、サクッと軽い口当たりに仕上げます。</p></article>
          <article><b>03</b><h3>二度楽しむ釜めし</h3><p>注文を受けてから一つずつ炊き上げる釜めし。まずはそのまま、最後は旨味のある出汁をかけてお茶漬けとして楽しめます。炊き上がりには約30分かかります。</p></article>
        </div>
      </section><figure className="refreshPhotoBand"><img src="/images/refresh-detail.jpg" alt="ぎん庵 難波の料理・店内写真" width="1565" height="1045" loading="lazy" /><figcaption>{"お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波"}</figcaption></figure>

      <section id="menu" className="section menuSection">
        <div><p className="kicker">MENU</p><h2>主なお品書き</h2><p className="note">公式サイト掲載内容から一部を抜粋しています。価格は税込。季節や仕入れにより内容が変わる場合があります。</p></div>
        <div className="menuList">{menu.map(([name, price]) => <div key={name}><span>{name}</span><strong>{price}</strong></div>)}</div>
        <a className="textLink" href="https://www.antique-dining.com/menu.html" target="_blank" rel="noreferrer">公式のお品書きを見る ↗</a>
      </section>

      <section id="info" className="section infoSection">
        <div><p className="kicker">INFORMATION</p><h2>店舗基本情報</h2></div>
        <dl className="infoTable">
          <div><dt>店舗名</dt><dd>{"お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波"}</dd></div><div><dt>英語・ローマ字表記</dt><dd>Ginan Namba</dd></div><div><dt>業態</dt><dd>串かつ・串揚げ、釜めし、和食</dd></div>
          <div><dt>住所</dt><dd>{address}</dd></div><div><dt>電話番号</dt><dd><a href={`tel:${phone}`}>{phone}</a></dd></div>
          <div><dt>営業時間</dt><dd>月・火・木・金・日 17:00〜23:30（L.O. 23:00）<br />土 16:30〜23:30（L.O. 23:00）</dd></div><div><dt>定休日</dt><dd>水曜日</dd></div>
          <div><dt>席数</dt><dd>30席（テーブル22席、カウンター8席）</dd></div><div><dt>クレジットカード</dt><dd>利用可（VISA、Master、AMEX、JCB、Diners、Discover）</dd></div>
          <div><dt>公式サイト</dt><dd><a href={official} target="_blank" rel="noreferrer">ぎん庵 難波 公式ページ ↗</a></dd></div><div><dt>予約</dt><dd><a href={reservation} target="_blank" rel="noreferrer">公式WEB予約 ↗</a></dd></div>
        </dl>
      </section>

      <section id="access" className="section accessSection">
        <div><p className="kicker">ACCESS</p><h2>難波千日前へ</h2><p>{address}</p><p>南海電鉄本線・高野線「なんば駅」から徒歩4分。大阪メトロ千日前線・近鉄線「日本橋駅」5番出口から徒歩5分です。</p><div className="actions"><a className="primary" href={maps} target="_blank" rel="noreferrer">Google マップで開く</a><a className="secondary" href={`tel:${phone}`}>{phone}</a></div></div>
        <div className="areaCard"><span>NEARBY</span>{["難波千日前", "裏なんば", "南海なんば駅", "日本橋駅", "千日前道具屋筋", "なんばCITY", "なんばパークス", "なんばグランド花月", "大阪市中央区"].map(x => <b key={x}>{x}</b>)}</div>
      </section>

      <section id="english" className="section englishSection">
        <p className="kicker">ENGLISH GUIDE</p><h2>Ginan Namba</h2><p className="leadEn">Ginan Namba is a Japanese restaurant in Namba Sennichimae, Osaka, specializing in light, freshly fried kushikatsu served with a thickened house dashi and freshly cooked kamameshi rice.</p>
        <dl className="englishGrid"><div><dt>Store name</dt><dd>Ginan Namba</dd></div><div><dt>Cuisine</dt><dd>Kushikatsu, kushiage, kamameshi, Japanese cuisine</dd></div><div><dt>Address</dt><dd>5-8 Namba Sennichimae, Chuo-ku, Osaka 542-0075, Japan</dd></div><div><dt>Hours</dt><dd>Mon, Tue, Thu, Fri, Sun 5:00 pm–11:30 pm<br />Sat 4:30 pm–11:30 pm<br />Last order 11:00 pm</dd></div><div><dt>Closed</dt><dd>Wednesday</dd></div><div><dt>Access</dt><dd>4 min from Nankai Namba Station; 5 min from Nipponbashi Station Exit 5</dd></div><div><dt>Reservation</dt><dd><a href={reservation} target="_blank" rel="noreferrer">Official online booking ↗</a> or call {phone}</dd></div><div><dt>Map</dt><dd><a href={maps} target="_blank" rel="noreferrer">Open Google Maps ↗</a></dd></div></dl>
        <p className="sourceNote">A restaurant listing confirms multilingual menus in English, Traditional Chinese and Simplified Chinese. Service in any particular spoken language is not stated.</p>
      </section>

      <section id="faq" className="section faqSection"><p className="kicker">FAQ</p><h2>よくあるご質問</h2><div className="faqList">{faqs.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>

      <section className="section keywordSection"><p className="kicker">SEARCH GUIDE</p><h2>難波周辺でお店を探す方へ</h2><p>難波千日前、裏なんば、南海なんば駅、日本橋駅、千日前道具屋筋、なんばCITY、なんばパークス周辺で、串かつ、串揚げ、釜めし、お出汁を使った和食ディナーを探す際の参考語句です。</p><details><summary>日本語の関連検索語を見る（200語句）</summary><div className="tags" lang="ja">{jpKeywords.map(k => <span key={k}>{k}</span>)}</div></details><details><summary>English search phrases (200)</summary><div className="tags" lang="en">{enKeywords.map(k => <span key={k}>{k}</span>)}</div></details></section>

      <footer><div><strong className="google-store-footer-name">{"お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波"}</strong><p>{address}<br /><a href={`tel:${phone}`}>{phone}</a></p></div><div><a href={official} target="_blank" rel="noreferrer">公式サイト</a><a href={reservation} target="_blank" rel="noreferrer">WEB予約</a><a href={maps} target="_blank" rel="noreferrer">Google マップ</a></div><small>掲載情報は公式サイト等の公開情報をもとに確認しています。営業状況は来店前に店舗へご確認ください。</small></footer>
    <section className="refreshClosing"><p>{"お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波"}</p><h2>ご来店の前に。</h2><div><a href="https://booking.resebook.jp/webrsv/vacant/s021137801/29935?isfixshop=true">予約・店舗案内</a><a href="tel:06-6964-8085">電話する</a></div></section></main>
  );
}

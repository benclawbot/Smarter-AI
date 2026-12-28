export const AREAS=['Business','Relationships','Organization','First principles','Science','Mind','World','AI & adaptation'];
export const FEEDS=[
 {name:'Quanta Magazine',url:'https://www.quantamagazine.org/feed/',area:'Science',kind:'Independent science reporting',weight:10},
 {name:'Behavioral Scientist',url:'https://behavioralscientist.org/feed/',area:'Relationships',kind:'Behavioral science and essays',weight:10},
 {name:'MIT Sloan Management Review',url:'https://sloanreview.mit.edu/feed/',area:'Organization',kind:'Management research and practitioner essays',weight:10},
 {name:'Farnam Street',url:'https://fs.blog/feed/',area:'First principles',kind:'Decision-making essays',weight:9},
 {name:'EconoFact',url:'https://econofact.org/feed',area:'Business',kind:'Economists explaining evidence and policy',weight:10},
 {name:'Bank Underground',url:'https://bankunderground.co.uk/feed/',area:'Business',kind:'Economic research from central-bank economists',weight:9},
 {name:'Our World in Data',url:'https://ourworldindata.org/atom.xml',area:'World',kind:'Research and data',weight:10},
 {name:'Aeon',url:'https://aeon.co/feed.rss',area:'Mind',kind:'Long-form ideas and philosophical essays',weight:9},
 {name:'Noema',url:'https://www.noemamag.com/?feed=noemarss',area:'World',kind:'Ideas and analysis',weight:8},
 {name:'MIT Technology Review',url:'https://www.technologyreview.com/feed/',area:'AI & adaptation',kind:'Technology reporting',weight:9},
 {name:'The Conversation',url:'https://theconversation.com/global/articles.atom',area:'World',kind:'Researcher-written analysis',weight:8},
 {name:'Smithsonian Magazine',url:'https://www.smithsonianmag.com/rss/latest_articles/',area:'World',kind:'History, culture and science reporting',weight:7},
 {name:'Ideas for Leaders',url:'https://ideasforleaders.com/feed/',area:'Organization',kind:'Leadership research summaries',weight:8},
 {name:'Four Minute Books',url:'https://fourminutebooks.com/feed/',area:'Business',kind:'Modern nonfiction book summary publisher',weight:9},
 {name:'The Marginalian',url:'https://www.themarginalian.org/feed/',area:'Mind',kind:'Books and timeless intellectual essays',weight:10},
 {name:'ReadinGraphics',url:'https://readingraphics.com/feed/',area:'Business',kind:'Visual book summaries and nonfiction notes',weight:8},
 {name:'Public Books',url:'https://www.publicbooks.org/feed/',area:'World',kind:'Scholarly book reviews and essays',weight:8},
 {name:'Works in Progress',url:'https://www.worksinprogress.news/feed',area:'World',kind:'Technology, progress and institutional ideas',weight:9},
 {name:'Edge',url:'https://www.edge.org/rss.xml',area:'First principles',kind:'Intellectual essays and interviews',weight:7},
];
export function canonical(raw){try{const u=new URL(raw);if(u.protocol!=='https:'||u.username||u.password)return '';u.hash='';for(const k of [...u.searchParams.keys()])if(/^(utm_|fbclid|gclid|mc_cid|mc_eid|ref$)/i.test(k))u.searchParams.delete(k);u.searchParams.sort();u.hostname=u.hostname.replace(/^www\./,'');u.pathname=u.pathname.replace(/\/$/,'')||'/';return u.href}catch{return ''}}
export function displayURL(raw){try{const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}}
export function normalized(s){return String(s??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
const STOP=new Set('a an the this that these those it its is was are be of to in at for on with and or but as by from how why what when which who you your can could should would will do does did our us we their they about new more than into through'.split(' '));
export function terms(s){return [...new Set(normalized(s).split(' ').filter(x=>x.length>=3&&!STOP.has(x)))]}
export function similarity(a,b){const x=terms(a),y=terms(b);if(x.length<4||y.length<4)return normalized(a)===normalized(b)?1:0;const z=new Set(y),inter=x.filter(k=>z.has(k)).length;return inter/(x.length+y.length-inter)}
export function fingerprint(c){return {id:c.id,url:c.type==='idea'?'':canonical(c.url),title:normalized(c.title),concept:c.concept||''}}
export function matches(a,b){return a.id===b.id||!!(a.concept&&a.concept===b.concept)||!!(a.url&&a.url===b.url)||!!(a.title&&b.title&&(a.title===b.title||similarity(a.title,b.title)>=.78))}
export function unseen(cards,seen){
 const ids=new Set(),urls=new Set(),concepts=new Set(),titles=new Set(),index=new Map();
 function add(f){ids.add(f.id);if(f.url)urls.add(f.url);if(f.concept)concepts.add(f.concept);titles.add(f.title);const t=terms(f.title);if(t.length>=4){const anchor=[...t].sort((a,b)=>a.localeCompare(b)).slice(0,Math.max(1,Math.floor(t.length*.22)+1)); for(const w of anchor){let bucket=index.get(w);if(!bucket)index.set(w,bucket=[]);bucket.push(t)}}}
 function near(f){const t=terms(f.title);if(t.length<4)return false;const candidates=new Set();for(const w of t)for(const v of index.get(w)||[])candidates.add(v);const ts=new Set(t);for(const v of candidates){const n=v.filter(w=>ts.has(w)).length;if(n/(v.length+t.length-n)>=.78)return true}return false}
 for(const f of seen)add(f);const unique=[];for(const c of cards){const f=fingerprint(c);if(ids.has(f.id)||f.url&&urls.has(f.url)||f.concept&&concepts.has(f.concept)||titles.has(f.title)||near(f))continue;unique.push(c);add(f)}return unique
}
export function classify(title,excerpt,area){const t=normalized(title+' '+excerpt);const weights=[
 ['AI & adaptation',/\b(ai|artificial intelligence|automation|machine learning|robotics|future of work|career|skills)\b/g],
 ['Business',/\b(business|entrepreneur|market|pricing|economics|productivity|innovation|invest|consumer|trade)\b/g],
 ['Relationships',/\b(relationship|social|friendship|empathy|trust|communication|family|cooperation|conflict)\b/g],
 ['Organization',/\b(team|leader|leadership|management|organization|organisational|workplace|process|strategy|manager)\b/g],
 ['First principles',/\b(reasoning|uncertainty|decision|bias|model|logic|inference|critical thinking|probability)\b/g],
 ['Science',/\b(research|scientist|physics|quantum|biology|brain|astronomy|mathematics|genetics|discovery)\b/g],
 ['Mind',/\b(consciousness|philosophy|memory|attention|meaning|psychology|emotion|learning)\b/g],
 ['World',/\b(history|climate|society|civilization|population|politics|energy|geopolitics|culture|education)\b/g]];
 let best=area,n=0;for(const [a,re] of weights){const score=(t.match(re)||[]).length;if(score>n){n=score;best=a}}return best}
export function decode(s){return String(s??'').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi,(_,v)=>{const map={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '};if(v[0]!=='#')return map[v.toLowerCase()]||' ';const n=v[1].toLowerCase()==='x'?parseInt(v.slice(2),16):parseInt(v.slice(1),10);return Number.isFinite(n)&&n<=0x10ffff&&!(n>=0xd800&&n<=0xdfff)?String.fromCodePoint(n):' '})}
export function clean(s){return decode(decode(s)).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()}
function tag(s,k){return s.match(new RegExp('<'+k+'(?:\\s[^>]*)?>([\\s\\S]*?)<\\/'+k+'>','i'))?.[1]||''}
function atomLink(s){const links=s.match(/<link\b[^>]*\/?\s*>/gi)||[];for(const t of links){const rel=t.match(/\brel\s*=\s*["']([^"']+)["']/i)?.[1];const href=t.match(/\bhref\s*=\s*["']([^"']+)["']/i)?.[1];if((!rel||rel==='alternate')&&href)return decode(href)}return ''}
export function shortExcerpt(s){const words=clean(s).split(/\s+/).filter(Boolean);return words.slice(0,18).join(' ')+(words.length>18?'…':'')}
export function feedImage(item){const tags=item.match(/<(?:media:thumbnail|media:content|enclosure)\b[^>]*>/gi)||[];for(const t of tags){const url=t.match(/\burl\s*=\s*["']([^"']+)["']/i)?.[1];if(!url||!/media:thumbnail|image\/|medium\s*=\s*["']image|\.(?:jpe?g|png|webp)(?:[?#]|["'])/i.test(t))continue;const safe=displayURL(decode(url));if(safe)return safe}return ''}
export function parseFeed(xml,feed){const entries=xml.match(/<(?:item|entry)(?:\s[^>]*)?>[\s\S]*?<\/(?:item|entry)>/gi)||[];return entries.slice(0,45).flatMap(item=>{const title=clean(tag(item,'title')).slice(0,240);const raw=clean(tag(item,'link'))||atomLink(item),url=displayURL(raw);const body=tag(item,'description')||tag(item,'summary')||tag(item,'content:encoded')||tag(item,'content');const excerpt=shortExcerpt(body);const ds=clean(tag(item,'pubDate')||tag(item,'published')||tag(item,'updated')||tag(item,'dc:date'));const date=Number.isFinite(Date.parse(ds))?new Date(ds).toISOString():null;const text=normalized(title+' '+excerpt);if(!title||!url||/\b(sponsored|advertorial|promo code|coupon|weekly newsletter|subscribe now|deal of the day|job opening|podcast trailer)\b/.test(text))return [];if(!excerpt||excerpt.length<24)return [];if(/\b(year in review|weekly roundup|our most popular work|public picks|job openings|obituary|subscribe|roundup|gift guide|holiday deals)\b/i.test(title))return [];if(feed.name==='The Conversation'&&!/\b(why|how|what|research|explained|study|evidence|history|economy|climate|technology|society|science)\b/i.test(title))return [];const area=classify(title,excerpt,feed.area);const score=feed.weight+Math.min(5,terms(title).length/2)+(area==='First principles'||area==='Organization'||area==='Business'?2:0);return [{id:'news:'+canonical(url),type:'news',area,title,summary:excerpt,source:feed.name,work:feed.kind,url,date,image:feedImage(item),weight:score}]})}
export function mix(cards,areas=AREAS,affinity={}){const filtered=cards.filter(c=>areas.includes(c.area));const groups=new Map(areas.map(a=>[a,[]]));filtered.forEach(c=>groups.get(c.area)?.push(c));for(const list of groups.values())list.sort((a,b)=>((b.weight||8)+(b.type==='idea'?1:0))-((a.weight||8)+(a.type==='idea'?1:0))||((b.date||'').localeCompare(a.date||'')));const ordered=[...areas].sort((a,b)=>(affinity[b]||0)-(affinity[a]||0));const out=[];while([...groups.values()].some(a=>a.length)){for(const a of ordered){const q=groups.get(a);if(q?.length){let idx=0;const last=out.slice(-3);if(last.filter(c=>c.type==='news').length>=2){const i=q.findIndex(c=>c.type==='idea');if(i>=0)idx=i}if(last.filter(c=>c.type==='idea').length>=2){const i=q.findIndex(c=>c.type==='news');if(i>=0)idx=i}out.push(q.splice(idx,1)[0])}}}return out}
export function related(card,pool){return pool.filter(c=>c.id!==card.id).map(c=>{let score=c.area===card.area?3:0;if(c.source===card.source&&c.type==='idea')score+=2;const a=new Set(terms(card.title+' '+card.summary)),b=terms(c.title+' '+c.summary);score+=b.filter(t=>a.has(t)).length*.55;return {c,score}}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,8).map(x=>x.c)}

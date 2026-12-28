// Content-aware editorial selection. No content is fabricated, and an illustration
// is never presented as a photograph of a named author or a publisher's original.
import {unseen,related,displayURL} from '/core.js';
export const LOCAL_ART=Object.freeze({
 psychsafety:{file:'team',alt:'Illustrative editorial photograph of three colleagues listening to each other'},
 trust:{file:'honeycomb',alt:'Illustrative photograph of cooperating honeybees on a honeycomb'},
 attention:{file:'microphone',alt:'Illustrative photograph of a broadcast microphone'},
 machinery:{file:'mechanical-book',alt:'Illustrative photograph of an antique mechanical computing book'},
 division:{file:'workshop',alt:'Illustrative photograph of specialized craftspeople in a workshop'},
 adaptation:{file:'forest',alt:'Illustrative photograph of a varied forest ecosystem'},
 'knowledge-local':{file:'library',alt:'Illustrative photograph of a library with distributed collections of knowledge'},
 frame:{file:'prism',alt:'Illustrative photograph of light refracted through a prism'},
 cities:{file:'city',alt:'Illustrative aerial photograph of a varied urban neighborhood'},
 strategy:{file:'mountain-road',alt:'Illustrative aerial photograph of a curving mountain road'}
});
export function editorialImage(card){
 if(card.type==='idea'&&Object.hasOwn(LOCAL_ART,card.concept)){const a=LOCAL_ART[card.concept];return {url:'/editorial/'+a.file+'.webp',alt:a.alt,kind:'illustration'}}
 const url=displayURL(card.image);if(url)return {url,alt:'Publisher-provided image for '+card.title,kind:'publisher'};
 return null
}
const LINKS={psychsafety:['trust','attention','scientific-management','networks-weak'],division:['knowledge-local','machinery','bottleneck','customer'],trust:['psychsafety','attention','moral-model'],machinery:['division','architecture','tacit','learning'],adaptation:['frame','experiment','fallibility'],strategy:['division','knowledge-local','machinery']};
export function chooseLead(cards,{images=true,preferred=true}={}) {
 if(!cards.length)return null;
 if(preferred){const anchor=cards.find(c=>c.concept==='psychsafety');if(anchor)return anchor}
 if(images){const c=cards.find(x=>editorialImage(x));if(c)return c}
 return cards[0]
}
export function selectInlineRelated(lead,all,seen=[],n=2){
 if(!lead)return [];
 const direct=(LINKS[lead.concept]||[]).map(id=>all.find(c=>c.concept===id)).filter(Boolean);
 const candidates=unseen([...direct,...related(lead,all)],seen).filter(c=>c.id!==lead.id);
 return candidates.slice(0,n);
}

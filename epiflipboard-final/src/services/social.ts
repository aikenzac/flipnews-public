import type { Card } from '../types'
const MOCK=[{user:'Alice',text:'Docker tip: multi-stage builds = images légères.',link:'https://example.com/post/1'},{user:'Bob',text:'Kubernetes: ne sous-estime pas les probes 🔥',link:'https://example.com/post/2'},{user:'Charly',text:'CI/CD: cache npm = x3 plus rapide.',link:'https://example.com/post/3'}]
export async function loadSocial():Promise<Card[]>{ return MOCK.map((m,i)=>({id:`social-${i}`,title:m.text,link:m.link,source:`@${m.user}`,publishedAt:new Date().toISOString(),image:undefined,excerpt:'Post social simulé',kind:'social'})) }

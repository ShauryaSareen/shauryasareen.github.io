// Each line contains a prompt, its key and four foils. Display order is shuffled.
export const bank=`brief|short in duration|high in price|full of noise|slow to respond|easy to break
repair|fix damage|draw a map|send a message|change direction|place a bet
cautious|careful about risk|angry at a delay|ready for sleep|proud of success|eager for praise
abundant|available in large amounts|difficult to transport|hidden from sight|made by hand|no longer needed
reluctant|unwilling to act|able to adapt|quick to forgive|likely to win|ready to lead
fragile|easily damaged|plainly visible|newly built|loosely connected|rarely seen
vivid|strikingly clear|slightly uneven|carefully arranged|widely disputed|quietly spoken
diminish|make smaller|bring together|find a cause|keep in place|turn around
impartial|fair to both sides|uncertain of the facts|missing a section|open to criticism|eager to participate
sporadic|occurring irregularly|happening all at once|following a precise rhythm|lasting for decades|ending abruptly
plausible|seemingly believable|already proven|easily forgotten|openly hostile|socially awkward
meticulous|attentive to small details|unusually generous|resistant to change|drawn to danger|inclined to complain
ambiguous|open to multiple interpretations|expressed with great force|based on observation|resolved by agreement|difficult to pronounce
resilient|able to recover after setbacks|unwilling to compromise|unlikely to make mistakes|eager to take responsibility|able to persuade a crowd
concise|brief and to the point|calm under pressure|based on a false premise|fully in agreement|detailed and exhaustive
mitigate|reduce the severity of|find the origin of|cast doubt on|draw attention to|make a record of
tacit|understood without being stated|delivered with great care|openly challenged|granted for a limited time|based on incomplete evidence
pragmatic|guided by practical results|driven by sentiment|bound by tradition|focused on appearances|committed to a theory
elusive|hard to pin down|likely to offend|easy to imitate|meant to persuade|widely admired
tenuous|weak or poorly supported|tedious and repetitive|deliberately obscure|firmly established|highly profitable
equivocate|speak vaguely to avoid commitment|compare two quantities|restore a balance|dispute a formal charge|give a precise account
laconic|using very few words|lacking good judgement|speaking with passion|enjoying public attention|showing great sympathy
assiduous|consistently diligent|quietly suspicious|easily distracted|unusually adaptable|excessively proud
recalcitrant|resistant to authority|slow to notice detail|inclined to forgive|quick to feel regret|reluctant to spend
pellucid|exceptionally clear|faintly coloured|barely audible|richly decorated|rapidly changing
inchoate|only partly formed|inherently contradictory|carefully concealed|generally accepted|impossible to reverse
obdurate|stubbornly refusing to change|eager to avoid notice|prone to sudden panic|given to flattery|slow to take offence
recondite|understood by few|preserved in writing|lost through neglect|accepted without proof|repeated too often
perspicacious|quick to discern what matters|determined to win approval|willing to forgive a slight|slow to express an opinion|skilled at concealing motives
tergiversate|shift positions evasively|make a formal complaint|interpret a passage literally|withdraw from public life|defend a view vigorously`.split('\n').map((s,i)=>{
 const [word,...options]=s.split('|')
 return {word,options,b:48+5*i}
})
